import Link from "next/link"
import { TbArrowDown as ArrowDown, TbArrowRight as ArrowRight, TbCheck as Check } from "react-icons/tb"
import AnalyticsLink from "@/components/analytics-link"
import SeoStructuredData from "@/components/seo-structured-data"
import SiteBreadcrumb from "@/components/site-breadcrumb"
import SiteHeader from "@/components/site-header"
import ServiceMotion from "@/components/service-motion"
import ServiceArtwork from "@/components/service-artwork"
import { ServiceApproach, ServiceContact, ServiceFooter } from "@/components/service-shared"
import { serviceIcons } from "@/components/service-icons"
import { regionalServiceGroups, servicePages } from "@/lib/seo-content"
import { breadcrumbEntity, canonicalUrl, pageEntity, pageMetadata, publicPages, type Breadcrumb } from "@/lib/site-seo"
import { serviceStories } from "@/lib/service-stories"
import { serviceImages } from "@/lib/service-images"

const page = publicPages.services
export const metadata = pageMetadata(page)

const crumbs: Breadcrumb[] = [{ name: "Inicio", path: "/" }, { name: "Servicios", path: page.path }]
const breadcrumb = breadcrumbEntity(page, crumbs)
const catalog = {
  "@type": "ItemList",
  "@id": `${canonicalUrl(page.path)}#catalogo`,
  numberOfItems: regionalServiceGroups.length,
  itemListElement: regionalServiceGroups.map(({ slug, title }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: title,
    item: canonicalUrl(`/servicios/${slug}`),
  })),
}
const schema = [
  { ...pageEntity(page, "CollectionPage"), mainEntity: { "@id": catalog["@id"] }, breadcrumb: { "@id": breadcrumb["@id"] } },
  catalog,
  breadcrumb,
]

const needs = [
  { title: "Quiero que mi negocio sea más fácil de encontrar", text: "Conecta el SEO, Google Maps, las redes y el contenido visual en una estrategia con prioridades claras.", slug: "presencia-digital", label: "Presencia digital" },
  { title: "Quiero renovar mi sitio o crear una herramienta", text: "Diseña un sitio, portal o aplicación que explique tus servicios y organice solicitudes.", slug: "paginas-web", label: "Páginas web" },
  { title: "Quiero responder mejor a mis clientes", text: "Un primer punto de atención para orientar consultas y darles un siguiente paso.", slug: "chatbots", label: "Chatbots" },
  { title: "Quiero recuperar tiempo para mi equipo", text: "Revisa qué tareas, aprobaciones y seguimientos podrían avanzar con menos esfuerzo manual.", slug: "automatizacion-de-procesos", label: "Automatización" },
  { title: "Quiero ver con claridad qué está pasando", text: "Reúne la información que necesitas para hablar de prioridades y tomar decisiones.", slug: "analisis-de-datos", label: "Análisis de datos" },
] as const

