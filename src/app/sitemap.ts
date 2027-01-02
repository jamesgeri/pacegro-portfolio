import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/content";
import { getAllInsights } from "@/lib/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const insights = getAllInsights();
  const latestPostDate = insights[0]?.date
    ? new Date(`${insights[0].date}T00:00:00Z`)
    : new Date();

  const staticRoutes = [
    "",
    "/services",
    "/industries",
    "/about",
    "/insights",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: latestPostDate,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.id}/`,
    lastModified: latestPostDate,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const insightRoutes = insights.map((post) => {
    const parsed = new Date(`${post.date}T00:00:00Z`);
    return {
      url: `${baseUrl}/insights/${post.slug}/`,
      lastModified: Number.isNaN(parsed.getTime()) ? latestPostDate : parsed,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    };
  });

  return [...staticRoutes, ...serviceRoutes, ...insightRoutes];
}
