import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBlogPost, getBlogPosts } from "@/lib/api";

export async function generateStaticParams() {
  const { posts } = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-16 space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
      </Link>

      <header className="space-y-4">
        <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700">
          {post.category} · {post.read_time_minutes} min read
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-slate-900">
          {post.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>
      </header>

      {post.cover_image && (
        <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          <img
            src={post.cover_image}
            alt={post.title}
            className="aspect-[16/9] w-full rounded-xl object-cover"
          />
        </div>
      )}

      <div className="space-y-4 text-base leading-relaxed text-slate-700 whitespace-pre-line">
        {post.content}
      </div>
    </article>
  );
}
