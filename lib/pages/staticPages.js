const site = require("../../data/site");
const { renderPage } = require("../layout");
const { ctaBand, trustGrid } = require("../components");
const { picture, bgImageUrl, breadcrumbsHtml } = require("../helpers");

function aboutPage() {
  var body = `
<section class="page-hero" style="background-image:url('${bgImageUrl("ram-truck-trailer-mini-excavator", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "About" }])}
    <h1>About Kickin K Services</h1>
    <p class="lede">Family owned, fully insured, and based in Blue Ridge, Texas.</p>
  </div>
</section>

<section class="bg-white">
  <div class="container">
    <div class="two-col">
      <div>
        <span class="eyebrow">Our Story</span>
        <h2>${site.yearsExperience} Years in the Dirt, ${site.familyOwnedYears} Years as a Family Business</h2>
        <p class="lede">Kickin K Services is an excavation, dirt work, land clearing, grading, demolition and outdoor construction company based in Blue Ridge, Texas. We've been doing this work for ${site.yearsExperience} years, and family owned and operated for the last ${site.familyOwnedYears}.</p>
        <p>We run our own equipment — a JCB 150X LC excavator, a Takeuchi TL8 compact track loader, and a heavy-duty truck and gooseneck trailer for hauling. That means when you hire Kickin K Services, you're getting a crew that shows up with what it takes to get the job done, not one waiting on a rental yard.</p>
        <p>We work across Blue Ridge and the surrounding North Texas region on everything from small residential dirt work to multi-acre land clearing and pond projects.</p>
      </div>
      <div class="img-frame">${picture("jobsite-jcb-takeuchi-clearing", "Kickin K Services equipment working a jobsite in North Texas", { sizes: "(min-width:900px) 50vw, 100vw" })}</div>
    </div>
  </div>
</section>

<section class="bg-black">
  <div class="container">
    <div class="text-center" style="margin-bottom:30px;">
      <span class="eyebrow">What Sets Us Apart</span>
      <h2>Results You Can Stand On</h2>
    </div>
    ${trustGrid()}
  </div>
</section>

<section class="bg-white">
  <div class="container" style="max-width:800px;">
    <span class="eyebrow">Our Approach</span>
    <h2>Honest Pricing, Straight Talk</h2>
    <p class="lede">We don't sell work you don't need, and we don't guess at pricing over the phone. Every estimate starts with an actual look at the property, because soil, access, vegetation and drainage all affect what a project actually takes.</p>
    <p>That's also why our online pricing tools give ranges, not quotes — we'd rather be upfront that real numbers require a site visit than give you a figure that doesn't hold up once we're standing on your property.</p>
  </div>
</section>

<section class="bg-off">
  <div class="container">
    <div class="two-col reverse">
      <div class="img-frame">${picture("jcb-150x-excavator-side", "Kickin K Services excavator on a job site", { sizes: "(min-width:900px) 50vw, 100vw" })}</div>
      <div>
        <span class="eyebrow">Reviews</span>
        <h2>Verified Reviews — Coming Soon</h2>
        <p class="lede">We're in the process of connecting verified Google reviews to this page. In the meantime, feel free to ask us directly about past projects when you request your estimate.</p>
      </div>
    </div>
  </div>
</section>

<section class="bg-black">${ctaBand({ heading: "Let's Talk About Your Property", body: "Get a free, honest estimate from a local, family owned crew.", loc: "about_bottom" })}</section>
`;

  return {
    url: "/about/",
    html: renderPage({
      title: "About Us | Kickin K Services — Blue Ridge, TX",
      description: "Kickin K Services is a family owned, fully insured excavation and outdoor construction company with 10 years of experience, based in Blue Ridge, Texas.",
      canonical: site.domain + "/about/",
      bodyHtml: body
    })
  };
}

function legalPage(type) {
  var isPrivacy = type === "privacy";
  var title = isPrivacy ? "Privacy Policy" : "Terms of Service";
  var content = isPrivacy ? `
<p><em>Placeholder policy — replace with counsel-reviewed language before launch.</em></p>
<p>Kickin K Services ("we," "us") respects your privacy. This page describes, in general terms, how information submitted through this website is used.</p>
<h2>Information We Collect</h2>
<p>When you submit an estimate request, use the price estimator, or chat with our Project Assistant, we collect the information you provide — such as your name, phone number, email address, property ZIP code, project details and any photos you choose to upload.</p>
<h2>How We Use Information</h2>
<p>Information submitted through this site is used solely to evaluate and respond to your project inquiry. We do not sell your personal information.</p>
<h2>Analytics</h2>
<p>This site may use analytics tools (such as Google Analytics) to understand site usage. These tools may use cookies or similar technologies.</p>
<h2>Contact</h2>
<p>Questions about this policy can be directed to ${site.email} or ${site.phone}.</p>
` : `
<p><em>Placeholder terms — replace with counsel-reviewed language before launch.</em></p>
<h2>Use of This Website</h2>
<p>This website is provided for informational purposes and to allow property owners to request estimates from Kickin K Services. Content on this site, including pricing information, is for general educational purposes and does not constitute a binding quote or offer.</p>
<h2>No Guarantee of Pricing</h2>
<p>Pricing ranges shown on this site, including the instant price estimator and the Project Assistant chat tool, are broad estimates only. Actual project cost is determined only after a site-specific evaluation.</p>
<h2>Service Availability</h2>
<p>Service area claims on this site reflect currently approved locations. Availability for a specific project is confirmed at the time of estimate.</p>
<h2>Contact</h2>
<p>Questions about these terms can be directed to ${site.email} or ${site.phone}.</p>
`;

  var body = `
<section class="page-hero" style="min-height:auto;padding:56px 0 30px;background-image:url('${bgImageUrl("jobsite-jcb-takeuchi-clearing", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: title }])}
    <h1>${title}</h1>
  </div>
</section>
<section class="bg-white">
  <div class="container" style="max-width:760px;">
    ${content}
  </div>
</section>
`;

  return {
    url: "/" + (isPrivacy ? "privacy-policy" : "terms") + "/",
    html: renderPage({
      title: title + " | Kickin K Services",
      description: title + " for Kickin K Services.",
      canonical: site.domain + "/" + (isPrivacy ? "privacy-policy" : "terms") + "/",
      bodyHtml: body
    })
  };
}

function build() {
  return [aboutPage(), legalPage("privacy"), legalPage("terms")];
}

module.exports = build;
