const site = require("../data/site");

function esc(str) {
  return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function money(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

/** Responsive <picture> for a processed image basename in assets/img/ */
function picture(basename, alt, opts) {
  opts = opts || {};
  var cls = opts.cls || "";
  var sizes = opts.sizes || "100vw";
  var loading = opts.loading || "lazy";
  var widths = [480, 800, 1200, 1920];
  var webpSrcset = widths.map(function (w) { return "/assets/img/" + basename + "-" + w + ".webp " + w + "w"; }).join(", ");
  var jpgSrcset = widths.map(function (w) { return "/assets/img/" + basename + "-" + w + ".jpg " + w + "w"; }).join(", ");
  return (
    '<picture>' +
    '<source type="image/webp" srcset="' + webpSrcset + '" sizes="' + sizes + '">' +
    '<img src="/assets/img/' + basename + '-1200.jpg" srcset="' + jpgSrcset + '" sizes="' + sizes + '" alt="' + esc(alt) + '" class="' + cls + '" loading="' + loading + '" decoding="async" width="1200" height="800">' +
    '</picture>'
  );
}

function bgImageUrl(basename, width) {
  return "/assets/img/" + basename + "-" + (width || 1920) + ".jpg";
}

function breadcrumbList(items) {
  // items: [{label, href}], last item = current page (no href)
  var listItems = items.map(function (it, i) {
    return {
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: it.href ? site.domain + it.href : undefined
    };
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: listItems
  };
}

function breadcrumbsHtml(items, opts) {
  opts = opts || {};
  var cls = opts.light ? "breadcrumbs breadcrumbs-light" : "breadcrumbs";
  var parts = items.map(function (it, i) {
    var isLast = i === items.length - 1;
    if (isLast || !it.href) {
      return '<span aria-current="page">' + esc(it.label) + '</span>';
    }
    return '<a href="' + it.href + '">' + esc(it.label) + '</a>';
  });
  return '<nav class="' + cls + '" aria-label="Breadcrumb">' + parts.join('<span class="sep">/</span>') + '</nav>' +
    '<script type="application/ld+json">' + JSON.stringify(breadcrumbList(items)) + '</script>';
}

function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": site.domain + "/#business",
    name: site.name,
    image: site.domain + "/assets/img/jobsite-jcb-takeuchi-clearing-1200.jpg",
    telephone: site.phone,
    email: site.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.addressLocality,
      addressRegion: site.addressRegion,
      postalCode: site.postalCode,
      addressCountry: "US"
    },
    areaServed: "Collin County, TX",
    url: site.domain,
    description: "Excavation, land clearing, grading, pond construction, demolition and outdoor construction services based in Blue Ridge, Texas.",
    sameAs: Object.values(site.socials).filter(Boolean)
  };
}

function serviceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    provider: { "@type": "LocalBusiness", name: site.name, telephone: site.phone },
    areaServed: "Collin County, TX",
    description: service.metaDescription,
    url: site.domain + "/services/" + service.slug + "/"
  };
}

function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(function (f) {
      return {
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      };
    })
  };
}

function articleSchema(article, url) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    description: article.metaDescription,
    mainEntityOfPage: url
  };
}

module.exports = {
  esc, money, picture, bgImageUrl, breadcrumbsHtml, breadcrumbList,
  localBusinessSchema, serviceSchema, faqSchema, articleSchema
};
