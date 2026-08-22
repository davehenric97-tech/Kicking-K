#!/usr/bin/env node
/* ==========================================================================
   KICKIN K SERVICES — STATIC SITE BUILDER
   Reads /data/*.js (the editable content) + /lib/pages/*.js (templates)
   and writes plain, deployable HTML/CSS/JS into /dist. No server or build
   step is required to host the output — any static host works.
   ========================================================================== */
const fs = require("fs");
const path = require("path");
const site = require("./data/site");

const DIST = path.join(__dirname, "dist");

function clean() {
  if (fs.existsSync(DIST)) fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function writePage(page) {
  var urlPath = page.url;
  var outDir = path.join(DIST, urlPath === "/" ? "" : urlPath);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), page.html, "utf8");
}

function buildAll() {
  clean();
  copyDir(path.join(__dirname, "assets"), path.join(DIST, "assets"));

  var pageBuilders = [
    require("./lib/pages/home"),
    require("./lib/pages/services"),
    require("./lib/pages/pricingGuide"),
    require("./lib/pages/serviceAreas"),
    require("./lib/pages/projects"),
    require("./lib/pages/resources"),
    require("./lib/pages/contact"),
    require("./lib/pages/staticPages")
  ];

  var allPages = [];
  pageBuilders.forEach(function (fn) {
    var result = fn();
    var arr = Array.isArray(result) ? result : [result];
    arr.forEach(function (p) { allPages.push(p); });
  });

  allPages.forEach(writePage);

  // ---------- sitemap.xml ----------
  var urls = allPages.map(function (p) {
    return `  <url><loc>${site.domain}${p.url}</loc></url>`;
  }).join("\n");
  var sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemap, "utf8");

  // ---------- robots.txt ----------
  var robots = `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST, "robots.txt"), robots, "utf8");

  // ---------- 404 page ----------
  var notFoundHtml = require("./lib/pages/notFound")();
  fs.writeFileSync(path.join(DIST, "404.html"), notFoundHtml, "utf8");

  console.log("Built " + allPages.length + " pages to /dist");
  return allPages;
}

if (require.main === module) {
  buildAll();
}

module.exports = buildAll;
