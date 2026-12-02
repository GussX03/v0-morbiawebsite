import type { Metadata } from "next"
import { businessContact, servicePages, servicesPath, siteUrl, type ServicePage } from "@/lib/seo-content"

type IndexablePage = {
  path: `/${string}`
  imageKey: string
  title: string
  description: string
}

export const publicPages = {
  home: {
    path: "/",
    imageKey: "inicio",
    title: "Páginas web, chatbots y presencia digital",
    description: "Morbia diseña páginas web, chatbots con IA y automatizaciones. También gestiona SEO y presencia digital. Con base en Puebla y Tlaxcala, trabajamos a distancia.",
  },
  services: {
    path: servicesPath,
    imageKey: "servicios",
    title: "Servicios de tecnología y marketing digital",
    description: "Explora los servicios de Morbia: presencia digital, páginas web, chatbots, automatización, RPA, inteligencia artificial y análisis de datos.",
  },
  about: {
    path: "/nosotros",
    imageKey: "nosotros",
    title: "Conoce a Morbia",
    description: "Somos una empresa de tecnología y marketing digital con base en Puebla y Tlaxcala, México. Conoce cómo trabajamos y explora los productos que desarrollamos.",
  },
  contact: {
    path: "/contacto",
    imageKey: "contacto",
    title: "Contacto y cotizaciones",
    description: "Contacta a Morbia por WhatsApp, teléfono o correo para revisar un proyecto web, de marketing digital o de automatización. Atendemos a distancia.",
  },
  privacy: {
    path: "/aviso-de-privacidad",
    imageKey: "aviso-de-privacidad",
    title: "Aviso de privacidad de FinZen",
    description: "Consulta cómo trata tus datos FinZen, la app de finanzas personales de Morbia, y cómo ejercer tus derechos, cambiar permisos o eliminar tu cuenta.",
  },
} as const satisfies Record<string, IndexablePage>

export function serviceSeo(service: ServicePage): IndexablePage {
  return {
    path: `/servicios/${service.slug}`,
    imageKey: service.slug,
    title: service.title,
    description: service.description,
  }
}

export const indexedPages = [...Object.values(publicPages), ...servicePages.map(serviceSeo)]
export const socialImageSize = { width: 1200, height: 630 }
export const socialImageType = "image/jpeg"

export function canonicalUrl(path: IndexablePage["path"]) {
  return new URL(path, siteUrl).href
}

function socialImage(page: IndexablePage) {
  return {
    url: `${siteUrl}/social/${page.imageKey}`,
    ...socialImageSize,
    type: socialImageType,
    alt: `Morbia · ${page.title}`,
  }
}

export function pageMetadata(page: IndexablePage): Metadata {
  const title = page.path === "/" ? `Morbia | ${page.title}` : `${page.title} | Morbia`
  const image = socialImage(page)

  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: canonicalUrl(page.path) },
    openGraph: {
      type: "website",
      locale: "es_MX",
      siteName: "Morbia",
      url: canonicalUrl(page.path),
      title,
      description: page.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [{ url: image.url, alt: image.alt }],
    },
  }
}

export const organizationId = `${siteUrl}/#organization`
const websiteId = `${siteUrl}/#website`

export const serviceArea = [
  { "@type": "Country", name: "México" },
  { "@type": "City", name: "Puebla", containedInPlace: { "@type": "State", name: "Puebla" } },
  { "@type": "State", name: "Tlaxcala" },
]

export const siteEntities = [
  {
    "@type": "Organization",
    "@id": organizationId,
    name: "Morbia",
    url: canonicalUrl("/"),
    logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.png`, width: 256, height: 256 },
    image: socialImage(publicPages.home).url,
    description: publicPages.about.description,
    email: businessContact.email,
    telephone: businessContact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Puebla",
      addressRegion: "Puebla",
      addressCountry: "MX",
    },
    areaServed: serviceArea,
    sameAs: [
      "https://www.facebook.com/p/Morbia-61577588638869/",
      "https://www.instagram.com/morbia_mx/",
      "https://www.tiktok.com/@morbiamx",
      "https://www.linkedin.com/company/morbia/",
      businessContact.maps,
    ],
  },
  {
    "@type": "WebSite",
    "@id": websiteId,
    url: canonicalUrl("/"),
    name: "Morbia",
    inLanguage: "es-MX",
    publisher: { "@id": organizationId },
  },
]

export function pageEntity(page: IndexablePage, type = "WebPage") {
  const url = canonicalUrl(page.path)
  const image = socialImage(page)

  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "es-MX",
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    primaryImageOfPage: { "@type": "ImageObject", url: image.url, width: image.width, height: image.height },
  }
}

export type Breadcrumb = { name: string; path: `/${string}` }

export function breadcrumbEntity(page: IndexablePage, crumbs: readonly Breadcrumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl(page.path)}#breadcrumb`,
    itemListElement: crumbs.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: canonicalUrl(path),
    })),
  }
}
