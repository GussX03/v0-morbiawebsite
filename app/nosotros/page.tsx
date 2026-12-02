import Link from "next/link"
import { TbArrowRight } from "react-icons/tb"
import SeoStructuredData from "@/components/seo-structured-data"
import SiteBreadcrumb from "@/components/site-breadcrumb"
import SiteHeader from "@/components/site-header"
import { ServiceFooter } from "@/components/service-shared"
import { servicesPath } from "@/lib/seo-content"
import { breadcrumbEntity, organizationId, pageEntity, pageMetadata, publicPages, type Breadcrumb } from "@/lib/site-seo"

const page = publicPages.about
const crumbs: Breadcrumb[] = [{ name: "Inicio", path: "/" }, { name: "Nosotros", path: page.path }]
const breadcrumb = breadcrumbEntity(page, crumbs)

export const metadata = pageMetadata(page)

export default function AboutPage() {
  return (
    <main className="service-page min-h-screen bg-[#f4fbff] text-[#062b52]">
      <SiteHeader />
      <section className="service-hero morbia-diagonal">
        <div className="service-container">
          <SiteBreadcrumb crumbs={crumbs} />
          <h1 className="max-w-3xl text-4xl leading-tight sm:text-6xl">Conoce a Morbia</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#eaf6f7]">
            Somos una empresa de tecnología y marketing digital con base en Puebla y Tlaxcala, México. Diseñamos páginas web, chatbots y automatizaciones y ayudamos a empresas a mantener actualizada su presencia en Google y redes. Trabajamos con equipos de cualquier ubicación.
          </p>
        </div>
      </section>
      <section className="service-section">
        <div className="service-container grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <h2 className="service-heading">Cómo trabajamos</h2>
          <div className="space-y-5 text-lg leading-8 text-[#375a6e]">
            <p>Empezamos por revisar qué está pasando en tu negocio. Si las solicitudes llegan incompletas, por ejemplo, vemos qué pregunta el cliente, qué necesita saber el equipo y dónde conviene guardar esa información.</p>
            <p>Con ese recorrido definimos el primer cambio y cómo comprobar que ayuda. Puede ser una página que explica el servicio, un formulario que reúne los datos o una automatización que avisa a la persona responsable.</p>
            <Link href={servicesPath} className="inline-flex items-center gap-2 font-bold text-[#08718a] underline-offset-4 hover:underline">
              Explora nuestros servicios <TbArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="service-section service-section-photo border-t border-[#c9e4e9]">
        <div className="service-container">
          <h2 className="service-heading">Productos que desarrollamos</h2>
          <dl className="mt-7 max-w-3xl divide-y divide-[#b9d8e1]">
            <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
              <dt><a href="https://nexacv.morbia.com.mx/" className="font-bold text-[#08718a] underline underline-offset-4">NexaCV</a></dt>
              <dd className="leading-7 text-[#375a6e]">Una herramienta para preparar y adaptar tu currículum a la vacante que te interesa.</dd>
            </div>
            <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
              <dt><a href="https://finzen.morbia.com.mx/" className="font-bold text-[#08718a] underline underline-offset-4">FinZen</a></dt>
              <dd className="leading-7 text-[#375a6e]">Una app de finanzas personales para registrar ingresos, gastos y metas de ahorro.</dd>
            </div>
          </dl>
          <Link href="/contacto" className="service-button mt-8">Cuéntanos tu proyecto <TbArrowRight aria-hidden="true" /></Link>
        </div>
      </section>
      <ServiceFooter />
      <SeoStructuredData nodes={[
        { ...pageEntity(page, "AboutPage"), mainEntity: { "@id": organizationId }, breadcrumb: { "@id": breadcrumb["@id"] } },
        breadcrumb,
      ]} />
    </main>
  )
}
