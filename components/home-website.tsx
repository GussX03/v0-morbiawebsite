"use client"

import { useRef } from "react"
import Image from "next/image"
import {
  TbArrowRight as ArrowRight, TbChevronLeft as ChevronLeft, TbChevronRight as ChevronRight,
  TbDownload as Download, TbFileText as FileText, TbWorld as Globe2, TbMail as Mail,
  TbMapPin as MapPin, TbPhone as Phone, TbZoomScan as ScanSearch, TbSparkles as Sparkles,
} from "react-icons/tb"
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaWhatsapp } from "react-icons/fa6"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import FloatingChat from "@/components/floating-chat"
import { PrivacyPreferencesButton } from "@/components/analytics-consent"
import MorbiaReviewsExplorer from "@/components/morbia-reviews-explorer"
import AnalyticsLink from "@/components/analytics-link"
import SiteHeader from "@/components/site-header"
import HomeHorizontalStory from "@/components/home-horizontal-story"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const navItems = [
  ["Inicio", "inicio"], ["Nosotros", "nosotros"], ["Servicios", "servicios"],
  ["NexaCV", "nexacv"], ["Clientes", "clientes"],
] as const

const services = [
  { title: "Aplicaciones web", href: "/servicios/paginas-web", detail: "Diseñamos páginas y aplicaciones para que tus clientes entiendan tus servicios y completen el siguiente paso: pedir información, cotizar o iniciar una solicitud.", result: "Cada visita sabe cómo continuar." },
  { title: "Presencia digital", href: "/servicios/presencia-digital", detail: "Ordenamos tu sitio, Perfil de Empresa en Google y redes; planeamos contenido y campañas y medimos las visitas y contactos que generan.", result: "Información coherente en cada canal." },
  { title: "Chatbots", href: "/servicios/chatbots", detail: "Configuramos asistentes que responden preguntas frecuentes, orientan a cada persona y dejan su solicitud lista para el equipo; por ejemplo, dudas sobre horarios, servicios o citas.", result: "Respuestas claras, incluso fuera de horario." },
  { title: "Automatizaciones", href: "/servicios/automatizacion-de-procesos", detail: "Conectamos pasos repetidos —como recibir un formulario, guardar sus datos y avisar a la persona responsable— para reducir capturas y seguimientos manuales.", result: "Menos pasos repetidos para tu equipo." },
  { title: "RPA", href: "/servicios/rpa", detail: "Automatizamos capturas y movimientos entre sistemas cuando se repiten los mismos pasos; los datos inesperados se separan para que una persona los revise.", result: "Rutinas ordenadas con excepciones visibles." },
  { title: "Inteligencia artificial", href: "/servicios/inteligencia-artificial", detail: "Integramos IA para buscar en documentos aprobados, clasificar mensajes o preparar borradores, con revisión humana antes de compartir o decidir.", result: "IA aplicada a una tarea concreta." },
  { title: "Análisis de datos", href: "/servicios/analisis-de-datos", detail: "Reunimos datos de ventas, solicitudes u operación en reportes con métricas acordadas, para detectar pendientes y comparar periodos sin armarlos a mano.", result: "La información lista para revisar." },
] as const

type HomeService = (typeof services)[number]

function HomeServiceRow({ service }: { service: HomeService }) {
  return (
    <article className="service-hover-row group">
      <h4 className="text-xl font-bold text-white sm:text-2xl">
        <AnalyticsLink href={service.href} contentId={`service:${service.title.toLowerCase()}:title`} className="rounded hover:text-[#77f6eb]">{service.title}</AnalyticsLink>
      </h4>
      <div className="service-hover-detail service-hover-row-detail"><div><p className="leading-relaxed text-[#eaf6f7]">{service.detail}</p></div></div>
    </article>
  )
}

