import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sineklikfransa.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          tr: "https://sineklikfransa.com",
          fr: "https://sineklikfransa.com",
        },
      },
    },
  ];
}
