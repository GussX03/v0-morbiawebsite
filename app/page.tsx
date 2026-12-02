import HomeWebsite from "@/components/home-website"
import SeoStructuredData from "@/components/seo-structured-data"
import { organizationId, pageEntity, pageMetadata, publicPages } from "@/lib/site-seo"

const page = publicPages.home

export const metadata = pageMetadata(page)

export default function HomePage() {
  return (
    <>
      <SeoStructuredData nodes={[{ ...pageEntity(page), mainEntity: { "@id": organizationId } }]} />
      <HomeWebsite />
    </>
  )
}
