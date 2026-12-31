import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import sharp from "sharp"
import { indexedPages, socialImageSize, socialImageType } from "@/lib/site-seo"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return indexedPages.map(({ imageKey }) => ({ slug: imageKey }))
}

async function publicImage(filename: string, mime: string) {
  const bytes = await readFile(join(process.cwd(), "public", "images", filename))
  return `data:${mime};base64,${bytes.toString("base64")}`
}

async function serviceArtwork(slug: string) {
  const bytes = await sharp(join(process.cwd(), "public", "images", "services", `${slug}.webp`))
    .resize(680, 850)
    .jpeg({ quality: 86 })
    .toBuffer()
  return `data:image/jpeg;base64,${bytes.toString("base64")}`
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = indexedPages.find(({ imageKey }) => imageKey === slug)
  if (!page) return new Response(null, { status: 404 })

  const [background, logo, artwork] = await Promise.all([
    publicImage("morbia-diagonal-bg.jpg", "image/jpeg"),
    publicImage("main-logo.png", "image/png"),
    page.path.startsWith("/servicios/") ? serviceArtwork(slug) : null,
  ])

  const image = new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", backgroundColor: "#052a4d", position: "relative", alignItems: "center", color: "#fff", padding: 70 }}>
      <img src={background} alt="" width={1200} height={1200} style={{ position: "absolute", top: -295, left: 0 }} />
      <div style={{ display: "flex", position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(3,29,61,0.97), rgba(3,52,80,0.72))" }} />
      <div style={{ display: "flex", flexDirection: "column", position: "relative", flex: 1, paddingRight: artwork ? 54 : 0 }}>
        <div style={{ display: "flex", alignSelf: "flex-start", backgroundColor: "#f4fcfe", borderRadius: 10, padding: "7px 15px" }}>
          <img src={logo} alt="" width={179} height={65} />
        </div>
        <div style={{ width: 64, height: 4, backgroundColor: "#43e6d8", marginTop: 32 }} />
        <div style={{ display: "flex", fontSize: artwork ? 56 : 68, fontWeight: 700, lineHeight: 1.12, marginTop: 22, maxWidth: artwork ? 690 : 940 }}>
          {page.title}
        </div>
        <div style={{ display: "flex", color: "#bce9ed", marginTop: 30, fontSize: 26 }}>morbia.com.mx</div>
      </div>
      {artwork ? (
        <img src={artwork} alt="" width={340} height={425} style={{ borderRadius: 16, border: "2px solid #77c8cf", objectFit: "cover" }} />
      ) : null}
    </div>,
    socialImageSize,
  )
  const jpeg = await sharp(Buffer.from(await image.arrayBuffer())).jpeg({ quality: 86, mozjpeg: true }).toBuffer()
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": socialImageType } })
}
