import type { Metadata } from "next";
import type { Article, BreadcrumbList, Graph } from "schema-dts";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { routeMeta, OG_SHARED } from "@/lib/seo";
import { SITE_URL, FOUNDER_ID, ORGANISATION_ID } from "@/lib/schema";
import FadeIn from "@/components/ui/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";
import CTABand from "@/components/ui/CTABand";
import FAQ from "@/components/ui/FAQ";
import { blogMdxComponents } from "@/components/ui/BlogProse";
import {
  getAllPosts,
  getPost,
  postFaqs,
  postOgImage,
  formatPostDate,
  getRelatedSectorsForPost,
} from "@/lib/blog";

// Static export: every published post is pre-rendered, and an unknown or
// draft slug is a 404 rather than a page rendered on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}/`;
  const ogImage = postOgImage(post);
  return {
    ...routeMeta(path),
    title: { absolute: post.metaTitle },
    description: post.excerpt,
    openGraph: {
      ...OG_SHARED,
      url: path,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [post.author],
      images: [{ url: ogImage.src, width: 1200, height: 630, alt: ogImage.alt }],
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}/`;
  const ogImage = postOgImage(post);
  const faqs = postFaqs(post);
  const relatedSectors = getRelatedSectorsForPost(post.slug);

  const pageSchema: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${SITE_URL}${path}#article`,
        headline: post.title,
        description: post.excerpt,
        author: { "@id": FOUNDER_ID },
        publisher: { "@id": ORGANISATION_ID },
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        mainEntityOfPage: `${SITE_URL}${path}`,
        image: `${SITE_URL}${ogImage.src}`,
      } satisfies Article,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}${path}` },
        ],
      } satisfies BreadcrumbList,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <article className="bg-white pt-40 pb-20">
        <div className="max-w-[760px] mx-auto px-6 lg:px-8">
          <FadeIn>
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 text-xs text-[#8a90a0]">
                <li>
                  <Link href="/" className="hover:text-[#3d4cf5] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="hover:text-[#3d4cf5] transition-colors">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#565c6b]" aria-current="page">
                  {post.title}
                </li>
              </ol>
            </nav>

            <SectionLabel>Guide</SectionLabel>
            <h1 className="text-3xl md:text-5xl font-bold text-[#171a26] mb-6 leading-[1.1]">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#8a90a0] mb-12 pb-8 border-b border-[#e6e8f2]">
              <span className="text-[#171a26] font-semibold">{post.author}</span>
              <span aria-hidden="true">·</span>
              <span>
                Published{" "}
                <time dateTime={post.datePublished}>{formatPostDate(post.datePublished)}</time>
              </span>
              {post.dateModified !== post.datePublished && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated{" "}
                    <time dateTime={post.dateModified}>{formatPostDate(post.dateModified)}</time>
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div>
              <MDXRemote
                source={post.content}
                components={blogMdxComponents}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </div>
          </FadeIn>

          {faqs.length > 0 && (
            <FadeIn delay={0.1}>
              <div className="mt-16">
                <SectionLabel>Questions</SectionLabel>
                <h2 className="text-2xl md:text-3xl font-bold text-[#171a26] mb-8">
                  Frequently asked questions
                </h2>
                <FAQ faqs={faqs} />
              </div>
            </FadeIn>
          )}

          {relatedSectors.length > 0 && (
            <FadeIn delay={0.12}>
              <div className="mt-16 pt-10 border-t border-[#e6e8f2]">
                <SectionLabel>Related</SectionLabel>
                <h2 className="text-xl font-bold text-[#171a26] mb-5">
                  Sector pages this guide supports
                </h2>
                <div className="flex flex-wrap gap-3">
                  {relatedSectors.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/sectors/${s.slug}`}
                      className="inline-flex items-center gap-2 bg-[#f6f7fc] border border-[#e6e8f2] hover:border-[#3d4cf5]/40 rounded-lg px-4 py-2.5 text-sm font-semibold text-[#171a26] hover:text-[#3d4cf5] transition-colors"
                    >
                      Marketing for {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </article>

      <CTABand />
    </>
  );
}
