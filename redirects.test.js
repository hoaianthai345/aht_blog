import assert from "node:assert/strict"
import test from "node:test"
import middleware from "./middleware.js"
import { destinations } from "./portfolio-routes.js"

const base = "https://aht-blog.vercel.app/"
const site = "https://www.anhoaithai.io.vn"
function verify(url, target) {
  const redirect = middleware(new Request(base + url))
  assert.equal(redirect.status, 308)
  assert.equal(redirect.headers.get("location"), site + target, url)
}
test("Every archived path lands on its assigned destination", () => {
  for (const [key,target] of Object.entries(destinations)) {
    verify(key.split("/").map(encodeURIComponent).join("/"), target)
    if (target.startsWith("/blog/") && !key.startsWith("Attachments/")) {
      verify(key.normalize("NFD") + ".html?ref=old",target + "?ref=old")
      verify(key + "/",target)
    }
  }
})
test("Root, folders and missing pages", () => {
  verify("", "/blog")
  verify("index.html?ref=old", "/blog?ref=old")
  verify("01_AIO/index.html?from=notes", "/blog?from=notes#aio")
  verify("missing?url=https://example.org", "/blog?url=https://example.org")
  verify("sitemap.xml", "/sitemap.xml")
})
