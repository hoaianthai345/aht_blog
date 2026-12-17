// Keep Quartz sources intact. Only the redirect service is published on Vercel.
import { mkdirSync, writeFileSync } from "node:fs"

mkdirSync("public", { recursive: true })
writeFileSync("public/index.html", '<!doctype html><html lang="vi"><title>Blog của Thái</title><a href="https://www.anhoaithai.io.vn/blog">Blog của Thái</a></html>')
