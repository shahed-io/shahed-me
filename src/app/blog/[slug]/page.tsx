import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getBlogPost, getBlogPosts } from "@/lib/api";
import { PERSON, SITE_ORIGIN } from "@/lib/identity";
import { pageAlternates } from "@/lib/seo";
import { ORG_ID, PERSON_ID } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ScrollReveal from "@/components/ScrollReveal";

export async function generateStaticParams() {
  const { posts } = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = `/blog/${post.slug}`;
  const ogImage = post.cover_image || "/og-image.jpg";

  return {
    title: post.title,
    description: post.excerpt,
    alternates: pageAlternates(canonicalPath),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonicalPath,
      type: "article",
      publishedTime: post.published_at,
      authors: [PERSON.name],
      images: [{ url: ogImage, width: 1200, height: 675, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const publishedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const updatedIso = post.updated_at || post.published_at;
  const updatedDate = updatedIso
    ? new Date(updatedIso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.cover_image ? `${SITE_ORIGIN}${post.cover_image}` : `${SITE_ORIGIN}/og-image.jpg`,
    datePublished: post.published_at,
    dateModified: updatedIso,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_ORIGIN}/blog/${post.slug}`,
    },
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
  };

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-16 space-y-8 sm:px-6">
      <JsonLd data={articleJsonLd} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Journal", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
      </Link>

      <ScrollReveal>
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-semibold uppercase tracking-wider text-indigo-700">
            {post.category} · {post.read_time_minutes} min read
          </span>
          <span className="text-slate-600">
            By{" "}
            <Link href="/" className="font-semibold text-blue-600 hover:underline">
              {PERSON.name}
            </Link>{" "}
            (Senior Web Developer · CEO &amp; Founder of Shahed IT)
            {publishedDate ? ` · Published ${publishedDate}` : ""}
            {updatedDate && updatedDate !== publishedDate ? ` · Updated ${updatedDate}` : ""}
          </span>
        </div>
        <h1 className="font-heading text-[clamp(1.6rem,4.4vw,2.25rem)] font-bold tracking-tight leading-tight">
          <span className="text-slate-900">{post.title}</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>
      </header>
      </ScrollReveal>

      {post.cover_image && (
        <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          <img
            src={post.cover_image}
            alt={post.title}
            width={1200}
            height={675}
            decoding="async"
            className="aspect-[16/9] w-full rounded-xl object-cover"
          />
        </div>
      )}

      <div className="space-y-4 text-base leading-relaxed text-slate-700 whitespace-pre-line">
        {post.content}
      </div>

      <aside className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-3">
        <p className="font-heading text-base font-bold text-slate-900">
          Written by{" "}
          <Link href="/" className="text-blue-600 hover:underline">
            {PERSON.name}
          </Link>{" "}
          — Senior Web Developer · CEO &amp; Founder of {PERSON.company}
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          CEO &amp; Founder of {PERSON.company} in Rajshahi, Bangladesh. Read{" "}
          <Link href="/about" className="font-semibold text-blue-600 hover:underline">
            his full founder story
          </Link>
          , explore{" "}
          <Link href="/services" className="font-semibold text-blue-600 hover:underline">
            web development services
          </Link>
          , or{" "}
          <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
            start a conversation
          </Link>
          .
        </p>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-600 hover:underline"
        >
          View Web Development Packages <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </aside>
    </article>
  );
}
