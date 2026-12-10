import { getProducts } from "@/lib/api";
import ServiceOrderGrid from "@/components/ServiceOrderGrid";
import CapabilitiesSection from "@/components/CapabilitiesSection";

export const metadata = {
  title: "Services & Packages",
  description: "Full-spectrum web development: custom web apps, SaaS, e-commerce, WordPress, corporate websites, APIs, and technical SEO.",
};

export default async function ServicesPage() {
  const { products } = await getProducts();

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-10 space-y-10">
        <div>
          <span className="inline-flex items-center rounded-full bg-violet-50 border border-violet-200 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-violet-700">
            Web Development Services
          </span>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-900">
            End-to-End <span className="font-serif italic font-normal text-blue-600">Web Solutions</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
            From custom web applications and high-converting e-commerce stores to WordPress,
            corporate websites, and technical SEO — select a package or request a custom scope.
          </p>
        </div>

        <ServiceOrderGrid products={products} />
      </div>

      <CapabilitiesSection />
    </div>
  );
}
