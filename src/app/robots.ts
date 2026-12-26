import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "Claude-SearchBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" }
    ],
    sitemap: "https://abduljalal-yusuf-nadabo.vercel.app/sitemap.xml",
    host: "https://abduljalal-yusuf-nadabo.vercel.app"
  };
}