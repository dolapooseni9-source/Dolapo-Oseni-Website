import type { MetadataRoute } from "next";
import { siteContent } from "@/data/siteContent";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteContent.seo.siteUrl;
  const routes = [
    "",
    "/about",
    "/work",
    ...siteContent.concepts.map((c) => `/work/${c.slug}`),
    "/contact",
  ];

  if (siteContent.reviews.length > 0) {
    routes.push("/reviews");
  }

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
