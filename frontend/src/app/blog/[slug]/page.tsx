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
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-16 space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
      </Link>

      <header className="space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          {post.category} · {post.read_time_minutes} min read
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
          {post.title}
        </h1>
        <p className="text-base text-muted-foreground">{post.excerpt}</p>
      </header>

      {post.cover_image && (
        <img
          src={post.cover_image}
          alt={post.title}
          className="aspect-[16/9] w-full rounded-xl border border-border object-cover"
        />
      )}

      <div className="space-y-4 text-base leading-relaxed text-foreground/90 whitespace-pre-line">
        {post.content}
      </div>
    </article>
  );
}
