import type { MetadataRoute } from "next";
import {
  SERVICE_LANDING_DATA,
  PRODUCTS_DATA,
  CASE_STUDIES_DATA,
} from "@/constants/data";
import { ORGANIZATION_CONFIG } from "@/config/organization";
import { posts } from "@/components/home/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = ORGANIZATION_CONFIG.url;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/case-studies`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date("2026-09-07"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = Object.keys(
    SERVICE_LANDING_DATA
  ).map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = PRODUCTS_DATA.filter(
    (product) => product.indexable !== false
  ).map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const caseStudyPages: MetadataRoute.Sitemap = CASE_STUDIES_DATA.map(
    (study) => ({
      url: `${baseUrl}/case-studies/${study.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const blogPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: `${baseUrl}/blog/${p.s}`,
      lastModified: new Date(p.d),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [
    ...staticPages,
    ...blogPages,
    ...servicePages,
    ...productPages,
    ...caseStudyPages,
  ];
}
