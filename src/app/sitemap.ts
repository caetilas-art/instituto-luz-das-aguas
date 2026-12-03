import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE_URL}/images/og-instituto-luz-das-aguas.jpg`,
        `${SITE_URL}/images/logo-instituto-luz-das-aguas.jpg`,
        `${SITE_URL}/images/foto-bruna.jpg`,
        `${SITE_URL}/images/foto-01.jpg`,
        `${SITE_URL}/images/foto-02.jpg`,
      ],
    },
  ];
}
