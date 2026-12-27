import { FALLBACK_POSTS, FALLBACK_PRODUCTS, FALLBACK_PROJECTS } from "./identity";

const SERVER_API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  `${process.env.BACKEND_INTERNAL_URL || "http://127.0.0.1:5000"}/api`;

export const API_BASE =
  typeof window !== "undefined"
    ? process.env.NEXT_PUBLIC_API_URL || "/api"
    : SERVER_API_BASE;

export async function parseApiResponse<T = Record<string, unknown>>(
  res: Response
): Promise<T> {
  const text = await res.text();
  const contentType = res.headers.get("content-type") || "";
  const trimmed = text.trim();

  if (
    !contentType.includes("application/json") &&
    (trimmed.startsWith("<!DOCTYPE") || trimmed.startsWith("<html") || trimmed.startsWith("<"))
  ) {
    throw new Error(
      "API backend unavailable (received HTML instead of JSON). Ensure the Node.js server (server.js) is running or NEXT_PUBLIC_API_URL is set."
    );
  }

  let data: unknown = {};
  if (trimmed) {
    try {
      data = JSON.parse(trimmed);
    } catch {
      throw new Error(
        res.ok
          ? "Invalid JSON response from server."
          : `Server error (${res.status}). Please try again.`
      );
    }
  }

  if (!res.ok) {
    const errMsg =
      typeof data === "object" && data !== null && "error" in data
        ? String((data as { error?: unknown }).error)
        : `Request failed (${res.status})`;
    throw new Error(errMsg);
  }

  return data as T;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  summary: string;
  description?: string;
  price_bdt: number | string;
  price_usd: number | string;
  billing_cycle: string;
  delivery_days: number;
  features: string[];
  image_url?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client_or_ventures: string;
  year: string;
  role: string;
  summary: string;
  impact_metric?: string;
  tech_stack: string[];
  image_url?: string;
  live_url?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  category: string;
  cover_image?: string;
  read_time_minutes: number;
  published_at: string;
  updated_at?: string;
}

async function safeFetchJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getProjects(): Promise<{ projects: Project[]; live: boolean }> {
  const data = await safeFetchJson<{ projects: Project[] }>("/projects");
  if (data?.projects?.length) {
    return { projects: data.projects, live: true };
  }
  return { projects: FALLBACK_PROJECTS, live: false };
}

export async function getProducts(): Promise<{ products: Product[]; live: boolean }> {
  const data = await safeFetchJson<{ products: Product[] }>("/products");
  if (data?.products?.length) {
    return { products: data.products, live: true };
  }
  return { products: FALLBACK_PRODUCTS, live: false };
}

export async function getBlogPosts(): Promise<{ posts: BlogPost[]; live: boolean }> {
  const data = await safeFetchJson<{ posts: BlogPost[] }>("/blog");
  if (data?.posts?.length) {
    return { posts: data.posts, live: true };
  }
  return { posts: FALLBACK_POSTS, live: false };
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const data = await safeFetchJson<{ post: BlogPost }>(`/blog/${slug}`);
  if (data?.post) return data.post;
  return FALLBACK_POSTS.find((p) => p.slug === slug) || null;
}
