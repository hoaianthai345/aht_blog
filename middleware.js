import { destinations } from "./portfolio-routes.js"

const site = "https://www.anhoaithai.io.vn"
const lookup = new Map(Object.entries(destinations).map(([path, target]) => [path.normalize("NFC").toLowerCase(), target]))

export default function middleware(request) {
  const incoming = new URL(request.url)
  let path = incoming.pathname
  try {
    path = decodeURIComponent(path)
  } catch {
    // A malformed bookmark still leads to the blog directory.
  }
  const key = path.normalize("NFC").toLowerCase().replace(/^\/+|\/+$/g, "")
    .replace(/\.(?:html?|md)$/, "").replace(/\/index$/, "")
  const match = lookup.get(key) || lookup.get(key.replaceAll(" ", "-"))
  const target = new URL(match || (key === "sitemap.xml" || key === "robots.txt" ? "/" + key : "/blog"), site)
  target.search = incoming.search
  return Response.redirect(target.href, 308)
}
