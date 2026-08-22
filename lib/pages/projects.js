const site = require("../../data/site");
const projectsData = require("../../data/projects");
const { renderPage } = require("../layout");
const { ctaBand, projectCard } = require("../components");
const { bgImageUrl, breadcrumbsHtml } = require("../helpers");

function build() {
  var cards = projectsData.map(projectCard).join("");
  var body = `
<section class="page-hero" style="background-image:url('${bgImageUrl("ram-truck-trailer-mini-excavator", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Our Work" }])}
    <h1>Our Work</h1>
    <p class="lede">Real Kickin K Services equipment and jobsites from around North Texas. More projects are added as they're documented.</p>
  </div>
</section>
<section class="bg-white">
  <div class="container">
    <div class="grid grid-4">${cards}</div>
  </div>
</section>
<section class="bg-off">
  <div class="container" style="max-width:700px;text-align:center;">
    <h3>More Projects Coming Soon</h3>
    <p class="lede" style="margin:0 auto;">We add new projects here as jobs wrap up and get documented — check back, or ask to see similar work to what you're planning when you request an estimate.</p>
  </div>
</section>
<section class="bg-black">${ctaBand({ heading: "Want Results Like These on Your Property?", body: "Request a free estimate and let's talk about your project.", loc: "projects_bottom" })}</section>
`;

  return [{
    url: "/projects/",
    html: renderPage({
      title: "Our Work | Kickin K Services Project Gallery",
      description: "See real excavation, grading, land clearing and hauling work from Kickin K Services — equipment and jobsites from around Blue Ridge and North Texas.",
      canonical: site.domain + "/projects/",
      bodyHtml: body
    })
  }];
}

module.exports = build;
