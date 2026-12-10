import Link from "next/link";
import { getBlogPosts } from "@/lib/api";

export const metadata = {
  title: "Journal",
  description: "Articles on web development, e-commerce, UI/UX, technical SEO, and entrepreneurship by Md Shahed.",
};

const CAT_BADGES = [
  "bg-blue-50 text-blue-700 border-blue-200",
  "bg-emerald-50 text-emerald-700 border-emerald-200",
  "bg-amber-50 text-amber-800 border-amber-200",
];

export default async function BlogPage() {
  const { posts } = await getBlogPosts();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-10 bg-white">
      <div>
        <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
          Journal
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-900">
          Writing &amp; <span className="font-serif italic font-normal text-amber-600">Field Notes</span>
        </h1>
      </div>

      <div className="space-y-5">
        {posts.map((post, idx) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group card-elevated block rounded-2xl p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-semibold ${
                  CAT_BADGES[idx % CAT_BADGES.length]
                }`}
              >
                {post.category}
              </span>
              <span className="text-slate-500">{post.read_time_minutes} min read</span>
            </div>
            <h2 className="mt-3 font-heading text-2xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
