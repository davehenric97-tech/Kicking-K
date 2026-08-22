/* ==========================================================================
   KICKIN K SERVICES — MULTI-STEP ESTIMATE FORM
   Client-side validation + submission handling.

   INTEGRATION NOTE FOR THE BUSINESS OWNER / DEVELOPER:
   Set KK_FORM_CONFIG.endpoint below to a real form-processing endpoint
   (e.g. a Formspree/Netlify Forms/CRM webhook URL) to have submissions
   delivered automatically by email/SMS/CRM. Until an endpoint is set,
   the form falls back to opening a pre-filled email to the business
   owner so leads are never silently lost — but photo attachments can't
   travel through that fallback, so wiring up a real endpoint is
   recommended before launch.
   ========================================================================== */

window.KK_FORM_CONFIG = window.KK_FORM_CONFIG || {
  endpoint: "", // EDITABLE PLACEHOLDER — e.g. "https://formspree.io/f/XXXXXXX"
  ownerEmail: "tykeller12@gmail.com"
};

(function () {
  "use strict";

  // Step-2 size options per project type, matching the master spec.
  var SIZE_OPTIONS = {
    "Excavation": ["Small project", "Medium project", "Large project", "Not sure"],
    "Land Clearing": ["Under 1 acre", "1–2 acres", "2–5 acres", "5–10 acres", "10+ acres", "Not sure"],
    "Pond": ["Under 1/4 acre", "Approximately 1/4 acre", "Approximately 1/2 acre", "Approximately 1 acre", "Larger than 1 acre", "Existing pond clean-out", "Not sure"],
    "Grading": ["Small project", "Medium project", "Large project", "Not sure"],
    "Dirt Work": ["Small project", "Medium project", "Large project", "Not sure"],
    "Building Pad": ["Small (shop/barn)", "Standard house pad", "Large pad", "Not sure"],
    "Driveway": ["Under 250 ft", "250–500 ft", "500–1,000 ft", "1,000+ ft", "Not sure"],
    "Demolition": ["Small structure (shed)", "Medium structure (barn/garage)", "Large structure (house/large barn)", "Not sure"],
    "Haul-Off": ["1 load", "2-3 loads", "4+ loads", "Not sure"],
    "Drainage": ["Small area", "Medium area", "Large area / whole property", "Not sure"],
    "Other": ["Small project", "Medium project", "Large project", "Not sure"]
  };

  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function initEstimateForm(form) {
    var steps = qsa(".form-step", form);
    var progressSteps = qsa(".form-progress .step", form);
    var currentStep = 0;
    var state = { projectType: "", projectSize: "" };
    var startedTracked = false;

    function trackStart() {
      if (startedTracked) return;
      startedTracked = true;
      window.kkTrack && window.kkTrack("estimate_form_start", { form_id: form.id });
    }

    function showStep(i) {
      steps.forEach(function (s, idx) { s.classList.toggle("active", idx === i); });
      progressSteps.forEach(function (s, idx) { s.classList.toggle("active", idx <= i); });
      currentStep = i;
      form.dispatchEvent(new CustomEvent("kk:stepchange", { detail: { step: i } }));
    }

    function validateStep(i) {
      var stepEl = steps[i];
      var valid = true;
      qsa("[required]", stepEl).forEach(function (field) {
        var row = field.closest(".form-row") || field.parentElement;
        var ok = true;
        if (field.type === "checkbox" || field.type === "radio") {
          var group = qsa('[name="' + field.name + '"]', stepEl);
          ok = group.some(function (g) { return g.checked; });
        } else {
          ok = field.value && field.value.trim().length > 0;
          if (field.type === "email" && ok) {
            ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
          }
        }
        if (!ok) valid = false;
        if (row) row.classList.toggle("invalid", !ok);
      });
      // project-type / size choice-grid custom validation
      if (i === 0 && !state.projectType) {
        valid = false;
        var errEl = qs("[data-error-project]", stepEl);
        if (errEl) errEl.style.display = "block";
      }
      if (i === 1 && qs(".choice-grid", stepEl) && !state.projectSize) {
        valid = false;
        var errEl2 = qs("[data-error-size]", stepEl);
        if (errEl2) errEl2.style.display = "block";
      }
      return valid;
    }

    // Step 1: project type choice buttons
    qsa("[data-project-type]", form).forEach(function (btn) {
      btn.addEventListener("click", function () {
        trackStart();
        qsa("[data-project-type]", form).forEach(function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
        state.projectType = btn.dataset.projectType;
        var hidden = qs('input[name="project_type"]', form);
        if (hidden) hidden.value = state.projectType;
        var errEl = qs("[data-error-project]", form);
        if (errEl) errEl.style.display = "none";
        renderSizeOptions();
      });
    });

    function renderSizeOptions() {
      var wrap = qs("[data-size-options]", form);
      if (!wrap) return;
      var options = SIZE_OPTIONS[state.projectType] || SIZE_OPTIONS["Other"];
      wrap.innerHTML = "";
      options.forEach(function (opt) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.dataset.projectSize = opt;
        btn.textContent = opt;
        btn.addEventListener("click", function () {
          qsa(".choice-btn", wrap).forEach(function (b) { b.classList.remove("selected"); });
          btn.classList.add("selected");
          state.projectSize = opt;
          var hidden = qs('input[name="project_size"]', form);
          if (hidden) hidden.value = opt;
          var errEl2 = qs("[data-error-size]", form);
          if (errEl2) errEl2.style.display = "none";
        });
        wrap.appendChild(btn);
      });
      var label = qs("[data-size-project-label]", form);
      if (label) label.textContent = state.projectType || "your project";
    }

    // Step nav buttons
    qsa("[data-step-next]", form).forEach(function (btn) {
      btn.addEventListener("click", function () {
        trackStart();
        if (!validateStep(currentStep)) return;
        if (currentStep < steps.length - 1) showStep(currentStep + 1);
      });
    });
    qsa("[data-step-prev]", form).forEach(function (btn) {
      btn.addEventListener("click", function () { if (currentStep > 0) showStep(currentStep - 1); });
    });

    // Photo upload feedback
    var fileInput = qs('input[type="file"]', form);
    if (fileInput) {
      fileInput.addEventListener("change", function () {
        var list = qs("[data-upload-list]", form);
        if (list) {
          list.textContent = fileInput.files.length
            ? fileInput.files.length + " photo(s) selected: " + Array.prototype.map.call(fileInput.files, function (f) { return f.name; }).join(", ")
            : "";
        }
        if (fileInput.files.length) {
          window.kkTrack && window.kkTrack("photo_upload", { form_id: form.id, file_count: fileInput.files.length });
        }
      });
    }

    // Submit
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateStep(currentStep)) return;
      var submitBtn = qs("[data-step-submit]", form);
      var errorBanner = qs(".form-error-banner", form);
      if (errorBanner) errorBanner.classList.remove("active");
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Submitting…"; }

      var formData = new FormData(form);
      var endpoint = window.KK_FORM_CONFIG.endpoint;

      function onSuccess() {
        window.kkTrack && window.kkTrack("estimate_form_submit", {
          form_id: form.id,
          project_type: state.projectType,
          project_size: state.projectSize
        });
        var successEl = qs(".form-success", form.closest(".form-card") || form.parentElement);
        form.style.display = "none";
        var progress = qs(".form-progress", form.closest(".form-card") || form.parentElement);
        if (progress) progress.style.display = "none";
        if (successEl) successEl.classList.add("active");
      }

      function onFailure() {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Get My Estimate"; }
        if (errorBanner) errorBanner.classList.add("active");
      }

      if (endpoint) {
        fetch(endpoint, { method: "POST", body: formData, headers: { Accept: "application/json" } })
          .then(function (res) { if (res.ok) { onSuccess(); } else { onFailure(); } })
          .catch(onFailure);
      } else {
        // Fallback: pre-filled email to the business owner. Photos can't
        // travel through mailto — the on-screen note tells the visitor that.
        try {
          var lines = [];
          formData.forEach(function (value, key) {
            if (key === "photos") return;
            lines.push(key.replace(/_/g, " ") + ": " + value);
          });
          var subject = encodeURIComponent("New Estimate Request — " + (state.projectType || "Project"));
          var body = encodeURIComponent(lines.join("\n"));
          var mailto = "mailto:" + window.KK_FORM_CONFIG.ownerEmail + "?subject=" + subject + "&body=" + body;
          window.location.href = mailto;
          onSuccess();
        } catch (err) {
          onFailure();
        }
      }
    });

    // init
    renderSizeOptions();
    showStep(0);
  }

  document.addEventListener("DOMContentLoaded", function () {
    qsa("form[data-estimate-form]").forEach(initEstimateForm);
  });
})();
