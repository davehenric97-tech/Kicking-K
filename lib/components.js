const site = require("../data/site");
const { picture, esc } = require("./helpers");

function ctaBand(opts) {
  opts = opts || {};
  var heading = opts.heading || "Ready to Get an Estimate?";
  var body = opts.body || "Tell us about the property and what you're planning. We'll take it from there.";
  var loc = opts.loc || "cta_band";
  return `
<div class="container">
  <div class="cta-band">
    <h2>${heading}</h2>
    <p>${body}</p>
    <div class="cta-band-actions">
      <a class="btn btn-red btn-lg" href="/contact/" data-cta="estimate" data-loc="${loc}">Get Free Estimate</a>
      <a class="btn btn-outline btn-lg" href="${site.phoneHref}" data-loc="${loc}">Call ${site.phone}</a>
    </div>
  </div>
</div>`;
}

function trustGrid() {
  var icons = {
    "10 Years Experience": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
    "Family Owned": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 21V9l8-6 8 6v12"/><path d="M9 21v-6h6v6"/></svg>',
    "Fully Insured": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/></svg>',
    "Quality Work": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>',
    "Reliable & Dependable": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>',
    "Honest Pricing": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>'
  };
  var items = site.trustPoints.map(function (t) {
    return `<div class="trust-item"><div class="ico">${icons[t.title] || ""}</div><h4>${t.title}</h4><p>${t.desc}</p></div>`;
  }).join("");
  return `<div class="trust-grid">${items}</div>`;
}

function serviceCard(svc) {
  return `
<div class="service-card">
  <div class="service-card-icon">🚜</div>
  <div class="service-card-body">
    <h3><a href="/services/${svc.slug}/">${svc.name}</a></h3>
    <p>${svc.intro.length > 130 ? svc.intro.slice(0, 130).trim() + "…" : svc.intro}</p>
    <a class="card-link" href="/services/${svc.slug}/">View Service →</a>
  </div>
</div>`;
}

function faqAccordion(faqs, opts) {
  opts = opts || {};
  var items = faqs.map(function (f, i) {
    return `
<div class="faq-item${i === 0 && opts.openFirst ? " open" : ""}">
  <button class="faq-q">${esc(f.q)}<span class="plus">+</span></button>
  <div class="faq-a"><p>${f.a}</p></div>
</div>`;
  }).join("");
  return `<div class="faq-list">${items}</div>`;
}

function projectCard(p) {
  return `
<div class="project-card">
  ${picture(p.image, p.imageAlt, { sizes: "(min-width: 900px) 33vw, 100vw" })}
  <div class="project-card-body">
    <span class="tag">${p.type}</span>
    <h3>${p.title}</h3>
    <p class="meta">${p.location} · ${p.equipment}</p>
    <p>${p.description}</p>
  </div>
</div>`;
}

function articleCard(a) {
  return `
<div class="article-card">
  <span class="tag">${a.category}</span>
  <h3><a href="/resources/${a.slug}/">${a.title}</a></h3>
  <p>${a.metaDescription}</p>
  <a class="card-link" style="font-family:var(--font-display);font-weight:600;text-transform:uppercase;font-size:.8rem;letter-spacing:.04em;" href="/resources/${a.slug}/">Read More →</a>
</div>`;
}

function relatedServices(slugArr) {
  var services = require("../data/services");
  var items = (slugArr || []).map(function (slug) {
    var s = services.find(function (x) { return x.slug === slug; });
    if (!s) return "";
    return `<a class="mini-service-link" href="/services/${s.slug}/"><strong>${s.name}</strong><span>View service details</span></a>`;
  }).join("");
  return `<div class="related-grid">${items}</div>`;
}

module.exports = { ctaBand, trustGrid, serviceCard, faqAccordion, projectCard, articleCard, relatedServices };
