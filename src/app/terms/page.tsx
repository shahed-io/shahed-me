import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import PolicyDocument from "@/components/PolicyDocument";
import { PERSON, SITE_ORIGIN, SOCIAL_LINKS } from "@/lib/identity";
import { getWebPageJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Terms | Md Shahed",
  },
  description:
    "Terms for using shahed.com.bd and sending project inquiries to Md Shahed, Senior Web Developer in Bangladesh.",
  alternates: pageAlternates("/terms"),
};

export default function TermsPage() {
  return (
    <div className="page-shell py-16 space-y-8">
      <JsonLd
        data={getWebPageJsonLd({
          type: "WebPage",
          url: `${SITE_ORIGIN}/terms`,
          name: "Terms | Md Shahed",
          description:
            "Terms for using shahed.com.bd and sending project inquiries to Md Shahed.",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ]}
      />
      <PolicyDocument
        kicker="Shahed IT · shahed.com.bd"
        title="Terms"
        accent="and Conditions"
        updated="27 December 2026"
        relatedHref="/privacy"
        relatedLabel="Privacy Policy"
        intro={
          <>
            These terms apply to https://shahed.com.bd/, the official website of{" "}
            <span className="tone-blue">{PERSON.name}</span>,{" "}
            <span className="tone-indigo">Senior Web Developer in Bangladesh</span> and{" "}
            <span className="tone-emerald">CEO &amp; Founder of Shahed IT</span>. By using the site
            or sending a project inquiry, you agree to these terms.
          </>
        }
        sections={[
          {
            id: "who",
            title: "Who these terms cover",
            tone: "blue",
            body: (
              <p>
                These terms apply to visitors, prospective clients, and clients who browse the site,
                send an inquiry, or request a package from {PERSON.name} and Shahed IT in{" "}
                {PERSON.location}.
              </p>
            ),
          },
          {
            id: "use",
            title: "Using the website",
            tone: "indigo",
            body: (
              <>
                <p>
                  The site presents services, selected work, journal articles, package starting
                  points, and contact channels. You may use the site to learn about the work and to
                  send a genuine project inquiry.
                </p>
                <p>
                  You may not misuse the site, attempt to disrupt it, submit false contact details,
                  or use the forms to send spam or unlawful content.
                </p>
              </>
            ),
          },
          {
            id: "packages",
            title: "Services, packages, and prices",
            tone: "violet",
            body: (
              <p>
                Package prices and delivery times shown on the site are starting points for
                discussion. Final scope, timeline, and price depend on the actual project and are
                confirmed in writing before paid work begins. A listed package is not a finished
                contract by itself.
              </p>
            ),
          },
          {
            id: "inquiries",
            title: "Inquiries and order requests",
            tone: "emerald",
            body: (
              <>
                <p>
                  Sending a contact form, package order request, email, or WhatsApp message does not
                  by itself create a paid contract. It starts a conversation. Reply time depends on
                  the request.
                </p>
                <p>
                  Please send accurate contact details so the reply can reach you. Contact:{" "}
                  <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
                    {SOCIAL_LINKS.emailRaw}
                  </a>{" "}
                  or WhatsApp {SOCIAL_LINKS.phoneDisplay}.
                </p>
              </>
            ),
          },
          {
            id: "start",
            title: "When a project starts",
            tone: "amber",
            body: (
              <p>
                A project starts after the scope, timeline, price, and payment terms are confirmed in
                writing by both sides. Work outside the agreed scope may need a new estimate before
                it begins.
              </p>
            ),
          },
          {
            id: "client",
            title: "Client responsibilities",
            tone: "rose",
            body: (
              <p>
                Clients are responsible for providing timely content, access, feedback, and any
                third-party accounts needed for the work. Delays in materials or approvals can move
                the delivery date. You confirm that content you supply may legally be used on the
                project.
              </p>
            ),
          },
          {
            id: "payment",
            title: "Payments",
            tone: "blue",
            body: (
              <p>
                Payment amounts, methods, and schedules are agreed in writing for each project.
                Work, handover, or launch may pause if an agreed payment is overdue. Third-party
                costs such as domains, hosting, plugins, or payment-gateway fees are separate unless
                the written scope includes them.
              </p>
            ),
          },
          {
            id: "ip",
            title: "Intellectual property",
            tone: "indigo",
            body: (
              <p>
                After full payment for the agreed work, the client receives the agreed rights to the
                delivered project materials. {PERSON.name} may show completed public work in a
                portfolio unless the client asks in writing for that project to stay private.
                Pre-existing tools, libraries, and methods remain with their owners.
              </p>
            ),
          },
          {
            id: "third",
            title: "Third-party services",
            tone: "violet",
            body: (
              <p>
                Projects may use third-party platforms such as hosting, WordPress, payment gateways,
                or analytics tools. Those services have their own terms. Availability, pricing, or
                policy changes on those platforms are outside the control of this website.
              </p>
            ),
          },
          {
            id: "results",
            title: "Results and availability",
            tone: "emerald",
            body: (
              <p>
                Web work is delivered with professional care, but search rankings, sales, traffic,
                and uninterrupted third-party uptime cannot be guaranteed. The website itself may be
                updated, paused, or unavailable during maintenance.
              </p>
            ),
          },
          {
            id: "liability",
            title: "Limitation of liability",
            tone: "amber",
            body: (
              <p>
                To the extent allowed by law, {PERSON.name} and Shahed IT are not liable for
                indirect loss, lost profit, or issues caused by third-party services, client-supplied
                content, or use of the site beyond the agreed project scope. Any project-specific
                warranty is only what is written in the confirmed scope.
              </p>
            ),
          },
          {
            id: "privacy",
            title: "Privacy",
            tone: "rose",
            body: (
              <p>
                How inquiry details are handled is described on the{" "}
                <Link href="/privacy" className="font-semibold text-blue-700 hover:underline">
                  Privacy Policy
                </Link>{" "}
                page.
              </p>
            ),
          },
          {
            id: "changes",
            title: "Changes to these terms",
            tone: "blue",
            body: (
              <p>
                These terms may be updated when the website or service process changes. The date at
                the top of this page shows the latest revision. Continued use of the site after an
                update means you accept the revised terms.
              </p>
            ),
          },
          {
            id: "law",
            title: "Governing law and contact",
            tone: "indigo",
            body: (
              <p>
                These terms are governed by the laws of Bangladesh. Questions can be sent to{" "}
                <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
                  {SOCIAL_LINKS.emailRaw}
                </a>{" "}
                or WhatsApp {SOCIAL_LINKS.phoneDisplay}.
              </p>
            ),
          },
        ]}
      />
    </div>
  );
}
