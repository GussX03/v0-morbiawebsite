import { siteEntities } from "@/lib/site-seo"

export default function SeoStructuredData({ nodes }: { nodes: object[] }) {
  const graph = { "@context": "https://schema.org", "@graph": [...siteEntities, ...nodes] }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  )
}
