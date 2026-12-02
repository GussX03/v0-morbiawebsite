import type { MetadataRoute } from "next"
import { canonicalUrl, indexedPages } from "@/lib/site-seo"

export default function sitemap(): MetadataRoute.Sitemap {
  return indexedPages.map(({ path }) => ({ url: canonicalUrl(path) }))
}
