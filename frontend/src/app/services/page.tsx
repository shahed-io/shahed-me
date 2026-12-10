import { getProducts } from "@/lib/api";
import ServiceOrderGrid from "@/components/ServiceOrderGrid";

export const metadata = {
  title: "Services & Packages",
  description: "Full-spectrum web development: custom web apps, SaaS, e-commerce, WordPress, corporate websites, APIs, and technical SEO.",
};

export default async function ServicesPage() {
  const { products } = await getProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Web Development Services
        </span>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">
          End-to-End Web Solutions
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          From custom web applications and high-converting e-commerce stores to WordPress,
          corporate websites, and technical SEO — select a package or request a custom scope.
        </p>
      </div>

      <ServiceOrderGrid products={products} />
    </div>
  );
}