function HomeServiceFeature({ service }: { service: HomeService }) {
  return (
    <article className="service-hover-feature group grid overflow-hidden rounded-xl border border-white/15 bg-[#042b4d] text-white md:grid-cols-[.8fr_1.2fr]">
      <div className="relative aspect-[4/5] bg-[#042b4d]">
        <Image src="/images/services/presencia-digital.webp" alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 48vw, 38vw" className="object-cover" />
      </div>
      <div className="relative flex flex-col justify-end p-6 sm:p-8 md:min-h-[33rem]">
        <div className="mt-auto">
          <h4 className="text-2xl font-bold text-white sm:text-3xl">
            <AnalyticsLink href={service.href} contentId={`service:${service.title.toLowerCase()}:title`} className="rounded hover:text-[#77f6eb]">{service.title}</AnalyticsLink>
          </h4>
          <div className="service-hover-detail service-hover-feature-detail">
            <div>
              <p className="leading-relaxed text-[#eaf6f7]">{service.detail}</p>
              <p className="mt-3 text-sm font-bold text-[#d9faf6]">{service.result}</p>
              <AnalyticsLink href={service.href} contentId={`service:${service.title.toLowerCase()}:home`} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#64f8ec]">Conoce este servicio <ArrowRight size={15} aria-hidden="true" /></AnalyticsLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

const principles = [
  { number: "01", title: "Enfoque en personas", text: "Quitamos pasos innecesarios al equipo sin complicar la experiencia de sus clientes." },
  { number: "02", title: "Soluciones a medida", text: "Antes de proponer una herramienta, revisamos tus tareas, sistemas y quién los usa." },
  { number: "03", title: "Resultados reales", text: "Acordamos qué debe mejorar —por ejemplo, tiempos, solicitudes atendidas o capturas— antes de construir." },
  { number: "04", title: "Alianzas a largo plazo", text: "Después del lanzamiento, priorizamos ajustes y soporte con acuerdos claros." },
] as const

const clientLogos = [
  { src: "/images/sosadelbosque.png", alt: "Sosa del Bosque", href: "https://grupo.sosadelbosque.mx/", logoClass: "scale-100 translate-y-1", surfaceClass: "bg-[#f7fcfd]" },
  { src: "/images/grupo_morales_consultores.png", alt: "Grupo Morales Consultores", href: "https://grupo-morales-consultores.vercel.app/", logoClass: "scale-100", surfaceClass: "bg-[#f7fcfd]" },
  { src: "/images/sorteosramos369.png", alt: "Sorteos Ramos Tlaxcala", href: "https://www.sorteosramostlaxcala.vercel.app/", logoClass: "scale-100", surfaceClass: "bg-[#f7fcfd]" },
  { src: "/images/amanda.png", alt: "Amanda", href: "https://v0-amanda-oficial.vercel.app/", logoClass: "scale-100", surfaceClass: "bg-[#f7fcfd]" },
  { src: "/images/finzen.png", alt: "FinZen", href: "https://finzen.morbia.com.mx/", logoClass: "scale-100", surfaceClass: "border-[#1d8591] bg-[linear-gradient(135deg,#06395d,#0b7780)]" },
  { src: "/images/innova.png", alt: "Innova Gestión y Soluciones", href: "https://comercial-innova-one.vercel.app/", logoClass: "scale-100", surfaceClass: "border-[#1d8591] bg-[linear-gradient(135deg,#06395d,#0b7780)]" },
]

const clientCarouselLogos = [...clientLogos, ...clientLogos]

const socials = [
  ["Facebook", "https://www.facebook.com/p/Morbia-61577588638869/", FaFacebookF],
  ["Instagram", "https://www.instagram.com/morbia_mx/", FaInstagram],
  ["TikTok", "https://www.tiktok.com/@morbiamx", FaTiktok],
  ["WhatsApp", "https://wa.me/522215268440", FaWhatsapp],
  ["LinkedIn", "https://www.linkedin.com/company/morbia/", FaLinkedinIn],
] as const

export default function MorbiaWebsite() {
  const pageRef = useRef<HTMLElement>(null)
  const clientCarouselRef = useRef<HTMLDivElement>(null)
  const clientAutoTweenRef = useRef<gsap.core.Tween | null>(null)
  const clientArrowTweenRef = useRef<gsap.core.Tween | null>(null)
  const getClientLoopDistance = (carousel: HTMLElement) => {
    const track = carousel.querySelector<HTMLElement>(".client-carousel-track")
    const first = track?.children.item(0)
    const firstClone = track?.children.item(clientLogos.length)
    if (!(first instanceof HTMLElement) || !(firstClone instanceof HTMLElement)) return 0
    return firstClone.offsetLeft - first.offsetLeft
  }

  const startClientAutoplay = (offset = 0) => {
    const carousel = clientCarouselRef.current
    if (!carousel) return
    const loopDistance = getClientLoopDistance(carousel)
    if (!loopDistance) return

    const normalizedOffset = ((offset % loopDistance) + loopDistance) % loopDistance
    carousel.scrollLeft = normalizedOffset
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    clientAutoTweenRef.current?.kill()
    const progress = { value: 0 }
    clientAutoTweenRef.current = gsap.to(progress, {
      value: 1,
      duration: 38,
      ease: "none",
      repeat: -1,
      onUpdate: () => {
        carousel.scrollLeft = (normalizedOffset + progress.value * loopDistance) % loopDistance
      },
      onRepeat: () => {
        progress.value = 0
        carousel.scrollLeft = normalizedOffset
      },
    })
    carousel.classList.add("client-carousel-autoplay")
  }

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const select = gsap.utils.selector(pageRef)
    const hero = pageRef.current?.querySelector<HTMLElement>("[data-hero]")
    const aboutSection = pageRef.current?.querySelector<HTMLElement>("#nosotros")

    gsap.from(select("[data-gsap-header]"), { autoAlpha: 0, y: -22, duration: 0.72, ease: "power3.out" })
    gsap.from(select("[data-hero-copy] > *"), { autoAlpha: 0, y: 28, duration: 0.76, stagger: 0.1, delay: 0.1, ease: "power3.out" })
    gsap.from(select("[data-hero-visual]"), {
      autoAlpha: 0,
      x: window.matchMedia("(min-width: 1024px)").matches ? 34 : 0,
      y: window.matchMedia("(min-width: 1024px)").matches ? 0 : 20,
      scale: 0.94,
      duration: 0.9,
      delay: 0.18,
      ease: "power3.out",
    })
    gsap.to(select("[data-orbit-ring-a]"), { rotation: 360, duration: 22, repeat: -1, ease: "none" })
    gsap.to(select("[data-orbit-ring-b]"), { rotation: -360, duration: 30, repeat: -1, ease: "none" })
    gsap.to(select("[data-orbit-node]"), { scale: 1.16, duration: 1.45, yoyo: true, repeat: -1, stagger: 0.24, ease: "sine.inOut" })
    gsap.to(select("[data-globe-world]"), { rotation: 7, scale: 1.04, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" })
    gsap.to(select("[data-globe-shell]"), { y: -7, scale: 1.025, duration: 2.8, yoyo: true, repeat: -1, ease: "sine.inOut" })

    startClientAutoplay(0)

    if (aboutSection) {
      gsap.from(select("[data-about-principle]"), {
        x: 36,
        duration: 0.72,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: aboutSection, start: "top 68%", once: true },
      })
      gsap.from(select("[data-about-path]"), {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.05,
        ease: "power2.out",
        scrollTrigger: { trigger: aboutSection, start: "top 68%", once: true },
      })
    }

    const media = gsap.matchMedia()
    media.add("(min-width: 1024px)", () => {
      if (hero) gsap.to(select("[data-hero-orbit]"), { x: 82, y: -44, scale: 1.12, rotation: 46, ease: "none", scrollTrigger: { trigger: hero, start: "top 94%", end: "bottom 16%", scrub: 0.7 } })
    })

    return () => {
      media.revert()
      clientAutoTweenRef.current?.kill()
      clientArrowTweenRef.current?.kill()
      clientAutoTweenRef.current = null
      clientArrowTweenRef.current = null
    }
  }, { scope: pageRef })

  const goTo = (id: string) => {
    window.gtag?.("event", "select_content", {
      content_type: "section_navigation",
      content_id: `section:${id}`,
    })
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const scrollClients = (direction: -1 | 1) => {
    const carousel = clientCarouselRef.current
    if (!carousel) return
    const loopDistance = getClientLoopDistance(carousel)
    const firstLogo = carousel.querySelector<HTMLElement>("[data-client-logo]")
    if (!loopDistance || !firstLogo) return

    clientAutoTweenRef.current?.kill()
    clientArrowTweenRef.current?.kill()
    carousel.classList.remove("client-carousel-autoplay")
    const styles = window.getComputedStyle(carousel.querySelector<HTMLElement>(".client-carousel-track")!)
    const gap = Number.parseFloat(styles.columnGap) || 0
    const step = firstLogo.offsetWidth + gap
    let current = carousel.scrollLeft
    if (direction < 0 && current < step) {
      current += loopDistance
      carousel.scrollLeft = current
    }
    const target = current + direction * step

    const continueAutoplay = () => startClientAutoplay(target)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      carousel.scrollLeft = target
      continueAutoplay()
      return
    }

    clientArrowTweenRef.current = gsap.to(carousel, {
      scrollLeft: target,
      duration: 0.62,
      ease: "power2.inOut",
      onComplete: () => {
        clientArrowTweenRef.current = null
        continueAutoplay()
      },
    })
  }

  return (
    <main ref={pageRef} className="home-page overflow-x-clip bg-[#f4fbff] text-[#062b52]">
      <SiteHeader home />

      <section id="inicio" data-hero className="morbia-diagonal relative isolate min-h-[760px] scroll-mt-20 overflow-hidden pt-28 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,29,61,.92),rgba(3,49,78,.64),rgba(3,76,104,.42))]" />
        <div className="relative mx-auto grid min-h-[632px] max-w-7xl items-center gap-12 px-5 pb-16 pt-10 lg:grid-cols-[1.02fr_.98fr] lg:px-8">
          <div data-hero-copy className="max-w-2xl">
            <h1 className="max-w-xl text-5xl font-black leading-[.96] tracking-[-.055em] sm:text-6xl lg:text-7xl">Inteligencia orbitando <span className="text-[#27e3d5]">tus procesos.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#eaf6f7]">En Morbia diseñamos páginas web, chatbots y automatizaciones para empresas. También trabajamos el SEO y la presencia en Google y redes. Nuestra base está en Puebla y Tlaxcala y trabajamos con equipos de cualquier ubicación.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => goTo("servicios")} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#138ba3] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0d708d]/25 transition hover:-translate-y-0.5 hover:bg-[#075b82]">Explorar soluciones <ArrowRight size={17} /></button>
              <button onClick={() => goTo("nexacv")} className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d7eeee] bg-white/10 px-6 py-4 text-sm font-bold text-[#e8fffb] transition hover:-translate-y-0.5 hover:bg-[#0a668b] hover:text-white">Conoce NexaCV <ChevronRight size={17} /></button>
            </div>
          </div>
          <div data-hero-visual data-hero-orbit aria-hidden="true" className="relative mx-auto -mt-2 flex min-h-[350px] w-full max-w-[25rem] self-center justify-self-center items-center justify-center sm:mt-0 sm:min-h-[470px] sm:max-w-xl">
            <div data-orbit-ring-a className="absolute h-[17rem] w-[17rem] rounded-full border border-[#51f4e8]/35 sm:h-[25rem] sm:w-[25rem]"><span data-orbit-node className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#69fff0] shadow-[0_0_28px_#69fff0]" /></div>
            <div data-orbit-ring-b className="absolute h-[12rem] w-[24rem] rotate-[-32deg] rounded-[50%] border border-[#7efbf2]/40 sm:h-[16rem] sm:w-[32rem]"><span data-orbit-node className="absolute left-8 top-4 h-3 w-3 rounded-full bg-[#40e4db] shadow-[0_0_22px_#40e4db]" /></div>
            <div data-globe-shell className="relative grid h-44 w-44 place-items-center sm:h-60 sm:w-60">
              <Globe2 data-globe-world className="h-full w-full text-[#65f7eb] drop-shadow-[0_0_24px_rgba(101,247,235,.42)]" strokeWidth={0.95} />
            </div>
            <span className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#063d66]/90 px-4 py-2 text-xs font-bold tracking-[.16em] text-[#79fff1] sm:bottom-4">MORBIA EN ÓRBITA</span>
          </div>
        </div>
      </section>

      <HomeHorizontalStory />

      <section id="nosotros" className="relative isolate scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
        <div aria-hidden="true" className="absolute right-[-9rem] top-14 hidden h-72 w-72 rounded-full border border-[#7ae8e0]/35 lg:block" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.78fr_1.22fr] lg:items-start lg:px-8">
          <div className="lg:sticky lg:top-28">
            <h2 className="max-w-md text-4xl font-black leading-[.98] tracking-[-.045em] sm:text-5xl">Todo en órbita, <span className="text-[#00aeb7]">nada al azar.</span></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#496579]">Empezamos por entender qué se atasca: una solicitud que nadie retoma, información repartida o datos que se capturan dos veces. Después definimos si conviene una página, una integración, automatización o asistencia con IA.</p>
            <blockquote className="mt-9 max-w-sm text-xl font-semibold leading-snug text-[#0a4771]">La tecnología es más poderosa cuando impulsa personas.</blockquote>
            <AnalyticsLink href="/nosotros" contentId="about:home" className="mt-7 inline-flex items-center gap-2 font-bold text-[#08718a] underline-offset-4 hover:underline">Conoce a Morbia <ArrowRight size={17} aria-hidden="true" /></AnalyticsLink>
          </div>
          <div className="relative">
            <div data-about-path aria-hidden="true" className="absolute bottom-10 left-[1.75rem] top-10 w-px bg-[linear-gradient(#20cbc5,rgba(32,203,197,.12))] sm:left-[2.25rem]" />
            <div className="relative">
              {principles.map(({ number, title, text }) => (
                <article data-about-principle key={title} className="group grid grid-cols-[3.5rem_1fr] gap-x-5 border-b border-[#cae6ea] py-8 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[4.5rem_1fr] sm:gap-x-7">
                  <div className="pt-1">
                    <span className="text-2xl font-black leading-none tracking-tight text-[#079aaa]">{number}</span>
                  </div>
                  <div className="pb-1 pt-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-black tracking-[-.03em] text-[#083c67] transition duration-300 group-hover:text-[#008f9f] sm:text-3xl">{title}</h3>
                      <span aria-hidden="true" className="mt-3 h-px w-8 shrink-0 bg-[#19c6bf] transition duration-500 group-hover:w-14" />
                    </div>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-[#527082] sm:text-lg">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="morbia-diagonal relative scroll-mt-20 overflow-hidden py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-[#06345c]/92" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-black leading-[.98] tracking-[-.045em] sm:text-5xl">Soluciones tecnológicas para un mundo en evolución.</h2>
            <p className="mt-5 text-lg leading-relaxed text-[#eaf6f7]">Desde una página que explica tus servicios y recibe solicitudes hasta flujos que actualizan registros o asistentes que contestan preguntas frecuentes: elegimos el alcance según la tarea que quieres mejorar.</p>
            <AnalyticsLink href="/servicios-tecnologicos-puebla-tlaxcala" contentId="regional-services:home" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#73f7eb] transition hover:text-white">Explora todas nuestras soluciones <ArrowRight size={16} /></AnalyticsLink>
          </div>
          <div className="mt-12">
            <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
              <div>
                <div className="mb-5 max-w-xl">
                  <h3 className="text-2xl font-black tracking-[-.035em] text-white sm:text-3xl">Conecta con tus clientes.</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#eaf6f7] sm:text-base">Haz que te encuentren, entiendan lo que ofreces y sepan cómo contactarte.</p>
                </div>
                <HomeServiceFeature service={services[1]} />
              </div>
              <div className="lg:pt-16">
                <HomeServiceRow service={services[0]} />
                <HomeServiceRow service={services[2]} />
                <p className="mt-8 max-w-md text-xl font-semibold leading-snug text-[#d9faf6] sm:text-2xl">Una buena primera impresión también puede responder preguntas y recibir solicitudes.</p>
              </div>
            </div>
            <div className="mt-20 grid gap-8 border-t border-white/20 pt-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
              <div className="max-w-lg">
                <h3 className="text-2xl font-black tracking-[-.035em] text-white sm:text-3xl">Haz que tu operación avance.</h3>
                <p className="mt-5 text-3xl font-semibold leading-tight tracking-[-.035em] text-[#76eee4] sm:text-4xl">Menos pasos repetidos. Más espacio para decidir.</p>
                <p className="mt-5 leading-relaxed text-[#eaf6f7]">Automatiza una captura, conecta tareas entre sistemas o reúne tus datos para saber qué atender primero.</p>
              </div>
              <div className="grid gap-x-10 sm:grid-cols-2">
                {services.slice(3).map((service) => <HomeServiceRow key={service.title} service={service} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="nexacv" className="scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[.92fr_1.08fr] lg:px-8">
          <div className="relative order-2 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#063a69,#007f9e_55%,#09c8bd)] p-4 shadow-2xl shadow-[#057893]/20 lg:order-1">
            <div className="absolute inset-0 rounded-2xl opacity-60 [background-image:linear-gradient(135deg,transparent_0%,transparent_47%,rgba(255,255,255,.16)_48%,transparent_50%)]" />
            <div className="relative grid min-h-[25rem] place-items-center rounded-xl border border-white/15 bg-[radial-gradient(circle_at_50%_34%,#0c91ac_0%,#06416b_49%,#032e55_100%)] p-6 sm:min-h-[31rem] sm:p-10">
              <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(135deg,transparent_0%,transparent_47%,rgba(91,244,230,.22)_48%,transparent_50%)]" />
              <Image src="/images/nexacv-logo.png" alt="NexaCV by Morbia" width={1254} height={1254} className="relative h-auto w-full max-w-md drop-shadow-[0_18px_28px_rgba(0,0,0,.35)]" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-3xl font-black leading-tight tracking-[-.035em]">Tu siguiente oportunidad empieza con un CV mejor.</h3>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#496579]">NexaCV te ayuda a redactar tu currículum, adaptar tu experiencia a una vacante y revisar su lectura ante filtros ATS antes de descargarlo en PDF.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">{[[FileText, "Crea tu CV profesional"], [Sparkles, "Optimiza con IA"], [ScanSearch, "Puntuación ATS en tiempo real"], [Download, "Exporta y comparte"]].map(([Icon, label]) => { const FeatureIcon = Icon as typeof FileText; return <div key={label as string} className="flex items-center gap-3 rounded-lg bg-[#effbfc] p-4 font-semibold text-[#0b5578]"><FeatureIcon className="text-[#00bcb9]" size={22} />{label as string}</div> })}</div>
            <a href="https://nexacv.morbia.com.mx" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#138ba3] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0d708d]/25 transition hover:-translate-y-0.5 hover:bg-[#075b82]">Conoce NexaCV <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <section className="bg-[#f1fbfd] py-12 lg:py-14"><div className="mx-auto max-w-7xl px-5 lg:px-8"><MorbiaReviewsExplorer /></div></section>

      <section id="clientes" className="scroll-mt-20 overflow-hidden bg-[#eaf8fa] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div><h2 className="text-4xl font-black tracking-[-.045em] sm:text-5xl">Empresas que confían en nosotros.</h2></div>
            <div className="flex items-center justify-between gap-4 lg:justify-end">
              <p className="max-w-sm text-[#527082]">Hemos desarrollado sitios y productos digitales para empresas de distintos sectores.</p>
              <div className="flex shrink-0 gap-2" role="group" aria-label="Controles de clientes">
                <button type="button" onClick={() => scrollClients(-1)} aria-label="Ver clientes anteriores" className="grid h-11 w-11 place-items-center rounded-full border border-[#a9d6dd] bg-white/80 text-[#07517d] transition hover:border-[#138ba3] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e92]"><ChevronLeft size={20} aria-hidden="true" /></button>
                <button type="button" onClick={() => scrollClients(1)} aria-label="Ver más clientes" className="grid h-11 w-11 place-items-center rounded-full border border-[#a9d6dd] bg-white/80 text-[#07517d] transition hover:border-[#138ba3] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e92]"><ChevronRight size={20} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
          <div ref={clientCarouselRef} className="client-carousel mt-8 rounded-xl border border-[#b9e2e7] bg-[linear-gradient(135deg,#073b61,#087c87)] shadow-[0_20px_50px_rgba(0,92,115,0.18)]" role="region" aria-label="Clientes de Morbia. Usa las flechas para recorrer los logotipos.">
            <div className="client-carousel-track">{clientCarouselLogos.map((client, index) => { const isClone = index >= clientLogos.length; return <a data-client-logo key={`${client.alt}-${index}`} href={client.href} target="_blank" rel="noopener noreferrer" aria-hidden={isClone || undefined} tabIndex={isClone ? -1 : undefined} className={"group flex h-32 w-[15rem] shrink-0 items-center justify-center overflow-hidden rounded-lg border p-4 shadow-[0_12px_28px_rgba(0,29,56,0.2)] transition hover:-translate-y-1 hover:border-[#61e1dc] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#83f4e9] sm:w-[17rem] " + client.surfaceClass}><Image src={client.src} alt={isClone ? "" : client.alt} width={240} height={120} className={"h-24 w-full max-w-full object-contain transition duration-300 group-hover:scale-105 " + client.logoClass} /></a> })}</div>
          </div>
        </div>
      </section>

      <section id="contacto" className="morbia-diagonal relative scroll-mt-20 overflow-hidden py-20 text-white lg:py-24">
        <div className="absolute inset-0 bg-[#04345d]/94" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-10 px-5 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-black leading-[.98] tracking-[-.045em] sm:text-5xl">¿Qué te gustaría hacer más fácil en tu negocio?</h2>
            <p className="mt-5 text-lg text-[#eaf6f7]">Cuéntanos qué tarea, consulta o recorrido de cliente quieres mejorar. Revisamos contigo qué conviene cambiar y qué no hace falta construir.</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#f1fbfc]">
              <a href="mailto:contacto@morbia.com.mx" className="flex items-center gap-2 hover:text-[#62f7eb]"><Mail size={18} />contacto@morbia.com.mx</a>
              <a href="tel:+522215268440" className="flex items-center gap-2 hover:text-[#62f7eb]"><Phone size={18} />(+52) 221 526 8440</a>
              <span className="flex items-center gap-2"><MapPin size={18} />Ubicación: Puebla y Tlaxcala</span>
            </div>
            <AnalyticsLink href="/contacto" contentId="contact:home" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#9af4ec] underline-offset-4 hover:underline">Más formas de contacto <ArrowRight size={16} aria-hidden="true" /></AnalyticsLink>
          </div>
          <a href="https://wa.me/522215268440" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#138ba3] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#0d708d]/25 transition hover:-translate-y-0.5 hover:bg-[#075b82]">Hablemos hoy <ArrowRight size={17} /></a>
        </div>
      </section>

      <footer className="bg-[#042b4d] py-12 text-white"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1fr_auto] lg:px-8"><div><Image src="/images/main-logo.png" alt="Morbia" width={170} height={55} className="h-10 w-auto brightness-0 invert" /><p className="mt-5 text-sm font-semibold tracking-[.12em] text-[#5eece3]">INTELIGENCIA ORBITANDO TUS PROCESOS</p><p className="mt-4 text-sm text-[#d5e8ed]">© 2026 Morbia. Todos los derechos reservados.</p></div><div className="md:text-right"><p className="text-sm font-bold text-[#eaf6f7]">Síguenos</p><div className="mt-4 flex gap-3 md:justify-end">{socials.map(([label, href, Icon]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#27e3d5] hover:bg-[#19e0d0] hover:text-[#05335c]"><Icon size={17} /></a>)}</div><div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#d5e8ed] md:justify-end">{navItems.slice(1).map(([label, id]) => <a key={id} href={`#${id}`} onClick={(event) => { event.preventDefault(); goTo(id) }} className="hover:text-white">{label}</a>)}<a href="/aviso-de-privacidad" className="hover:text-white">Privacidad</a><PrivacyPreferencesButton className="hover:text-white" /></div></div></div></footer>
      <FloatingChat />
    </main>
  )
}
