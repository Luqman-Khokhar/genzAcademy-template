import type { MetadataRoute } from "next";
import { getLiveCourses } from "@/lib/data/courses";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await getLiveCourses();
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/courses`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/diploma`, changeFrequency: "monthly", priority: 0.7 },
    ...courses.map((c) => ({ url: `${site.url}/courses/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
