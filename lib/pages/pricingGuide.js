const site = require("../../data/site");
const pricing = require("../../data/pricing");
const { renderPage } = require("../layout");
const { ctaBand } = require("../components");
const { bgImageUrl, breadcrumbsHtml, money } = require("../helpers");

function build() {
  var tables = pricing.categories.map(function (cat) {
    var rows = cat.items.map(function (it) {
      var unitLabel = it.unit === "acre" ? "/ acre" : it.unit === "linear-foot" ? "/ linear ft" : "/ project";
      return `<tr><td>${it.label}</td><td class="range">${money(it.low)}–${money(it.high)} <span style="font-weight:400;color:#8b8c8f;font-size:.82rem;">${unitLabel}</span></td><td class="pricing-note">${it.note}</td></tr>`;
    }).join("");
    return `
    <h3>${cat.group}</h3>
    <div style="overflow-x:auto;">
      <table class="pricing-table">
        <thead><tr><th>Service</th><th>Typical Range</th><th>Notes</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
  }).join("");

  var body = `
<section class="page-hero" style="background-image:url('${bgImageUrl("jcb-150x-excavator-side", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Pricing Guide" }])}
    <h1>North Texas Excavation &amp; Land Services Pricing Guide</h1>
    <p class="lede">Broad starting ranges to help you plan and budget. These are not quotes — get a site-specific estimate for real numbers.</p>
  </div>
</section>

<section class="bg-white">
  <div class="container" style="max-width:900px;">
    <div class="disclaimer-box">${pricing.disclaimer}</div>
    ${tables}
    <p style="margin-top:26px;"><a class="btn btn-red" href="/contact/" data-cta="estimate" data-loc="pricing_guide_top">Get My Actual Estimate</a></p>
  </div>
</section>

<section class="bg-off">
  <div class="container" style="max-width:900px;">
    <h2>Try the Instant Estimator</h2>
    <p class="lede">Pick a project type and rough size for a broad preliminary range.</p>
    <div class="estimator" data-estimator>
      <div class="form-step-label">Step 1 — Project Type</div>
      <div class="choice-grid" data-estimator-types></div>
      <div data-estimator-size-section style="display:none;margin-top:22px;">
        <div class="form-step-label">Step 2 — Approximate Size</div>
        <div class="choice-grid" data-estimator-sizes></div>
      </div>
      <div class="estimator-result" data-estimator-result>
        <div class="range" data-estimator-range></div>
        <p class="disclaimer">${pricing.disclaimer}</p>
        <a class="btn btn-red" href="/contact/" data-estimator-cta data-cta="estimate" data-loc="pricing_estimator">Get My Actual Estimate</a>
      </div>
    </div>
  </div>
</section>

<section class="bg-black">${ctaBand({ heading: "Want a Number You Can Actually Plan Around?", body: "Request a free, site-specific estimate and we'll walk the property with you.", loc: "pricing_bottom" })}</section>
`;

  return {
    url: "/pricing-guide/",
    html: renderPage({
      title: "Pricing Guide | Excavation & Land Services Cost | Kickin K Services",
      description: "Broad, editable pricing ranges for excavation, land clearing, ponds, grading, driveways, demolition and haul-off in North Texas. Not a binding quote — request a free estimate.",
      canonical: site.domain + "/pricing-guide/",
      bodyHtml: body
    })
  };
}

module.exports = build;
