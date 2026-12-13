import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://ahsecomx.github.io/AHSecomX";
  const basePath = new URL(base).pathname.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [`${basePath}/admin/`],
    },
    sitemap: base + "/sitemap.xml",
  };
}
