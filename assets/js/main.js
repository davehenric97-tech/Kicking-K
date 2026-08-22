/* ==========================================================================
   KICKIN K SERVICES — CORE SITE JS
   Nav toggle, FAQ accordion, conversion tracking (GA4/GTM ready)
   ========================================================================== */
(function () {
  "use strict";

  window.dataLayer = window.dataLayer || [];

  /**
   * Central tracking helper. Pushes to dataLayer (GTM/GA4-ready) and
   * gtag if present. Every conversion-relevant interaction on the site
   * should route through this function so analytics wiring is a single
   * point of edit.
   */
  window.kkTrack = function (eventName, params) {
    params = params || {};
    window.dataLayer.push(Object.assign({ event: eventName }, params));
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
    if (window.location.hostname === "localhost" || window.location.search.indexOf("kk_debug=1") > -1) {
      // eslint-disable-next-line no-console
      console.log("[kkTrack]", eventName, params);
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    /* ---------- Mobile nav toggle ---------- */
    var toggle = document.querySelector(".nav-toggle");
    var mobileNav = document.querySelector(".mobile-nav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", function () {
        var isOpen = mobileNav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        document.body.style.overflow = isOpen ? "hidden" : "";
      });
      mobileNav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobileNav.classList.remove("open");
          document.body.style.overflow = "";
        });
      });
    }

    /* ---------- FAQ accordion ---------- */
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var q = item.querySelector(".faq-q");
      if (!q) return;
      q.addEventListener("click", function () {
        var wasOpen = item.classList.contains("open");
        item.closest(".faq-list") && item.closest(".faq-list").querySelectorAll(".faq-item.open").forEach(function (openItem) {
          if (openItem !== item) openItem.classList.remove("open");
        });
        item.classList.toggle("open", !wasOpen);
      });
    });

    /* ---------- Conversion tracking: phone clicks ---------- */
    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
      a.addEventListener("click", function () {
        window.kkTrack("phone_click", { link_location: a.dataset.loc || "unspecified", phone: a.getAttribute("href") });
      });
    });

    /* ---------- Conversion tracking: email clicks ---------- */
    document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
      a.addEventListener("click", function () {
        window.kkTrack("email_click", { link_location: a.dataset.loc || "unspecified" });
      });
    });

    /* ---------- Conversion tracking: estimate CTA clicks ---------- */
    document.querySelectorAll("[data-cta='estimate']").forEach(function (a) {
      a.addEventListener("click", function () {
        window.kkTrack("estimate_cta_click", { link_location: a.dataset.loc || "unspecified" });
      });
    });

    /* ---------- Page view context (useful once GA4/GTM installed) ---------- */
    window.kkTrack("page_ready", { page_path: window.location.pathname });
  });
})();
