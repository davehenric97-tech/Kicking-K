const site = require("../../data/site");
const articlesData = require("../../data/articles");
const servicesData = require("../../data/services");
const { renderPage } = require("../layout");
const { ctaBand, articleCard } = require("../components");
const { bgImageUrl, breadcrumbsHtml, articleSchema } = require("../helpers");

function fmtDate(d) {
  var date = new Date(d + "T00:00:00");
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function indexPage() {
  var categories = [];
  articlesData.forEach(function (a) { if (categories.indexOf(a.category) === -1) categories.push(a.category); });

  var sectionsHtml = categories.map(function (cat) {
    var items = articlesData.filter(function (a) { return a.category === cat; });
    return `
    <div style="margin-bottom:40px;">
      <h3 style="margin-bottom:16px;">${cat}</h3>
      <div class="grid grid-3">${items.map(articleCard).join("")}</div>
    </div>`;
  }).join("");

  var body = `
<section class="page-hero" style="background-image:url('${bgImageUrl("jcb-150x-excavator-side", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Resources" }])}
    <h1>Excavation &amp; Landowner Resources</h1>
    <p class="lede">Practical, locally relevant guides on ponds, land clearing, driveways, site work and hiring an excavation contractor in North Texas.</p>
  </div>
</section>
<section class="bg-white">
  <div class="container">
    ${sectionsHtml}
  </div>
</section>
<section class="bg-black">${ctaBand({ heading: "Have a Project in Mind?", body: "Skip the research and get a real answer for your property.", loc: "resources_index" })}</section>
`;

  return {
    url: "/resources/",
    html: renderPage({
      title: "Excavation & Landowner Resources | Kickin K Services",
      description: "Guides on pond cost, land clearing, driveways, grading and site preparation for North Texas property owners, from Kickin K Services.",
      canonical: site.domain + "/resources/",
      bodyHtml: body
    })
  };
}

function articlePage(article) {
  var related = servicesData.find(function (s) { return s.slug === article.relatedServiceSlug; });
  var bodyHtml = article.body.map(function (b) {
    var h = b.heading ? `<h2>${b.heading}</h2>` : "";
    return h + b.paragraphs.map(function (p) { return `<p>${p}</p>`; }).join("");
  }).join("");

  var relatedCta = related ? `
  <div class="disclaimer-box" style="border-color:var(--red);">
    <strong>Related service:</strong> <a href="/services/${related.slug}/">${related.name}</a> — see how Kickin K Services approaches this work.
  </div>` : "";

  var moreArticles = articlesData.filter(function (a) { return a.category === article.category && a.slug !== article.slug; }).slice(0, 3);
  var moreHtml = moreArticles.length ? `
  <div style="margin-top:44px;">
    <h3 style="margin-bottom:16px;">More on ${article.category}</h3>
    <div class="grid grid-3">${moreArticles.map(articleCard).join("")}</div>
  </div>` : "";

  var body = `
<section class="page-hero" style="min-height:auto;padding:56px 0 34px;background-image:url('${bgImageUrl("jobsite-jcb-takeuchi-clearing", 1920)}')">
  <div class="container" style="max-width:820px;">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Resources", href: "/resources/" }, { label: article.title }])}
    <span class="eyebrow">${article.category}</span>
    <h1>${article.title}</h1>
  </div>
</section>
<section class="bg-white">
  <div class="container" style="max-width:820px;">
    <p class="byline">Published ${fmtDate(article.date)} · Kickin K Services</p>
    <article class="article-body">
      ${bodyHtml}
      ${relatedCta}
    </article>
    ${moreHtml}
  </div>
</section>
<section class="bg-black">${ctaBand({ heading: "Get a Free Project Estimate", body: "Talk to Kickin K Services about your specific property and project.", loc: "article_bottom" })}</section>
`;

  return {
    url: "/resources/" + article.slug + "/",
    html: renderPage({
      title: article.title + " | Kickin K Services",
      description: article.metaDescription,
      canonical: site.domain + "/resources/" + article.slug + "/",
      schemas: [articleSchema(article, site.domain + "/resources/" + article.slug + "/")],
      bodyHtml: body
    })
  };
}

function build() {
  var pages = [indexPage()];
  articlesData.forEach(function (a) { pages.push(articlePage(a)); });
  return pages;
}

module.exports = build;
