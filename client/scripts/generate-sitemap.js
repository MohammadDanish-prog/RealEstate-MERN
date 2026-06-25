// Post-build static sitemap generator (fallback/snapshot).
// The authoritative, always-fresh sitemap is served live by the backend at /sitemap.xml,
// generated directly from the database so newly published properties appear immediately
// without a rebuild. This script just writes a static snapshot into dist/ at build time.
import fs from "fs";
import path from "path";

const SITE_URL = process.env.VITE_SITE_URL || "https://perfectbuildwell.com";

const staticRoutes = ["/", "/properties", "/about", "/services", "/projects", "/contact"];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes.map((r) => `  <url><loc>${SITE_URL}${r}</loc></url>`).join("\n")}
</urlset>`;

const outPath = path.resolve("dist", "sitemap-static.xml");
try {
  fs.writeFileSync(outPath, xml);
  console.log(`Static sitemap snapshot written to ${outPath}`);
} catch (err) {
  console.log("Skipping static sitemap snapshot (dist/ not found yet).");
}
