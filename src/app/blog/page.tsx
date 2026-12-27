import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/api";
import { PERSON, SITE_ORIGIN } from "@/lib/identity";
import { getWebPageJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import RevealWords from "@/components/RevealWords";

export const metadata: Metadata = {
  title: {
    absolute: "Journal | Md Shahed – Senior Web Developer in Bangladesh",
  },
  description:
    "Engineering guides and field notes by Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Bangladesh — covering web architecture, e-commerce speed, and technical SEO.",
  alternates: pageAlternates("/blog"),
  openGraph: {
    title: "Journal | Md Shahed – Senior Web Developer in Bangladesh",
    description:
      "Articles on web engineering, e-commerce performance, and technical SEO by Md Shahed, Senior Web Developer in Bangladesh.",
    url: "/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: "Journal | Md Shahed – Senior Web Developer in Bangladesh",
    description:
      "Articles on web engineering, e-commerce performance, and technical SEO by Md Shahed, Senior Web Developer in Bangladesh.",
  },
};

const CATEGORY_STYLES = [
  "bg-indigo-50 text-indigo-700 border-indigo-200",
  "bg-emerald-50 text-emerald-700 border-emerald-200",
  "bg-amber-50 text-amber-800 border-amber-200",
];

export default async function BlogPage() {
  const { posts } = await getBlogPosts();

  return (
    <div className="page-shell py-16 space-y-10">
      <JsonLd
        data={getWebPageJsonLd({
          type: "CollectionPage",
          url: `${SITE_ORIGIN}/blog`,
          name: "Journal | Md Shahed – Senior Web Developer in Bangladesh",
          description:
            "Engineering guides and field notes by Md Shahed — Senior Web Developer in Bangladesh and CEO & Founder of Shahed IT.",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Journal", path: "/blog" },
        ]}
      />
      <ScrollReveal>
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-violet-600">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
          Journal
        </span>
        <RevealWords
          className="mt-2 font-heading text-[clamp(1.75rem,4.8vw,2.5rem)] font-bold tracking-tight text-slate-900"
          words={[
            { text: "Writing", className: "text-blue-600" },
            { text: "&" },
            { text: "Field", className: "text-violet-600" },
            { text: "Notes.", className: "font-serif italic font-normal text-emerald-600" },
          ]}
        />
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 lg:max-w-4xl">
          Practical <span className="tone-blue">web engineering</span> notes by{" "}
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            Md Shahed
          </Link>{" "}
          — <span className="tone-indigo">Senior Web Developer</span> &amp; CEO, Shahed IT{" "}
          <span lang="bn" className="font-bangla text-slate-700">
            (English ও বাংলা সারসংক্ষেপসহ)
          </span>
          ।
        </p>
      </div>
      </ScrollReveal>

      <div className="space-y-6">
        {posts.map((post, idx) => (
          <ScrollReveal key={post.id} delay={idx * 80}>
          <Link
            href={`/blog/${post.slug}`}
            data-press
            className="group block rounded-2xl card-elevated p-6 sm:p-7 transition-all"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-semibold ${
                  CATEGORY_STYLES[idx % CATEGORY_STYLES.length]
                }`}
              >
                {post.category}
              </span>
              <span className="text-slate-500">{post.read_time_minutes} min read</span>
              <span className="text-slate-500">
                By <span className="font-semibold text-slate-700">{PERSON.name}</span>
                {post.published_at
                  ? ` · ${new Date(post.published_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}`
                  : ""}
              </span>
            </div>
            <h2 className="mt-3 font-heading text-2xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
              {post.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              {post.excerpt}
            </p>
          </Link>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
