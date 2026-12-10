import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PageTransition } from "@/components/ui/page-transition";
import { SiteSettingsLoader } from "@/components/SiteSettingsLoader";
import { PageSeoLoader } from "@/components/PageSeoLoader";
import Index from "./pages/Index.tsx";

const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const LazySupportWidget = lazy(() =>
  import("@/components/SupportWidget").then(({ SupportWidget }) => ({ default: SupportWidget }))
);
const Auth = lazy(() => import("./pages/Auth.tsx"));
const Timeline = lazy(() => import("./pages/Timeline.tsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.tsx"));
const MdShahed = lazy(() => import("./pages/MdShahed.tsx"));
const ShahedBusiness = lazy(() => import("./pages/ShahedBusiness.tsx"));
const CeoLayout = lazy(() => import("./pages/ceo/CeoLayout.tsx"));
const CeoDashboard = lazy(() => import("./pages/ceo/Dashboard.tsx"));
const CeoTickets = lazy(() => import("./pages/ceo/Tickets.tsx"));
const CeoBlog = lazy(() => import("./pages/ceo/Blog.tsx"));
const SeoManager = lazy(() => import("./pages/ceo/SeoManager.tsx"));
const SemrushSuite = lazy(() => import("./pages/ceo/SemrushSuite.tsx"));
const PageSeo = lazy(() => import("./pages/ceo/PageSeo.tsx"));
const CeoRankings = lazy(() => import("./pages/ceo/Rankings.tsx"));
const CeoSettings = lazy(() => import("./pages/ceo/Settings.tsx"));
const CeoBackup = lazy(() => import("./pages/ceo/Backup.tsx"));
const MdShahedWebDeveloper = lazy(() => import("./pages/MdShahedWebDeveloper.tsx"));
const BangladeshWebDevelopment = lazy(() => import("./pages/BangladeshWebDevelopment.tsx"));
const DigitalConsulting = lazy(() => import("./pages/DigitalConsulting.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.tsx"));
const BlogCategory = lazy(() => import("./pages/BlogCategory.tsx"));
const About = lazy(() => import("./pages/About.tsx"));
const Skills = lazy(() => import("./pages/Skills.tsx"));
const Projects = lazy(() => import("./pages/Projects.tsx"));
const Services = lazy(() => import("./pages/Services.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const RouteFallback = () => (
  <div
    role="status"
    aria-label="Loading page"
    className="min-h-screen bg-background text-foreground flex items-center justify-center px-6"
  >
    <div className="flex flex-col items-center gap-3">
      <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
        Md Shahed<span className="text-primary">.</span>
      </span>
      <div className="h-0.5 w-28 overflow-hidden rounded-full bg-border">
        <div className="h-full w-1/2 rounded-full bg-primary animate-pulse" />
      </div>
    </div>
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/ceo");
  return (
    <PageTransition>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<Auth />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/md-shahed" element={<MdShahed />} />
          <Route path="/shahed-business" element={<ShahedBusiness />} />
          <Route path="/ceo" element={<CeoLayout />}>
            <Route index element={<CeoDashboard />} />
            <Route path="blog" element={<CeoBlog />} />
            <Route path="semrush" element={<SemrushSuite />} />
            <Route path="seo" element={<SeoManager />} />
            <Route path="page-seo" element={<PageSeo />} />
            <Route path="rankings" element={<CeoRankings />} />
            <Route path="tickets" element={<CeoTickets />} />
            <Route path="backup" element={<CeoBackup />} />
            <Route path="settings" element={<CeoSettings />} />
          </Route>
          <Route path="/md-shahed-web-developer" element={<MdShahedWebDeveloper />} />
          <Route path="/bangladesh-web-development" element={<BangladeshWebDevelopment />} />
          <Route path="/digital-consulting" element={<DigitalConsulting />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/category/:tag" element={<BlogCategory />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        {!isAdminRoute && (
          <Suspense fallback={null}>
            <LazySupportWidget />
          </Suspense>
        )}
      </Suspense>
    </PageTransition>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SiteSettingsLoader />
        <PageSeoLoader />
        <AnimatedRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
