/* ==========================================================================
   KICKIN K SERVICES — "WHAT MIGHT MY PROJECT COST?" INSTANT ESTIMATOR
   Reads window.KK_PRICING (generated at build time from data/pricing.js —
   a single source of truth shared with the Pricing Guide page and the
   AI assistant). Produces a broad, clearly-non-binding range only.
   ========================================================================== */
(function () {
  "use strict";

  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function money(n) { return "$" + Math.round(n / 50) * 50 > 999 ? "$" + Math.round(n).toLocaleString("en-US") : "$" + Math.round(n); }
  function fmt(n) { return "$" + Math.round(n).toLocaleString("en-US"); }

  function findPricingItem(key) {
    var pricing = window.KK_PRICING;
    for (var g = 0; g < pricing.categories.length; g++) {
      var found = pricing.categories[g].items.find(function (it) { return it.key === key; });
      if (found) return found;
    }
    return null;
  }

  function computeRange(project, sizeOption) {
    var low, high;
    if (sizeOption.lengthFt) {
      // driveway: linear-foot pricing
      var item = findPricingItem(project.pricingRefKeys[0]);
      low = item.low * sizeOption.lengthFt;
      high = item.high * sizeOption.lengthFt;
    } else if (sizeOption.refKey) {
      var item2 = findPricingItem(sizeOption.refKey);
      var scale = sizeOption.scale || 1;
      low = item2.low * scale;
      high = item2.high * scale;
    } else if (project.type === "Land Clearing") {
      // choose light vs heavy roughly by acreage magnitude is ambiguous; use average of both refs
      var light = findPricingItem("brushclearing");
      var heavy = findPricingItem("landclearing");
      var mult = sizeOption.multiplier || 1;
      low = light.low * mult;
      high = heavy.high * mult;
    } else {
      var refKey = project.pricingRefKeys[0];
      var item3 = findPricingItem(refKey);
      var mult2 = sizeOption.multiplier || 1;
      low = item3.low * mult2;
      high = item3.high * mult2;
    }
    return { low: low, high: high };
  }

  function initEstimator(root) {
    var typeWrap = qs("[data-estimator-types]", root);
    var sizeWrap = qs("[data-estimator-sizes]", root);
    var sizeSection = qs("[data-estimator-size-section]", root);
    var resultEl = qs("[data-estimator-result]", root);
    var rangeEl = qs("[data-estimator-range]", root);
    var ctaLink = qs("[data-estimator-cta]", root);
    var selectedType = null;

    window.KK_PRICING.estimatorProjects.forEach(function (project) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = project.type;
      btn.addEventListener("click", function () {
        qsa(".choice-btn", typeWrap).forEach(function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
        selectedType = project;
        renderSizes(project);
        sizeSection.style.display = "block";
        resultEl.classList.remove("active");
        window.kkTrack && window.kkTrack("pricing_estimator_type_select", { project_type: project.type });
      });
      typeWrap.appendChild(btn);
    });

    function renderSizes(project) {
      sizeWrap.innerHTML = "";
      project.sizes.forEach(function (sizeOption) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = sizeOption.label;
        btn.addEventListener("click", function () {
          qsa(".choice-btn", sizeWrap).forEach(function (b) { b.classList.remove("selected"); });
          btn.classList.add("selected");
          var range = computeRange(project, sizeOption);
          rangeEl.textContent = fmt(range.low) + " – " + fmt(range.high);
          resultEl.classList.add("active");
          if (ctaLink) {
            ctaLink.href = "/contact/?project=" + encodeURIComponent(project.type) + "&size=" + encodeURIComponent(sizeOption.label);
          }
          window.kkTrack && window.kkTrack("pricing_estimator_used", {
            project_type: project.type, project_size: sizeOption.label, range_low: range.low, range_high: range.high
          });
        });
        sizeWrap.appendChild(btn);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    qsa("[data-estimator]").forEach(initEstimator);
  });
})();
