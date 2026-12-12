import type { MetadataRoute } from "next";

/**
 * Crawling is allowed on purpose: search engines must be able to read the `noindex` tag
 * to keep pages out of results, and WhatsApp needs to read the preview image.
 * noindex is not privacy — use SITE_PASSWORD for a private preview (see DEPLOYMENT_GUIDE.md).
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }] };
}
