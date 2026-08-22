/* ==========================================================================
   KICKIN K PROJECT ASSISTANT — rule-based chat widget.
   No live LLM/API — this is a static, keyword-matched assistant that only
   answers from its approved knowledge base (window.KK_PRICING + a fixed
   FAQ set below). It NEVER invents prices, capabilities, timelines,
   guarantees or permits. Every pricing answer includes the non-binding
   disclaimer and transitions into lead capture, matching the master spec.
   ========================================================================== */
(function () {
  "use strict";

  function fmt(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function findItem(key) {
    var pricing = window.KK_PRICING;
    for (var g = 0; g < pricing.categories.length; g++) {
      var found = pricing.categories[g].items.find(function (it) { return it.key === key; });
      if (found) return found;
    }
    return null;
  }
  function rangeText(key) {
    var it = findItem(key);
    if (!it) return null;
    var unitLabel = it.unit === "linear-foot" ? " per linear foot" : it.unit === "acre" ? " per acre" : "";
    return fmt(it.low) + "–" + fmt(it.high) + unitLabel;
  }

  var DISCLAIMER = "That's a broad educational range, not a quote — soil, access, depth and site conditions can move the number a lot. A site visit gets you a real number.";

  // Approved knowledge base. Each intent: keywords (all lowercase),
  // and a response function returning the bot's reply text.
  var INTENTS = [
    {
      name: "pond_half_acre_cost",
      keywords: ["half acre pond", "1/2 acre pond", "half-acre pond"],
      reply: function () {
        return "For a roughly half-acre pond, projects typically fall within about " + rangeText("pondHalf") + ". " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "pond_quarter_acre_cost",
      keywords: ["quarter acre pond", "1/4 acre pond"],
      reply: function () {
        return "For a roughly quarter-acre pond, projects typically fall within about " + rangeText("pondQuarter") + ". " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "pond_acre_cost",
      keywords: ["1 acre pond", "one acre pond", "acre pond"],
      reply: function () {
        return "For a roughly 1-acre pond, projects typically fall within about " + rangeText("pondFull") + ". " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "pond_general_cost",
      keywords: ["pond cost", "dig a pond", "digging a pond", "pond price", "how much.*pond"],
      reply: function () {
        return "Pond cost depends a lot on size and depth. As a broad starting point: a quarter-acre pond is often around " + rangeText("pondQuarter") + ", a half-acre around " + rangeText("pondHalf") + ", and a full acre around " + rangeText("pondFull") + ". " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "pond_cleanout",
      keywords: ["clean out", "cleanout", "pond rehab", "silted"],
      reply: function () {
        return "Pond clean-outs typically fall around " + rangeText("pondCleanout") + ", depending on how much silt has built up and access to the pond. " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "land_clearing_cost",
      keywords: ["land clearing cost", "clear.*acre", "clearing per acre", "brush clearing cost"],
      reply: function () {
        return "Land clearing cost per acre varies a lot with vegetation density — light brush often runs around " + rangeText("brushclearing") + ", while dense trees and heavy brush run closer to " + rangeText("landclearing") + ". " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "clear_5_acres",
      keywords: ["clear 5 acres", "clear five acres", "clear.*acres"],
      reply: function () {
        return "Yes, we clear multi-acre properties. Cost and timeline both scale with vegetation density more than acreage alone. " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "gravel_driveway_cost",
      keywords: ["driveway cost", "gravel driveway", "driveway price"],
      reply: function () {
        return "Gravel driveways typically run around " + rangeText("graveldriveway") + " per linear foot, depending on width, base depth and drainage needs. " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "remove_trees",
      keywords: ["remove trees", "tree removal", "clear trees"],
      reply: function () {
        return "Yes, tree and brush removal is part of our land clearing and brush clearing services. Whether we clear everything or leave certain trees standing is up to you — just let us know."
      },
      leadPrompt: false
    },
    {
      name: "house_pads",
      keywords: ["house pad", "building pad", "build a pad", "pad site"],
      reply: function () {
        return "Yes, we build building pads for homes, shops and barns — typically around " + rangeText("buildingpad") + " depending on size and how much cut/fill is required. " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "clean_existing_pond",
      keywords: ["clean out an existing pond", "existing pond", "old pond"],
      reply: function () {
        return "Yes, pond clean-out and rehabilitation is one of our core services — typically around " + rangeText("pondCleanout") + " depending on silt volume and access. " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "haul_debris",
      keywords: ["haul away", "haul off", "debris", "hauling"],
      reply: function () {
        return "Yes, we handle haul-off of dirt, brush, demolition material and general debris — often as part of a larger project, or as a standalone service."
      },
      leadPrompt: false
    },
    {
      name: "service_area",
      keywords: ["outside blue ridge", "service area", "do you work in", "do you serve", "areas do you"],
      reply: function () {
        return "We're based in Blue Ridge, TX and serve Blue Ridge plus surrounding Collin County and North Texas communities. Check our Service Areas page, or just tell me your ZIP code and I'll note it for the team."
      },
      leadPrompt: false
    },
    {
      name: "demolition_cost",
      keywords: ["demolition cost", "tear down", "demo cost"],
      reply: function () {
        return "Demolition typically runs around " + rangeText("demolition") + " depending on structure size and materials. " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "grading_cost",
      keywords: ["grading cost", "grade my", "grading price"],
      reply: function () {
        return "Grading projects typically run around " + rangeText("grading") + " depending on area size and how much drainage correction is needed. " + DISCLAIMER;
      },
      leadPrompt: true
    },
    {
      name: "insured",
      keywords: ["insured", "insurance", "licensed"],
      reply: function () {
        return "Kickin K Services operates fully insured. If you need documentation for your project, mention it when you request your estimate."
      },
      leadPrompt: false
    },
    {
      name: "timeline",
      keywords: ["how long", "timeline", "how fast", "schedule"],
      reply: function () {
        return "Timelines depend on project size, vegetation/soil conditions and current scheduling — I don't have a specific date to promise you here, but the team can give you a real timeline once they see the property."
      },
      leadPrompt: true
    },
    {
      name: "permit",
      keywords: ["permit", "permission", "legal"],
      reply: function () {
        return "Permit requirements vary by location and project — that's something to confirm with your county or the relevant state agency. I can't give permit guidance, but I can flag your question for the team if you'd like."
      },
      leadPrompt: false
    }
  ];

  var FALLBACK = "I don't have specifics on that in front of me — but I can get your project details to Kickin K Services and a real person will follow up with accurate answers.";

  function matchIntent(message) {
    var lower = message.toLowerCase();
    var best = null;
    var bestScore = 0;
    INTENTS.forEach(function (intent) {
      var score = 0;
      intent.keywords.forEach(function (kw) {
        try {
          if (kw.indexOf(".*") > -1) {
            if (new RegExp(kw).test(lower)) score += 1;
          } else if (lower.indexOf(kw) > -1) {
            score += 2;
          }
        } catch (e) { /* ignore bad pattern */ }
      });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    return bestScore > 0 ? best : null;
  }

  function initChat() {
    var launcher = document.querySelector("[data-chat-launcher]");
    var win = document.querySelector("[data-chat-window]");
    var closeBtn = document.querySelector("[data-chat-close]");
    var body = document.querySelector("[data-chat-body]");
    var form = document.querySelector("[data-chat-form]");
    var input = document.querySelector("[data-chat-input]");
    var suggestions = document.querySelector("[data-chat-suggestions]");
    var leadForm = document.querySelector("[data-chat-lead-form]");
    if (!launcher || !win) return;

    var opened = false;

    function addMsg(text, who) {
      var div = document.createElement("div");
      div.className = "chat-msg " + who;
      div.textContent = text;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
    }

    function showLeadForm() {
      leadForm.classList.add("active");
      leadForm.scrollIntoView && body.scrollTo(0, body.scrollHeight);
    }

    launcher.addEventListener("click", function () {
      win.classList.toggle("open");
      if (!opened) {
        opened = true;
        window.kkTrack && window.kkTrack("chatbot_open", {});
        addMsg("Planning a project? Tell me what you're looking to do and I'll help you understand the process, typical considerations and a preliminary price range.", "bot");
      }
    });
    closeBtn && closeBtn.addEventListener("click", function () { win.classList.remove("open"); });

    if (suggestions) {
      suggestions.querySelectorAll(".chat-suggestion").forEach(function (chip) {
        chip.addEventListener("click", function () {
          handleUserMessage(chip.textContent);
        });
      });
    }

    function handleUserMessage(text) {
      addMsg(text, "user");
      var intent = matchIntent(text);
      if (intent) {
        addMsg(intent.reply(), "bot");
        if (intent.leadPrompt) {
          setTimeout(function () {
            addMsg("If you'd like, I can get Kickin K the information needed for a more accurate estimate — just fill in a few details below.", "bot");
            showLeadForm();
          }, 400);
        }
      } else {
        addMsg(FALLBACK, "bot");
        setTimeout(showLeadForm, 300);
      }
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var val = input.value.trim();
        if (!val) return;
        input.value = "";
        handleUserMessage(val);
      });
    }

    if (leadForm) {
      leadForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var formData = new FormData(leadForm);
        var endpoint = window.KK_FORM_CONFIG && window.KK_FORM_CONFIG.endpoint;
        function done() {
          window.kkTrack && window.kkTrack("chatbot_lead_submit", {});
          leadForm.innerHTML = "<p style=\"font-size:.86rem;color:#4d4e51;margin:0;\">Thanks — that's been sent to Kickin K Services. A member of the team will follow up to discuss your project.</p>";
        }
        if (endpoint) {
          fetch(endpoint, { method: "POST", body: formData, headers: { Accept: "application/json" } })
            .then(function () { done(); }).catch(function () { done(); });
        } else {
          var lines = [];
          formData.forEach(function (v, k) { lines.push(k + ": " + v); });
          var mailto = "mailto:" + (window.KK_FORM_CONFIG ? window.KK_FORM_CONFIG.ownerEmail : "tykeller12@gmail.com") +
            "?subject=" + encodeURIComponent("Chat Assistant Lead") + "&body=" + encodeURIComponent(lines.join("\n"));
          window.location.href = mailto;
          done();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", initChat);
})();
