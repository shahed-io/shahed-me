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
    absolute: "Privacy Policy | Md Shahed",
  },
  description:
    "Privacy policy for shahed.com.bd — how Md Shahed handles project inquiry details sent by email, WhatsApp, or the contact form.",
  alternates: pageAlternates("/privacy"),
};

export default function PrivacyPage() {
  return (
    <div className="page-shell py-16 space-y-8">
      <JsonLd
        data={getWebPageJsonLd({
          type: "WebPage",
          url: `${SITE_ORIGIN}/privacy`,
          name: "Privacy Policy | Md Shahed",
          description:
            "Privacy policy for shahed.com.bd — how Md Shahed handles project inquiry details.",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />
      <PolicyDocument
        kicker="Shahed IT · shahed.com.bd"
        title="Privacy"
        accent="Policy"
        updated="27 December 2026"
        relatedHref="/terms"
        relatedLabel="Terms"
        intro={
          <>
            This policy explains how <span className="tone-blue">{PERSON.name}</span>,{" "}
            <span className="tone-indigo">Senior Web Developer in Bangladesh</span> and{" "}
            <span className="tone-emerald">CEO &amp; Founder of Shahed IT</span>, handles information
            sent through https://shahed.com.bd/, email, WhatsApp, or a package order request.
          </>
        }
        sections={[
          {
            id: "who",
            title: "Who this policy covers",
            tone: "blue",
            body: (
              <>
                <p>
                  This policy applies to visitors and clients who use the official website of{" "}
                  {PERSON.name} and Shahed IT, based in {PERSON.location}. It covers project
                  inquiries, package order requests, and messages sent to the contact channels listed
                  on this site.
                </p>
                <p>
                  The official contact details are{" "}
                  <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
                    {SOCIAL_LINKS.emailRaw}
                  </a>{" "}
                  and WhatsApp {SOCIAL_LINKS.phoneDisplay}.
                </p>
              </>
            ),
          },
          {
            id: "collect",
            title: "Information that is collected",
            tone: "indigo",
            body: (
              <>
                <p>When you contact Md Shahed or request a package, the site may collect:</p>
                <ul>
                  <li>Your name, email address, and phone or WhatsApp number</li>
                  <li>Project subject, budget range, package name, and message or notes</li>
                  <li>The contents of emails or WhatsApp messages you send directly</li>
                </ul>
                <p>
                  The public pages of this website do not ask you to create an account. A private
                  dashboard, if used by authorized staff, may store a login session in the browser so
                  the signed-in session can continue.
                </p>
              </>
            ),
          },
          {
            id: "use",
            title: "How the information is used",
            tone: "violet",
            body: (
              <>
                <p>Inquiry and order details are used only to:</p>
                <ul>
                  <li>Reply to your project request</li>
                  <li>Prepare a scope, timeline, or estimate</li>
                  <li>Continue the conversation about web development work</li>
                  <li>Keep a record of the request so it can be followed up</li>
                </ul>
                <p>Personal inquiry details are not sold, rented, or traded.</p>
              </>
            ),
          },
          {
            id: "share",
            title: "Storage and sharing",
            tone: "emerald",
            body: (
              <>
                <p>
                  Inquiry and order records are stored so the request can be reviewed and answered.
                  They may be processed by the website hosting, email, and WhatsApp services needed
                  to receive and reply to your message.
                </p>
                <p>
                  Information is shared only when it is needed to deliver the requested service, to
                  operate those communication channels, or when the law requires it.
                </p>
              </>
            ),
          },
          {
            id: "cookies",
            title: "Cookies and browser storage",
            tone: "amber",
            body: (
              <p>
                This website does not use advertising cookies or sell visitor profiles. Ordinary
                browser storage may be used for site features such as a private dashboard login
                session. You can clear site data from your browser at any time.
              </p>
            ),
          },
          {
            id: "keep",
            title: "How long information is kept",
            tone: "rose",
            body: (
              <p>
                Inquiry and order details are kept for as long as needed to reply, complete the
                related work, and keep a reasonable business record. You may ask for a copy,
                correction, or deletion of your inquiry details, unless a record must be kept for an
                active project or a legal requirement.
              </p>
            ),
          },
          {
            id: "choices",
            title: "Your choices",
            tone: "blue",
            body: (
              <p>
                You can choose not to send a form. You may also contact Md Shahed by email or
                WhatsApp and ask what inquiry details are held about you, or ask for those details to
                be updated or removed.
              </p>
            ),
          },
          {
            id: "links",
            title: "External links",
            tone: "indigo",
            body: (
              <p>
                The site links to Facebook, LinkedIn, GitHub, X, Instagram, Threads, WhatsApp, and
                other external pages. Those services have their own privacy practices. This policy
                covers shahed.com.bd, not those third-party sites.
              </p>
            ),
          },
          {
            id: "children",
            title: "Children",
            tone: "violet",
            body: (
              <p>
                This website is meant for business and project inquiries. It is not directed at
                children, and project details should be sent by an adult or by someone authorized to
                act for a business.
              </p>
            ),
          },
          {
            id: "changes",
            title: "Changes to this policy",
            tone: "emerald",
            body: (
              <p>
                This policy may be updated when the website, contact process, or legal requirements
                change. The date at the top of this page shows the latest revision.
              </p>
            ),
          },
          {
            id: "contact",
            title: "Contact",
            tone: "amber",
            body: (
              <p>
                Questions about this policy can be sent to{" "}
                <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
                  {SOCIAL_LINKS.emailRaw}
                </a>{" "}
                or WhatsApp {SOCIAL_LINKS.phoneDisplay}. See also the{" "}
                <Link href="/terms" className="font-semibold text-blue-700 hover:underline">
                  Terms
                </Link>{" "}
                page.
              </p>
            ),
          },
        ]}
      />
    </div>
  );
}
