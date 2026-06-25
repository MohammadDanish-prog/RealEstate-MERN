import asyncHandler from "express-async-handler";
import Property from "../models/Property.js";

const STATIC_ROUTES = [
  { path: "/", priority: "1.0", changefreq: "daily" },
  { path: "/properties", priority: "0.9", changefreq: "daily" },
  { path: "/about", priority: "0.6", changefreq: "monthly" },
  { path: "/services", priority: "0.6", changefreq: "monthly" },
  { path: "/projects", priority: "0.7", changefreq: "weekly" },
  { path: "/contact", priority: "0.6", changefreq: "monthly" },
];

// GET /sitemap.xml
export const getSitemap = asyncHandler(async (req, res) => {
  const siteUrl = process.env.SITE_URL || "https://perfectbuildwell.com";

  const properties = await Property.find({ status: "Published", "seo.noindex": { $ne: true } })
    .select("slug updatedAt")
    .lean();

  let urls = STATIC_ROUTES.map(
    (r) => `
  <url>
    <loc>${siteUrl}${r.path}</loc>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  ).join("");

  urls += properties
    .map(
      (p) => `
  <url>
    <loc>${siteUrl}/properties/${p.slug}</loc>
    <lastmod>${new Date(p.updatedAt).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;

  res.header("Content-Type", "application/xml");
  res.send(xml);
});

// GET /robots.txt
export const getRobots = asyncHandler(async (req, res) => {
  const siteUrl = process.env.SITE_URL || "https://perfectbuildwell.com";
  const robots = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api

Sitemap: ${siteUrl}/sitemap.xml`;

  res.header("Content-Type", "text/plain");
  res.send(robots);
});
