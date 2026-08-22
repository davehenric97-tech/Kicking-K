const site = require("../../data/site");
const services = require("../../data/services");
const areas = require("../../data/areas");
const faqs = require("../../data/faqs");
const projects = require("../../data/projects");
const { renderPage } = require("../layout");
const { ctaBand, trustGrid, serviceCard, faqAccordion, projectCard } = require("../components");
const { picture, bgImageUrl, localBusinessSchema, faqSchema } = require("../helpers");

var FEATURED_SLUGS = ["excavation", "land-clearing", "pond-excavation", "grading", "dirt-work", "building-pads", "driveways", "demolition", "haul-off"];

function build() {
  var featured = FEATURED_SLUGS.map(function (slug) { return services.find(function (s) { return s.slug === slug; }); }).filter(Boolean);
  var serviceCards = featured.map(serviceCard).join("");

  var body = `
<section class="hero" style="background-image:url('${bgImageUrl("jobsite-jcb-takeuchi-clearing", 1920)}')">
  <div class="container hero-content">
    <span class="eyebrow">Blue Ridge, TX &middot; Excavation &amp; Outdoor Services</span>
    <h1>${site.hero.headline}</h1>
    <p class="lede">${site.hero.sub}</p>
    <div class="hero-ctas">
      <a class="btn btn-red btn-lg" href="/contact/" data-cta="estimate" data-loc="home_hero">Get a Free Estimate</a>
      <a class="btn btn-outline btn-lg" href="${site.phoneHref}" data-loc="home_hero">Call ${site.phone}</a>
    </div>
    <p class="hero-trust"><strong>${site.yearsExperience} Years Experience</strong> &nbsp;•&nbsp; <strong>Family Owned</strong> &nbsp;•&nbsp; <strong>Fully Insured</strong></p>
  </div>
</section>

<section class="bg-black">
  <div class="container">
    <div class="text-center" style="margin-bottom:36px;">
      <span class="eyebrow">Why Property Owners Call Kickin K</span>
      <h2>Results You Can Stand On</h2>
    </div>
    ${trustGrid()}
  </div>
</section>

<section class="bg-white">
  <div class="container">
    <div class="two-col">
      <div>
        <span class="eyebrow">Who We Are</span>
        <h2>We Own the Equipment. We Do the Work. We're Local.</h2>
        <p class="lede">Kickin K Services is a family owned excavation and outdoor construction company based in Blue Ridge, Texas. We run our own JCB excavator, Takeuchi track loader, and truck and trailer — so when you hire us, you're not waiting on a rental yard or a subcontractor.</p>
        <p>From clearing raw land to digging ponds, building pads, grading properties and constructing driveways, we bring ${site.yearsExperience} years of experience and straight answers on scope and cost to every job across Blue Ridge and North Texas.</p>
        <a class="btn btn-dark-outline" href="/about/">More About Us</a>
      </div>
      <div class="img-frame">${picture("ram-truck-trailer-mini-excavator", "Kickin K Services RAM work truck hauling a mini excavator to a job site in North Texas", { sizes: "(min-width:900px) 50vw, 100vw" })}</div>
    </div>
  </div>
</section>

<section class="bg-off">
  <div class="container">
    <div class="text-center" style="margin-bottom:36px;max-width:700px;margin-left:auto;margin-right:auto;">
      <span class="eyebrow">What We Do</span>
      <h2>Excavation &amp; Land Services for North Texas Properties</h2>
      <p class="lede" style="margin:0 auto;">Need land cleared? We'll bring the equipment. Building on raw land starts with getting the dirt right. Explore our core services below.</p>
    </div>
    <div class="grid grid-3">${serviceCards}</div>
    <div class="text-center" style="margin-top:30px;">
      <a class="btn btn-dark-outline" href="/services/">View All Services</a>
    </div>
  </div>
</section>

<section class="bg-black">
  ${ctaBand({ heading: "Get a Preliminary Price Range in Minutes", body: "Use our instant price estimator to get a broad idea of cost, then request a site-specific estimate.", loc: "home_mid" })}
</section>

<section class="bg-white">
  <div class="container">
    <div class="two-col reverse">
      <div class="img-frame">${picture("jcb-150x-excavator-side", "Kickin K Services JCB 150X LC excavator on a North Texas job site", { sizes: "(min-width:900px) 50vw, 100vw" })}</div>
      <div>
        <span class="eyebrow">Ponds</span>
        <h2>From a Quarter Acre to Major Acreage Ponds</h2>
        <p class="lede">Tell us about the property. We'll evaluate the soil, drainage and access, and tell you what it takes to build a pond that actually holds up.</p>
        <a class="btn btn-dark-outline" href="/services/pond-excavation/">Pond Excavation Services</a>
      </div>
    </div>
  </div>
</section>

<section class="bg-off">
  <div class="container">
    <div class="text-center" style="margin-bottom:36px;">
      <span class="eyebrow">Our Work</span>
      <h2>Real Equipment. Real Jobsites.</h2>
    </div>
    <div class="grid grid-4">${projects.slice(0, 4).map(projectCard).join("")}</div>
    <div class="text-center" style="margin-top:26px;">
      <a class="btn btn-dark-outline" href="/projects/">See More Projects</a>
    </div>
  </div>
</section>

<section class="bg-black">
  ${ctaBand({ heading: "Tell Us About the Property. We'll Take It From There.", body: "Short form, real answers — request your free estimate today.", loc: "home_pre_areas" })}
</section>

<section class="bg-white">
  <div class="container">
    <div class="text-center" style="margin-bottom:26px;">
      <span class="eyebrow">Service Area</span>
      <h2>Serving Blue Ridge &amp; North Texas</h2>
      <p class="lede" style="margin:0 auto;">Based in Blue Ridge, TX, working throughout Collin County and the surrounding region.</p>
    </div>
    <div class="area-pill-grid text-center" style="justify-content:center;">
      ${areas.areas.map(function (a) { return `<a class="area-pill" href="/service-areas/${a.slug}/">${a.city}, ${a.state}</a>`; }).join("")}
    </div>
  </div>
</section>

<section class="bg-off">
  <div class="container" style="max-width:820px;">
    <div class="text-center" style="margin-bottom:26px;">
      <span class="eyebrow">Frequently Asked</span>
      <h2>Common Questions</h2>
    </div>
    ${faqAccordion(faqs, { openFirst: true })}
  </div>
</section>
`;

  return {
    url: "/",
    html: renderPage({
      title: "Excavation & Land Services in Blue Ridge, TX | Kickin K Services",
      description: "Kickin K Services is a family owned excavation, land clearing, grading and pond construction company serving Blue Ridge and North Texas. Free estimates.",
      canonical: site.domain + "/",
      schemas: [localBusinessSchema(), faqSchema(faqs)],
      bodyHtml: body
    })
  };
}

module.exports = build;
