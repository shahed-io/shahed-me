import { Link } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, MapPin, GraduationCap, Briefcase } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { SmartImage } from "@/components/ui/smart-image";
import { useGlobalSearch, GlobalSearch } from "@/components/GlobalSearch";
import { SOCIAL_LINKS } from "@/lib/identity";
import aboutPhoto from "/hero-portrait.jpg";

const About = () => {
  const { open, setOpen } = useGlobalSearch();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="About Md Shahed — CEO & Founder of Shahed IT | Rajshahi, Bangladesh"
        description="About Md Shahed: CEO & Founder of Shahed IT (est. 2019), CNPI CSE alumnus, and Senior Full-Stack Web Developer based in Rajshahi, Bangladesh. Next.js, Node.js, Express.js & PostgreSQL."
        canonical="https://shahed.com.bd/about"
        type="profile"
        keywords="About Md Shahed, Shahed IT, Md Shahed Rajshahi, CNPI, Next.js developer Bangladesh"
      />
      <Navbar onOpenSearch={() => setOpen(true)} />

      <main className="pt-28 pb-20">
        <section className="container mx-auto px-6">
          <SectionHeading
            index="ABOUT"
            eyebrow="Founder & Engineer"
            title="The story behind"
            accent="Md Shahed."
            subtitle="Entrepreneur, Computer Science enthusiast, and full-stack web developer building dependable software from Rajshahi, Bangladesh."
          />

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="aspect-[4/4.2] bg-muted overflow-hidden">
                  <SmartImage
                    src={aboutPhoto}
                    alt="Md Shahed — CEO & Founder of Shahed IT"
                    loading="eager"
                    decoding="async"
                    width={480}
                    height={504}
                    className="w-full h-full object-cover object-top"
                    fallbackMessage="Portrait unavailable"
                  />
                </div>
                <div className="p-5 border-t border-border space-y-2.5 text-sm">
                  <div className="flex items-center gap-1.5 font-heading font-semibold text-foreground">
                    <span>Md Shahed</span>
                    <BadgeCheck className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Briefcase className="w-3.5 h-3.5 text-primary" />
                    <span>CEO &amp; Founder at Shahed IT (2019 – Present)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <GraduationCap className="w-3.5 h-3.5 text-primary" />
                    <span>Chapainawabganj Govt. Polytechnic Institute (CNPI)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>Rajshahi, Bangladesh</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 text-base text-muted-foreground leading-relaxed">
              <p>
                I'm <strong className="text-foreground font-semibold">Md Shahed</strong>, a Bangladeshi entrepreneur and
                Senior Full-Stack Web Developer based in <strong className="text-foreground font-medium">Rajshahi</strong>.
                My background in Computer Science &amp; Engineering at{" "}
                <strong className="text-foreground font-medium">Chapainawabganj Govt. Polytechnic Institute (CNPI)</strong>{" "}
                shaped how I think about software — clean fundamentals, structured data, and pragmatic problem solving.
              </p>
              <p>
                In <strong className="text-foreground font-medium">2019</strong>, I founded{" "}
                <strong className="text-foreground font-medium">Shahed IT</strong>. Since then, I've partnered with
                founders, startups, and SMEs across Bangladesh to build production web applications using{" "}
                <span className="text-foreground">Next.js, Node.js, Express.js, and PostgreSQL</span> — from custom
                e-commerce platforms to corporate systems and SEO-driven growth engines.
              </p>
              <p>
                My guiding principle is simple: <strong className="text-foreground font-medium">Learning. Building. Growing.</strong>{" "}
                Technology changes quickly, so I focus on timeless engineering craft — fast load times, clear information
                architecture, secure APIs, and relational databases that stay healthy as a business scales.
              </p>
              <p>
                Away from the keyboard, I enjoy traveling across northern Bangladesh — exploring history, architecture,
                and nature in Bogura, Rangpur, and Tetulia (Panchagarh) with a camera in hand.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Work With Me <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-foreground/30 transition-colors"
                >
                  Verified Facebook Profile <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default About;
