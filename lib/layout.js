const site = require("../data/site");
const services = require("../data/services");
const areas = require("../data/areas");
const { picture } = require("./helpers");

function head({ title, description, canonical, ogImage, schemas }) {
  schemas = schemas || [];
  var schemaTags = schemas.map(function (s) {
    return '<script type="application/ld+json">' + JSON.stringify(s) + '</script>';
  }).join("\n");
  var img = ogImage || (site.domain + "/assets/img/og-share-flyer.jpg");
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0b0b0c">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css">
<link rel="icon" href="/assets/img/logo-kickin-k-200.png" type="image/png">
<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${img}">
<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${img}">
${schemaTags}
<!-- GA4 / GTM READY: replace GTM-XXXXXXX with the real container ID to activate. -->
<script>
  window.dataLayer = window.dataLayer || [];
</script>
`;
}

function headerHtml() {
  var navItems = site.nav.map(function (n) {
    return `<li><a href="${n.href}">${n.label}</a></li>`;
  }).join("");
  return `
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
    <a href="/" class="brand" aria-label="${site.name} home">
      <img src="/assets/img/logo-kickin-k-200.webp" alt="${site.name} logo" width="52" height="35">
      <span class="brand-text">Kickin <span>K</span> Services</span>
    </a>
    <nav class="main-nav" aria-label="Primary">
      <ul>${navItems}</ul>
    </nav>
    <div class="header-actions">
      <a class="header-phone" href="${site.phoneHref}" data-loc="header">${site.phone}</a>
      <a class="btn btn-red btn-sm" href="/contact/" data-cta="estimate" data-loc="header">Get Free Estimate</a>
    </div>
    <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
  </div>
</header>
<div class="mobile-nav">
  <ul>${navItems}<li><a href="/contact/">Contact</a></li></ul>
  <div class="mobile-cta">
    <a class="btn btn-red btn-block" href="/contact/" data-cta="estimate" data-loc="mobile_nav">Get Free Estimate</a>
    <a class="btn btn-outline btn-block" style="color:#fff;border-color:#4d4e51" href="${site.phoneHref}" data-loc="mobile_nav">Call ${site.phone}</a>
  </div>
</div>
`;
}

function footerHtml() {
  var svcLinks = site.footerServiceLinks.map(function (slug) {
    var svc = services.find(function (s) { return s.slug === slug; });
    if (!svc) return "";
    return `<li><a href="/services/${svc.slug}/">${svc.name}</a></li>`;
  }).join("");
  var areaLinks = areas.areas.slice(0, 6).map(function (a) {
    return `<li><a href="/service-areas/${a.slug}/">${a.city}, ${a.state}</a></li>`;
  }).join("");
  return `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col footer-brand">
        <img src="/assets/img/logo-kickin-k-200.webp" alt="${site.name} logo" width="120" height="80">
        <p>${site.category}. Family owned, fully insured, based in ${site.city}, ${site.state}.</p>
        <div class="footer-badge">✓ Fully Insured</div>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>${svcLinks}<li><a href="/services/">All Services</a></li></ul>
      </div>
      <div class="footer-col">
        <h4>Service Areas</h4>
        <ul>${areaLinks}<li><a href="/service-areas/">All Areas</a></li></ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="/about/">About</a></li>
          <li><a href="/projects/">Our Work</a></li>
          <li><a href="/pricing-guide/">Pricing Guide</a></li>
          <li><a href="/resources/">Resources</a></li>
          <li><a href="/contact/">Free Estimate</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-grid" style="margin-bottom:0;">
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="${site.phoneHref}" data-loc="footer">${site.phone}</a></li>
          <li><a href="mailto:${site.email}" data-loc="footer">${site.email}</a></li>
          <li>${site.city}, ${site.state}</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; ${new Date().getFullYear()} ${site.name}. All rights reserved.</span>
      <span><a href="/privacy-policy/">Privacy Policy</a> &nbsp;·&nbsp; <a href="/terms/">Terms</a></span>
    </div>
  </div>
</footer>
`;
}

function stickyMobileCta() {
  return `
<div class="sticky-mobile-cta">
  <a class="call" href="${site.phoneHref}" data-loc="sticky_mobile">📞 Call</a>
  <a class="estimate" href="/contact/" data-cta="estimate" data-loc="sticky_mobile">Get Estimate</a>
</div>`;
}

function chatWidget() {
  return `
<button class="chat-launcher" data-chat-launcher aria-label="Open Kickin K Project Assistant">💬 Project Assistant</button>
<div class="chat-window" data-chat-window role="dialog" aria-label="Kickin K Project Assistant chat">
  <div class="chat-header">
    <strong>Kickin K Project Assistant</strong>
    <button data-chat-close aria-label="Close chat">&times;</button>
  </div>
  <div class="chat-body" data-chat-body></div>
  <div class="chat-suggestions" data-chat-suggestions>
    <button type="button" class="chat-suggestion">How much to dig a 1/2-acre pond?</button>
    <button type="button" class="chat-suggestion">Land clearing cost per acre?</button>
    <button type="button" class="chat-suggestion">Do you build house pads?</button>
    <button type="button" class="chat-suggestion">Do you work outside Blue Ridge?</button>
  </div>
  <form class="chat-lead-form" data-chat-lead-form>
    <input type="text" name="name" placeholder="Name" required>
    <input type="tel" name="phone" placeholder="Phone" required>
    <input type="email" name="email" placeholder="Email">
    <input type="text" name="zip" placeholder="ZIP code">
    <input type="text" name="project_type" placeholder="Project type">
    <input type="text" name="project_size" placeholder="Approximate size">
    <input type="text" name="description" placeholder="Short project description">
    <button type="submit" class="btn btn-red btn-sm btn-block">Send to Kickin K</button>
  </form>
  <form class="chat-input-row" data-chat-form>
    <input type="text" data-chat-input placeholder="Ask about a project or price…" aria-label="Message">
    <button type="submit">Send</button>
  </form>
</div>`;
}

/**
 * Wraps body HTML in the full document, header, sticky CTA, chat widget and footer.
 * opts: { title, description, canonical, ogImage, schemas, bodyClass, extraScripts }
 */
function renderPage(opts) {
  var pricing = require("../data/pricing");
  var pricingJson = JSON.stringify({ categories: pricing.categories, estimatorProjects: pricing.estimatorProjects });
  return `<!doctype html>
<html lang="en-US">
<head>
${head(opts)}
</head>
<body class="${opts.bodyClass || ""}">
${headerHtml()}
<main id="main">
${opts.bodyHtml}
</main>
${footerHtml()}
${stickyMobileCta()}
${chatWidget()}
<script>window.KK_PRICING = ${pricingJson};</script>
<script src="/assets/js/main.js" defer></script>
<script src="/assets/js/form.js" defer></script>
<script src="/assets/js/estimator.js" defer></script>
<script src="/assets/js/chatbot.js" defer></script>
${opts.extraScripts || ""}
</body>
</html>`;
}

module.exports = { renderPage, headerHtml, footerHtml, head };
