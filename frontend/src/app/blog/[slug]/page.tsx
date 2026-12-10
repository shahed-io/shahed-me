import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBlogPost } from "@/lib/api";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-16 space-y-8 bg-white">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
      </Link>

      <header className="space-y-4">
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 font-semibold text-blue-700">
            {post.category}
          </span>
          <span className="text-slate-500">{post.read_time_minutes} min read</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-slate-900">
          {post.title}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">{post.excerpt}</p>
      </header>

      {post.cover_image && (
        <img
          src={post.cover_image}
          alt={post.title}
          className="aspect-[16/9] w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
        />
      )}

      <div className="space-y-4 text-base leading-relaxed text-slate-700 whitespace-pre-line">
        {post.content}
      </div>
    </article>
  );
}
