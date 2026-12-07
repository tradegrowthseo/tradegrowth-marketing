// Blog content loader. Posts live as MDX files with frontmatter under
// content/blog/*.mdx — NOT content/blog-drafts/, which holds unpublished
// drafts that nothing in this module (or anywhere else) should read.
//
// Parsed at build time only (fs + gray-matter), so this must never be
// imported from a client component. Fine for `output: "export"`: every
// caller is a Server Component rendered during `next build`.

import { readFileSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Faq } from "./faqs";
import { getSector, type Sector } from "./sectors";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const FALLBACK_OG_IMAGE = {
  src: "/images/og-card.png",
  alt: "TradeGrowth Marketing — marketing for construction, engineering and design",
};

export interface PostImage {
  src: string;
  alt: string;
}

export interface PostFaq {
  question: string;
  answer: string;
}

export interface PostFrontmatter {
  title: string;
  metaTitle: string;
  excerpt: string;
  slug: string;
  datePublished: string;
  dateModified: string;
  author: string;
  image: PostImage;
  draft: boolean;
  faqs: PostFaq[];
}

export interface Post extends PostFrontmatter {
  content: string;
  readingMinutes: number;
}

// Which /sectors/ pages each post is relevant to, for the "related reading"
// line on the sector page. Keyed by post slug rather than stored in the
// post's own frontmatter, so adding a cross-link never touches post content.
const POST_SECTORS: Record<string, string[]> = {
  "how-to-choose-an-seo-agency-for-an-architecture-practice": ["architects"],
  "seo-for-surveyors-building-and-quantity-surveyors": ["building-surveyors", "quantity-surveyors"],
  "seo-and-content-marketing-for-fire-protection-companies": ["fire-engineers"],
};

function readPost(filename: string): Post {
  const raw = readFileSync(path.join(BLOG_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const frontmatter = data as PostFrontmatter;
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return {
    ...frontmatter,
    content: content.trim(),
    readingMinutes: Math.max(1, Math.round(words / 200)),
  };
}

/** Every published post (draft: false), newest datePublished first. */
export function getAllPosts(): Post[] {
  if (!existsSync(BLOG_DIR)) return [];
  return readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(readPost)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/** Published posts relevant to a given /sectors/ slug, for a sector page's "related reading" line. */
export function getRelatedPostsForSector(sectorSlug: string): Post[] {
  return getAllPosts().filter((p) => POST_SECTORS[p.slug]?.includes(sectorSlug));
}

/** The /sectors/ pages a post links back to, for the post page's own "related sectors" block. */
export function getRelatedSectorsForPost(slug: string): Sector[] {
  return (POST_SECTORS[slug] ?? [])
    .map((s) => getSector(s))
    .filter((s): s is Sector => Boolean(s));
}

/**
 * The post's OG/schema image, falling back to the shared card — src AND alt
 * together, so a reader never sees alt text describing a photo that isn't
 * actually there.
 */
export function postOgImage(post: Post): PostImage {
  const file = path.join(process.cwd(), "public", post.image.src);
  return existsSync(file) ? post.image : FALLBACK_OG_IMAGE;
}

/** Frontmatter faqs -> the {q, a} shape the site's FAQ component and schema expect. */
export function postFaqs(post: Post): Faq[] {
  return post.faqs.map((f) => ({ q: f.question, a: f.answer }));
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
