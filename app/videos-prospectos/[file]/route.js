export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const releaseUrl =
  "https://github.com/GussX03/v0-morbiawebsite/releases/download/morbia-prospectos-20261209"
const videoName = /^morbia-mor-[0-9]{4,8}-(escritorio|celular)\.mp4$/

async function serveVideo(request, context) {
  const { file } = await context.params
  if (!videoName.test(file)) return new Response(null, { status: 404 })

  const headers = new Headers()
  const range = request.headers.get("range")
  if (range && !/^bytes=(\d+-\d*|-\d+)$/.test(range)) {
    return new Response(null, { status: 416 })
  }
  if (range) headers.set("range", range)

  let upstream
  try {
    upstream = await fetch(`${releaseUrl}/${file}`, {
      method: request.method,
      headers,
      cache: "no-store",
      signal: request.signal,
    })
  } catch (error) {
    console.error("Could not retrieve prospect video", error)
    return new Response(null, { status: 502 })
  }

  if (!upstream.ok && upstream.status !== 416) {
    return new Response(null, { status: upstream.status === 404 ? 404 : 502 })
  }

  const responseHeaders = new Headers({
    "Content-Type": "video/mp4",
    "Content-Disposition": "inline",
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow",
  })
  for (const name of ["content-length", "content-range", "accept-ranges", "etag", "last-modified"]) {
    const value = upstream.headers.get(name)
    if (value) responseHeaders.set(name, value)
  }
  return new Response(request.method === "HEAD" ? null : upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  })
}

export const GET = serveVideo
export const HEAD = serveVideo
