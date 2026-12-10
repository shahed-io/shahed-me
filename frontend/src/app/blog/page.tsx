import Link from "next/link";
import { getBlogPosts } from "@/lib/api";

export const metadata = {
  title: "Journal",
  description: "Articles on web development, e-commerce, UI/UX, technical SEO, and entrepreneurship by Md Shahed.",
};

export default async function BlogPage() {
  const { posts } = await getBlogPosts();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Journal
        </span>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">
          Writing &amp; Field Notes
        </h1>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="block rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-colors"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-primary">
              <span>{post.category}</span>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground">{post.read_time_minutes} min read</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-foreground">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
