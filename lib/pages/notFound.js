const site = require("../../data/site");
const { renderPage } = require("../layout");
const { bgImageUrl } = require("../helpers");

module.exports = function () {
  var body = `
<section class="page-hero" style="min-height:60vh;display:flex;align-items:center;background-image:url('${bgImageUrl("dozer-land-clearing", 1920)}')">
  <div class="container text-center">
    <span class="eyebrow">404</span>
    <h1>Page Not Found</h1>
    <p class="lede" style="margin:0 auto 24px;">The page you're looking for doesn't exist — but we can still help with your project.</p>
    <div class="hero-ctas" style="justify-content:center;">
      <a class="btn btn-red btn-lg" href="/" data-loc="404">Back to Home</a>
      <a class="btn btn-outline btn-lg" href="/contact/" data-cta="estimate" data-loc="404">Get Free Estimate</a>
    </div>
  </div>
</section>`;
  return renderPage({
    title: "Page Not Found | Kickin K Services",
    description: "The page you requested could not be found.",
    canonical: site.domain + "/404.html",
    bodyHtml: body
  });
};