export default function ServiciosTecnologicosPueblaTlaxcalaPage() {
  return (
    <main className="service-page min-h-[100dvh] overflow-x-clip bg-[#f4fbff] text-[#062b52]">
      <SiteHeader />
      <ServiceMotion>
        <section className="service-hero morbia-diagonal">
          <div className="service-container">
            <SiteBreadcrumb crumbs={crumbs} />
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
              <div data-service-hero-copy>
                <h1 className="max-w-2xl text-[2.15rem] font-black leading-[1.12] tracking-[-.045em] sm:text-5xl xl:text-[3.5rem]">Servicios de tecnología y <span className="text-[#65eee1]">marketing digital</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[#d5e8ed]">Morbia diseña sitios web y chatbots, automatiza tareas y ayuda a negocios a mejorar su presencia en Google y redes. Tenemos base en Puebla y Tlaxcala y trabajamos con equipos de cualquier ubicación.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#soluciones" className="service-button">Encuentra tu solución <ArrowDown size={17} /></a><a href="#hablemos" className="service-button service-button-secondary">Hablemos hoy <ArrowRight size={17} /></a></div>
              </div>
              <div data-service-hero-image>
                <ServiceArtwork image={serviceImages["inteligencia-artificial"]} alt={serviceStories["inteligencia-artificial"].imageAlt} title="Tecnología con propósito" priority />
              </div>
            </div>
          </div>
        </section>

        <section className="service-section" id="soluciones">
          <div className="service-container">
            <div data-service-reveal className="max-w-3xl"><h2 className="service-heading">Siete formas de hacer más fácil tu día a día.</h2><p className="service-lead">Una presencia digital coherente, una web que explica mejor, una conversación que sí avanza y procesos que dependen menos de recordatorios. Explora dónde puede ayudar cada servicio.</p></div>
            <nav aria-label="Explorar servicios" className="mt-8 flex flex-wrap gap-2">
              {regionalServiceGroups.map((group) => <a key={group.slug} href={`#${group.slug}`} className="rounded-full border border-[#badce3] bg-[#edf8fa] px-4 py-2.5 text-sm font-semibold text-[#175879] transition hover:border-[#08718a] hover:bg-[#dff3f5]">{group.title}</a>)}
            </nav>
            <div className="mt-10 grid items-stretch gap-7 md:grid-cols-2">
              {regionalServiceGroups.map((group) => {
                const story = serviceStories[group.slug]
                const Icon = serviceIcons[group.slug]
                const service = servicePages.find((item) => item.slug === group.slug)!
                return (
                  <article key={group.slug} id={group.slug} data-service-reveal className="service-catalog-card flex flex-col">
                    <div className="service-catalog-artwork"><ServiceArtwork image={serviceImages[group.slug]} alt={story.imageAlt} title={service.title} variant="catalog" /></div>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <div className="flex items-center gap-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#e2f5f7] text-[#087b91]"><Icon size={25} strokeWidth={1.8} /></span><h3 className="text-2xl font-black leading-tight tracking-[-.035em] text-[#073b61]"><Link href={`/servicios/${group.slug}`}>{group.title}</Link></h3></div>
                      <p className="mt-5 text-lg font-semibold leading-7 text-[#145676]">{story.headline}</p>
                      <p className="mt-3 leading-7 text-[#496579]">{story.audience}</p>
                      <ul className="mb-7 mt-6 grid gap-3 sm:grid-cols-2">{group.capabilities.map((capability) => <li key={capability} className="flex items-start gap-2.5 text-sm leading-6 text-[#376076]"><Check size={17} className="mt-1 shrink-0 text-[#0b8c9c]" />{capability}</li>)}</ul>
                      <div className="mt-auto border-t border-[#d9ecef] pt-6"><AnalyticsLink href={`/servicios/${group.slug}`} contentId={`service:${group.slug}:regional`} aria-label={`Conoce este servicio: ${service.title}`} className="service-button">Conoce este servicio <ArrowRight size={17} /></AnalyticsLink></div>
                    </div>
                  </article>
                )
              })}
            </div>
            <p className="mt-5 text-xs leading-6 text-[#617e8d]">Piezas visuales de Morbia. Composiciones ilustrativas.</p>
          </div>
        </section>

        <section className="service-section morbia-diagonal relative isolate overflow-hidden text-white">
          <div className="absolute inset-0 -z-10 bg-[#04345d]/94" />
          <div className="service-container">
            <div data-service-reveal className="max-w-3xl"><h2 className="text-3xl font-black leading-[1.08] tracking-[-.04em] sm:text-5xl">No tienes que saber qué tecnología necesitas.</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-[#d4e9ed]">Empieza por lo que quieres cambiar. Estas situaciones pueden ayudarte a encontrar una primera opción; también podemos combinar servicios cuando tu operación lo necesita.</p></div>
            <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">{needs.map((need) => <div key={need.slug} data-service-reveal className="border-t border-[#80d8dc]/25 pt-6"><h3 className="max-w-lg text-xl font-bold leading-7 text-[#f1fbfc]">{need.title}</h3><p className="mt-3 max-w-lg leading-7 text-[#c0dce5]">{need.text}</p><AnalyticsLink href={`/servicios/${need.slug}`} contentId={`service:${need.slug}:need`} className="mt-5 inline-flex items-center gap-2 rounded text-sm font-bold text-[#70f0e5] hover:text-white">Explorar {need.label.toLowerCase()} <ArrowRight size={16} /></AnalyticsLink></div>)}</div>
          </div>
        </section>
        <ServiceApproach />
        <ServiceContact />
        <ServiceFooter />
      </ServiceMotion>
      <SeoStructuredData nodes={schema} />
    </main>
  )
}
