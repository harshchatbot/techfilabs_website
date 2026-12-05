import type { Metadata } from "next";
import Shell from "@/components/home/Shell";
import JsonLd from "@/components/home/JsonLd";
import { posts, postCard, esc } from "@/components/home/content";
import { ORGANIZATION_CONFIG } from "@/config/organization";
import { createPageMetadata } from "@/utils/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Insights on AI Agents and Salesforce",
  description: "Practical guides on custom AI agents, RAG assistants, Salesforce industry clouds and keeping your org clean, from the TechFi Labs team.",
  path: "/blog",
  keywords: ["AI agents blog", "RAG guide", "Salesforce guides", "Financial Services Cloud"],
});

export default function BlogPage() {
  const html = `<main class="view on" id="blog"><div class="wrap vhero"><h1 style="font-size:clamp(40px,5.4vw,72px);font-weight:800">Insights</h1><p class="lead">Practical guides on AI agents, Salesforce industry clouds and clean orgs. Written by the people who build them.</p></div><div class="wrap grid3" id="grid">${posts.map((p, i) => postCard(p, "", "g" + i)).join("")}</div></main>`;
  return (
    <>
      <Shell html={html} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${ORGANIZATION_CONFIG.name} Insights`,
          url: `${ORGANIZATION_CONFIG.url}/blog`,
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: esc(p.t), url: `${ORGANIZATION_CONFIG.url}/blog/${p.s}`, datePublished: p.d })),
        }}
      />
    </>
  );
}
