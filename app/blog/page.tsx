import type { Metadata } from "next";
import type { BreadcrumbList, Blog, Graph } from "schema-dts";
import Link from "next/link";
import { routeMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/schema";
import FadeIn from "@/components/ui/FadeIn";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/ui/CTABand";
import { getAllPosts, formatPostDate } from "@/lib/blog";

const PATH = "/blog/";

export const metadata: Metadata = {
  ...routeMeta(PATH),
  title: "Blog",
  description:
    "Guides on SEO, AI-search visibility and marketing for architects, engineers, surveyors and construction consultancies, written plainly with no promised rankings.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const pageSchema: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}${PATH}#blog`,
        url: `${SITE_URL}${PATH}`,
        name: "TradeGrowth Marketing Blog",
        description: metadata.description as string,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organisation` },
        blogPost: posts.map((p) => ({ "@id": `${SITE_URL}/blog/${p.slug}/#article` })),
      } satisfies Blog,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}${PATH}` },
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

      <PageHero
        patternId="blog-grid"
        eyebrow="Guides"
        title={
          <>
            SEO and AI-search guides for architecture, engineering{" "}
            <span className="text-gradient">& construction</span>
          </>
        }
        sub="Written for the practices and consultancies we work with, not for traffic. No promised rankings, no invented figures — if a question has a narrow or honest answer, that's what's here."
      >
        <nav aria-label="Breadcrumb" className="mt-8">
          <ol className="flex items-center gap-2 text-xs text-white/50">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-white/80" aria-current="page">
              Blog
            </li>
          </ol>
        </nav>
      </PageHero>

      <section className="bg-white py-16 md:py-20">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8">
          {posts.length === 0 ? (
            <FadeIn>
              <p className="text-[#565c6b] text-lg leading-relaxed">
                Nothing published yet — check back soon.
              </p>
            </FadeIn>
          ) : (
            <div className="space-y-8">
              {posts.map((post, i) => (
                <FadeIn key={post.slug} delay={(i % 4) * 0.06}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block border border-[#e6e8f2] hover:border-[#3d4cf5]/40 rounded-xl p-7 md:p-8 transition-colors"
                  >
                    <div className="flex items-center gap-3 text-xs text-[#8a90a0] mb-3">
                      <time dateTime={post.datePublished}>{formatPostDate(post.datePublished)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingMinutes} min read</span>
                    </div>
                    <h2 className="text-[#171a26] font-bold text-xl md:text-2xl mb-3 group-hover:text-[#3d4cf5] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-[#565c6b] leading-relaxed mb-4">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1.5 text-[#3d4cf5] text-sm font-semibold group-hover:gap-2.5 transition-all">
                      Read the guide
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </Link>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABand />
    </>
  );
}
