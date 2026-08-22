const site = require("../../data/site");
const servicesData = require("../../data/services");
const pricing = require("../../data/pricing");
const { renderPage } = require("../layout");
const { ctaBand, serviceCard, faqAccordion, relatedServices } = require("../components");
const { picture, bgImageUrl, breadcrumbsHtml, serviceSchema, faqSchema, esc, money } = require("../helpers");

function groupByNavGroup() {
  var groups = {};
  var order = [];
  servicesData.forEach(function (s) {
    if (!groups[s.navGroup]) { groups[s.navGroup] = []; order.push(s.navGroup); }
    groups[s.navGroup].push(s);
  });
  return order.map(function (name) { return { name: name, items: groups[name] }; });
}

function indexPage() {
  var groups = groupByNavGroup();
  var groupsHtml = groups.map(function (g) {
    return `
    <div style="margin-bottom:44px;">
      <h3 style="margin-bottom:18px;">${g.name}</h3>
      <div class="grid grid-3">${g.items.map(serviceCard).join("")}</div>
    </div>`;
  }).join("");

  var body = `
<section class="page-hero" style="background-image:url('${bgImageUrl("jobsite-jcb-takeuchi-clearing", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Services" }])}
    <h1>Excavation &amp; Outdoor Services</h1>
    <p class="lede">Every core service Kickin K Services offers across Blue Ridge and North Texas — from digging and clearing to grading, ponds, driveways and demolition.</p>
  </div>
</section>
<section class="bg-white">
  <div class="container">
    ${groupsHtml}
  </div>
</section>
<section class="bg-black">${ctaBand({ heading: "Not Sure Which Service You Need?", body: "Tell us what you're planning and we'll help you figure out the right scope of work.", loc: "services_index" })}</section>
`;

  return {
    url: "/services/",
    html: renderPage({
      title: "Excavation & Outdoor Services | Kickin K Services",
      description: "Excavation, land clearing, grading, pond construction, driveways, demolition and more — full list of services offered by Kickin K Services in Blue Ridge, TX.",
      canonical: site.domain + "/services/",
      bodyHtml: body
    })
  };
}

function servicePage(svc) {
  var pricingItem = pricing.categories.reduce(function (acc, g) {
    return acc || g.items.find(function (it) { return it.key === svc.pricingKey; });
  }, null);

  var bodySections = svc.body.map(function (b) {
    return `<h2>${b.heading || ""}</h2>` + b.paragraphs.map(function (p) { return `<p>${p}</p>`; }).join("");
  }).join("");

  var includesHtml = `<ul class="list-check">${svc.includes.map(function (i) { return `<li>${i}</li>`; }).join("")}</ul>`;
  var processHtml = `<ol class="step-list">${svc.process.map(function (p) { return `<li>${p}</li>`; }).join("")}</ol>`;

  var pricingBlurb = pricingItem ? `
  <div class="disclaimer-box">
    <strong>Typical range:</strong> ${money(pricingItem.low)}–${money(pricingItem.high)}${pricingItem.unit === "acre" ? " per acre" : pricingItem.unit === "linear-foot" ? " per linear foot" : " per project"}.
    ${pricing.disclaimer} <a href="/pricing-guide/">See the full Pricing Guide →</a>
  </div>` : "";

  var body = `
<section class="page-hero" style="background-image:url('${bgImageUrl(svc.image, 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: svc.name }])}
    <h1>${svc.h1}</h1>
    <p class="lede">${svc.intro}</p>
    <div class="hero-ctas">
      <a class="btn btn-red btn-lg" href="/contact/" data-cta="estimate" data-loc="service_hero">Get Free Estimate</a>
      <a class="btn btn-outline btn-lg" href="${site.phoneHref}" data-loc="service_hero">Call ${site.phone}</a>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="container">
    <div class="two-col" style="margin-bottom:20px;">
      <div>
        ${bodySections}
        ${pricingBlurb}
      </div>
      <div class="img-frame">${picture(svc.image, svc.imageAlt, { sizes: "(min-width:900px) 45vw, 100vw" })}</div>
    </div>
  </div>
</section>

<section class="bg-off">
  <div class="container">
    <div class="two-col">
      <div>
        <h3>What's Included</h3>
        ${includesHtml}
      </div>
      <div>
        <h3>How It Works</h3>
        ${processHtml}
      </div>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="container" style="max-width:820px;">
    <h2>Why Kickin K Services</h2>
    <p class="lede">${svc.whyUs}</p>
  </div>
</section>

<section class="bg-off">
  <div class="container" style="max-width:820px;">
    <h2>FAQs: ${svc.name}</h2>
    ${faqAccordion(svc.faqs)}
  </div>
</section>

<section class="bg-white">
  <div class="container">
    <h3 style="margin-bottom:18px;">Related Services</h3>
    ${relatedServices(svc.relatedSlugs)}
  </div>
</section>

<section class="bg-black">${ctaBand({ heading: "Ready to Talk About Your " + svc.name + " Project?", body: "Tell us about the property. We'll evaluate it and give you an honest, site-specific estimate.", loc: "service_bottom" })}</section>
`;

  return {
    url: "/services/" + svc.slug + "/",
    html: renderPage({
      title: svc.metaTitle,
      description: svc.metaDescription,
      canonical: site.domain + "/services/" + svc.slug + "/",
      ogImage: site.domain + "/assets/img/" + svc.image + "-1200.jpg",
      schemas: [serviceSchema(svc), faqSchema(svc.faqs)],
      bodyHtml: body
    })
  };
}

function build() {
  var pages = [indexPage()];
  servicesData.forEach(function (svc) { pages.push(servicePage(svc)); });
  return pages;
}

module.exports = build;
