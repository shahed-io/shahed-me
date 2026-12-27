import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/api";
import { SITE_ORIGIN } from "@/lib/identity";

export const dynamic = "force-static";
export const revalidate = 3600;

const STATIC_ROUTES: Array<{
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", lastModified: "2026-12-27T12:00:00Z", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", lastModified: "2026-12-27T12:00:00Z", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services", lastModified: "2026-12-27T12:00:00Z", changeFrequency: "monthly", priority: 0.9 },
  { path: "/projects", lastModified: "2026-12-27T12:00:00Z", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", lastModified: "2026-12-27T12:00:00Z", changeFrequency: "weekly", priority: 0.9 },
  { path: "/contact", lastModified: "2026-12-27T12:00:00Z", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy", lastModified: "2026-12-27T12:00:00Z", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", lastModified: "2026-12-27T12:00:00Z", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts } = await getBlogPosts();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_ORIGIN}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const modDate = post.updated_at || post.published_at;
    return {
      url: `${SITE_ORIGIN}/blog/${post.slug}`,
      lastModified: modDate ? new Date(modDate) : undefined,
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  return [...staticEntries, ...blogEntries];
}
