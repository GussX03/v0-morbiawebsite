import Link from "next/link"
import { TbChevronRight } from "react-icons/tb"
import type { Breadcrumb } from "@/lib/site-seo"

export default function SiteBreadcrumb({ crumbs }: { crumbs: readonly Breadcrumb[] }) {
  return (
    <nav className="service-breadcrumb" aria-label="Ruta de navegación">
      <ol className="flex flex-wrap items-center gap-2">
        {crumbs.map(({ name, path }, index) => (
          <li key={path} className="inline-flex items-center gap-2">
            {index > 0 && <TbChevronRight size={13} aria-hidden="true" />}
            {index === crumbs.length - 1 ? <span aria-current="page">{name}</span> : <Link href={path}>{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
