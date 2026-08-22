const site = require("../../data/site");
const areasData = require("../../data/areas");
const servicesData = require("../../data/services");
const { renderPage } = require("../layout");
const { ctaBand, serviceCard } = require("../components");
const { bgImageUrl, breadcrumbsHtml } = require("../helpers");

var HIGHLIGHT_SLUGS = ["excavation", "land-clearing", "pond-excavation", "grading", "driveways", "demolition"];

function indexPage() {
  var cards = areasData.areas.map(function (a) {
    return `
    <div class="service-card">
      <div class="service-card-body" style="padding-top:22px;">
        <h3><a href="/service-areas/${a.slug}/">${a.city}, ${a.state}</a></h3>
        <p>${a.blurb}</p>
        <a class="card-link" href="/service-areas/${a.slug}/">View Area →</a>
      </div>
    </div>`;
  }).join("");

  var body = `
<section class="page-hero" style="background-image:url('${bgImageUrl("dozer-land-clearing", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Service Areas" }])}
    <h1>Service Areas</h1>
    <p class="lede">Kickin K Services is based in Blue Ridge, Texas and works throughout Collin County and the surrounding North Texas region.</p>
  </div>
</section>
<section class="bg-white">
  <div class="container">
    <div class="grid grid-3">${cards}</div>
  </div>
</section>
<section class="bg-black">${ctaBand({ heading: "Don't See Your Town Listed?", body: "Reach out — we may still be able to help depending on the project and location.", loc: "areas_index" })}</section>
`;

  return {
    url: "/service-areas/",
    html: renderPage({
      title: "Service Areas | Excavation Contractor Near Blue Ridge, TX",
      description: "Kickin K Services serves Blue Ridge, TX and surrounding Collin County / North Texas communities with excavation, land clearing, grading and pond services.",
      canonical: site.domain + "/service-areas/",
      bodyHtml: body
    })
  };
}

function areaPage(area) {
  var highlighted = HIGHLIGHT_SLUGS.map(function (slug) { return servicesData.find(function (s) { return s.slug === slug; }); }).filter(Boolean);
  var serviceLinks = highlighted.map(function (s) {
    return `<a class="mini-service-link" href="/services/${s.slug}/"><strong>${s.name} in ${area.city}</strong><span>View service details</span></a>`;
  }).join("");

  var otherAreas = areasData.areas.filter(function (a) { return a.slug !== area.slug; }).slice(0, 6);
  var otherAreasHtml = otherAreas.map(function (a) { return `<a class="area-pill" href="/service-areas/${a.slug}/">${a.city}, ${a.state}</a>`; }).join("");

  var body = `
<section class="page-hero" style="background-image:url('${bgImageUrl("jobsite-jcb-takeuchi-clearing", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Service Areas", href: "/service-areas/" }, { label: area.city + ", " + area.state }])}
    <h1>Excavation &amp; Land Services in ${area.city}, ${area.state}</h1>
    <p class="lede">${area.blurb}</p>
    <div class="hero-ctas">
      <a class="btn btn-red btn-lg" href="/contact/" data-cta="estimate" data-loc="area_hero">Get Free Estimate</a>
      <a class="btn btn-outline btn-lg" href="${site.phoneHref}" data-loc="area_hero">Call ${site.phone}</a>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="container" style="max-width:820px;">
    <h2>Working in ${area.city}</h2>
    <p class="lede">${area.localNotes}</p>
    <p>Kickin K Services is based in Blue Ridge, Texas, and ${area.city} is part of our regular service area. We bring the same equipment — a JCB 150X LC excavator and Takeuchi TL8 compact track loader — and the same estimate process to every job, wherever in North Texas it's located.</p>
  </div>
</section>

<section class="bg-off">
  <div class="container">
    <h3 style="margin-bottom:18px;">Popular Services in ${area.city}</h3>
    <div class="related-grid">${serviceLinks}</div>
  </div>
</section>

<section class="bg-white">
  <div class="container">
    <h3 style="margin-bottom:18px;">Other Areas We Serve</h3>
    <div class="area-pill-grid">${otherAreasHtml}<a class="area-pill" href="/service-areas/">View All Areas →</a></div>
  </div>
</section>

<section class="bg-black">${ctaBand({ heading: `Get an Estimate for Your ${area.city} Property`, body: "Tell us about the project — we'll evaluate the site and give you an honest number.", loc: "area_bottom" })}</section>
`;

  return {
    url: "/service-areas/" + area.slug + "/",
    html: renderPage({
      title: `Excavation Contractor in ${area.city}, ${area.state} | Kickin K Services`,
      description: `Excavation, land clearing, grading and pond services in ${area.city}, ${area.state}. ${area.blurb}`,
      canonical: site.domain + "/service-areas/" + area.slug + "/",
      bodyHtml: body
    })
  };
}

function build() {
  var pages = [indexPage()];
  areasData.areas.forEach(function (a) { pages.push(areaPage(a)); });
  return pages;
}

module.exports = build;
