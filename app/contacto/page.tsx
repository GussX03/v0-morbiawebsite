import Link from "next/link"
import { TbArrowRight } from "react-icons/tb"
import SeoStructuredData from "@/components/seo-structured-data"
import SiteBreadcrumb from "@/components/site-breadcrumb"
import SiteHeader from "@/components/site-header"
import { ServiceFooter } from "@/components/service-shared"
import { businessContact, servicesPath } from "@/lib/seo-content"
import { breadcrumbEntity, organizationId, pageEntity, pageMetadata, publicPages, type Breadcrumb } from "@/lib/site-seo"

const page = publicPages.contact
const crumbs: Breadcrumb[] = [{ name: "Inicio", path: "/" }, { name: "Contacto", path: page.path }]
const breadcrumb = breadcrumbEntity(page, crumbs)

export const metadata = pageMetadata(page)

export default function ContactPage() {
  return (
    <main className="service-page min-h-screen bg-[#f4fbff] text-[#062b52]">
      <SiteHeader />
      <section className="service-hero morbia-diagonal">
        <div className="service-container">
          <SiteBreadcrumb crumbs={crumbs} />
          <h1 className="max-w-3xl text-4xl leading-tight sm:text-6xl">Contacta a Morbia</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#eaf6f7]">
            Escríbenos para revisar un proyecto web, de marketing digital o de automatización. Cuéntanos qué quieres mejorar y cómo trabaja tu equipo hoy.
          </p>
          <a href={businessContact.whatsapp} target="_blank" rel="noopener noreferrer" className="service-button mt-7">
            Escríbenos por WhatsApp <TbArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="service-section">
        <div className="service-container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="service-heading">Dónde encontrarnos</h2>
            <dl className="mt-6 divide-y divide-[#c9e4e9]">
              <div className="py-4"><dt className="font-semibold">Correo</dt><dd className="mt-1"><a className="text-[#08718a] underline underline-offset-4" href={`mailto:${businessContact.email}`}>{businessContact.email}</a></dd></div>
              <div className="py-4"><dt className="font-semibold">Teléfono</dt><dd className="mt-1"><a className="text-[#08718a] underline underline-offset-4" href={`tel:${businessContact.phone}`}>{businessContact.phoneLabel}</a></dd></div>
              <div className="py-4"><dt className="font-semibold">Ubicación</dt><dd className="mt-1 text-[#375a6e]">Puebla y Tlaxcala, México. Atendemos proyectos a distancia.</dd></div>
            </dl>
            <a href={businessContact.maps} className="mt-4 inline-flex items-center gap-2 font-bold text-[#08718a] underline-offset-4 hover:underline">
              Ver el perfil de Morbia en Google Maps <TbArrowRight aria-hidden="true" />
            </a>
          </div>
          <div>
            <h2 className="service-heading">Qué incluir al escribirnos</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-7 text-[#375a6e]">
              <li>Qué hace tu negocio y a quién atiendes.</li>
              <li>Qué quieres cambiar, por ejemplo, recibir cotizaciones desde tu sitio o automatizar los recordatorios.</li>
              <li>Si ya tienes una página o un proceso en marcha, comparte el enlace o describe cómo funciona.</li>
            </ul>
            <Link href={servicesPath} className="mt-6 inline-flex items-center gap-2 font-bold text-[#08718a] underline-offset-4 hover:underline">
              Ver todos los servicios <TbArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <ServiceFooter />
      <SeoStructuredData nodes={[
        { ...pageEntity(page, "ContactPage"), mainEntity: { "@id": organizationId }, breadcrumb: { "@id": breadcrumb["@id"] } },
        breadcrumb,
      ]} />
    </main>
  )
}
