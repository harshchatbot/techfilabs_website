import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shell from "@/components/home/Shell";
import JsonLd from "@/components/home/JsonLd";
import { posts, postBySlug, postCard, cov, esc } from "@/components/home/content";
import { ORGANIZATION_CONFIG } from "@/config/organization";
import { createPageMetadata } from "@/utils/metadata";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.s }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return createPageMetadata({ title: p.t, description: p.e, path: `/blog/${p.s}`, keywords: [p.c, "TechFi Labs"] });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const i = posts.indexOf(p);
  const more = posts.filter((x) => x.s !== p.s).slice(0, 2);
  const html = `<main class="view on" id="post"><article class="art"><a class="back" href="/blog">‹ All articles</a><div class="meta" style="margin-top:22px"><span style="color:#A6E25A;font-weight:600">${esc(p.c)}</span><span>${p.m} min read</span><span>TechFi Labs team</span></div><h1>${esc(p.t)}</h1><p class="lead" style="margin:0">${esc(p.e)}</p><div class="cov">${cov(p.v, "a" + i)}</div>${p.body}<div class="cta"><h3>Want help with this?</h3><p>Book a free 20-minute call, or ask Fi, our AI agent, in the corner of this page.</p><a class="btn pri" href="/#contact">Book a free call</a></div></article><div class="wrap grid3" style="padding-bottom:80px">${more.map((x, k) => postCard(x, "", "m" + k)).join("")}</div></main>`;
  const url = `${ORGANIZATION_CONFIG.url}/blog/${p.s}`;
  return (
    <>
      <Shell html={html} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.t,
          description: p.e,
          datePublished: p.d,
          dateModified: p.d,
          mainEntityOfPage: url,
          url,
          author: { "@type": "Organization", name: ORGANIZATION_CONFIG.name, url: ORGANIZATION_CONFIG.url },
          publisher: { "@id": `${ORGANIZATION_CONFIG.url}/#organization` },
          image: ORGANIZATION_CONFIG.socialImageUrl,
        }}
      />
    </>
  );
}
