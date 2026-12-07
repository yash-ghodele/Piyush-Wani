import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";
import { researchItems } from "@/content/research";
import { experienceList } from "@/content/experience";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  const researchRoutes: MetadataRoute.Sitemap = researchItems.map((item) => ({
    url: `${SITE_URL}/research/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const experienceRoutes: MetadataRoute.Sitemap = experienceList.map(
    (item) => ({
      url: `${SITE_URL}/experience/${item.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [...staticRoutes, ...researchRoutes, ...experienceRoutes];
}
