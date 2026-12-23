import type { Metadata } from "next";
import Shell from "@/components/home/Shell";
import JsonLd from "@/components/home/JsonLd";
import { HOME } from "@/components/home/markup";
import {
  mqHtml, tabsHtml, panesHtml, cloudPane, ucPane, clouds, ucs,
  stackHtml, rowsHtml, featHtml, faqHtml, faq, products,
} from "@/components/home/content";
import { ORGANIZATION_CONFIG } from "@/config/organization";
import { createPageMetadata } from "@/utils/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Salesforce Consulting, Software Development and AI Automation",
  description:
    "TechFi Labs is a Salesforce consulting and software engineering company from Jaipur, India, listed on AppExchange. Salesforce, websites, web and mobile apps, AI automation, and engineers on contract.",
  path: "/",
  keywords: [
    "Salesforce consulting company India",
    "Salesforce development services",
    "software development company Jaipur",
    "web and mobile app development",
    "AI automation services",
    "WhatsApp AI agent",
    "IT staff augmentation India",
    "dedicated Salesforce developers",
    ORGANIZATION_CONFIG.name,
  ],
});

const fill = (html: string) =>
  html
    .replace("<!--@mq-->", mqHtml())
    .replace("<!--@cltabs-->", tabsHtml(clouds, "t"))
    .replace("<!--@clpanes-->", panesHtml(clouds, "t", cloudPane))
    .replace("<!--@uctabs-->", tabsHtml(ucs, "u"))
    .replace("<!--@ucpanes-->", panesHtml(ucs, "u", ucPane))
    .replace("<!--@stackc-->", stackHtml())
    .replace("<!--@rows-->", rowsHtml())
    .replace("<!--@feat-->", featHtml())
    .replace("<!--@faq-->", faqHtml())
    // Testimonials appear once real, approved client quotes are added.
    .replace("<!--@testimonials-->", "");

const url = ORGANIZATION_CONFIG.url;
const schema = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Products built by TechFi Labs",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: p.n,
        description: p.d,
        applicationCategory: p.p,
        url: p.l[1].startsWith("http") ? p.l[1] : `${url}${p.l[1].startsWith("/#") ? "/" : p.l[1]}`,
        publisher: { "@id": `${url}/#organization` },
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Veer Singh",
    jobTitle: "Founder",
    worksFor: { "@id": `${url}/#organization` },
    image: `${url}/founder-veer-singh.webp`,
  },
];

export default function HomePage() {
  return (
    <>
      <Shell html={`<main id="home" class="view on">${fill(HOME)}</main>`} />
      <JsonLd data={schema} />
    </>
  );
}
