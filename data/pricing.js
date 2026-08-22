// ============================================================
// PRICING GUIDE — EDITABLE CONFIGURATION
// ============================================================
// IMPORTANT: All figures below are PLACEHOLDERS. They have NOT
// been confirmed by the business owner. Replace `low` and `high`
// (in whole dollars) with real, owner-approved numbers before
// this site goes live. Nothing here should be treated as a
// binding quote — that disclaimer is enforced on every page that
// reads this file (pricing guide, instant estimator, AI assistant).
//
// unit: "project" | "acre" | "linear-foot"
// ============================================================

module.exports = {
  disclaimer:
    "Every property is different. Soil conditions, access, vegetation, hauling requirements, drainage and site conditions can substantially affect pricing. These are broad starting ranges for education only — get a site-specific estimate from Kickin K Services for real numbers.",

  categories: [
    {
      group: "Ponds",
      items: [
        { key: "pondQuarter", label: "Pond Excavation — 1/4 Acre", unit: "project", low: 4500, high: 9000, note: "Depth, soil and haul distance affect cost significantly." },
        { key: "pondHalf", label: "Pond Excavation — 1/2 Acre", unit: "project", low: 8000, high: 16000, note: "Larger ponds move significantly more material." },
        { key: "pondFull", label: "Pond Excavation — 1 Acre", unit: "project", low: 15000, high: 30000, note: "Assumes standard soil and reasonable access." },
        { key: "pondCleanout", label: "Pond Clean-Out / Rehabilitation", unit: "project", low: 3000, high: 12000, note: "Depends on silt volume and access to the pond." }
      ]
    },
    {
      group: "Land Clearing",
      items: [
        { key: "brushclearing", label: "Light Brush Clearing", unit: "acre", low: 800, high: 2000, note: "Per acre, light undergrowth and small brush." },
        { key: "landclearing", label: "Heavy Land Clearing", unit: "acre", low: 2500, high: 6000, note: "Per acre, dense trees and thick vegetation." }
      ]
    },
    {
      group: "Grading & Site Work",
      items: [
        { key: "grading", label: "Grading", unit: "project", low: 1200, high: 6000, note: "Varies widely by area size and drainage needs." },
        { key: "buildingpad", label: "Building Pad", unit: "project", low: 3000, high: 12000, note: "Depends on pad size and cut/fill volume." },
        { key: "sitework", label: "Excavation / General Site Work", unit: "project", low: 1500, high: 8000, note: "Trenching, drainage and general excavation." },
        { key: "dirtwork", label: "Dirt Work", unit: "project", low: 1200, high: 7000, note: "Cut-and-fill and general dirt moving." }
      ]
    },
    {
      group: "Driveways",
      items: [
        { key: "graveldriveway", label: "Gravel Driveway", unit: "linear-foot", low: 12, high: 28, note: "Per linear foot; width and base depth affect cost." }
      ]
    },
    {
      group: "Demolition & Haul-Off",
      items: [
        { key: "demolition", label: "Demolition", unit: "project", low: 2000, high: 15000, note: "Depends on structure size and material." },
        { key: "haulOff", label: "Haul-Off", unit: "project", low: 400, high: 2500, note: "Per load, depends on material and distance." }
      ]
    }
  ],

  // Used by the instant estimator UI — project type + size selectors
  estimatorProjects: [
    {
      type: "Land Clearing",
      pricingRefKeys: ["brushclearing", "landclearing"],
      sizes: [
        { label: "Under 1 acre", multiplier: 0.75 },
        { label: "1–2 acres", multiplier: 1.5 },
        { label: "2–5 acres", multiplier: 3.5 },
        { label: "5–10 acres", multiplier: 7.5 },
        { label: "10+ acres", multiplier: 12 },
        { label: "Not sure", multiplier: 2 }
      ]
    },
    {
      type: "Pond",
      pricingRefKeys: ["pondQuarter", "pondHalf", "pondFull", "pondCleanout"],
      sizes: [
        { label: "Under 1/4 acre", refKey: "pondQuarter", scale: 0.7 },
        { label: "Approximately 1/4 acre", refKey: "pondQuarter", scale: 1 },
        { label: "Approximately 1/2 acre", refKey: "pondHalf", scale: 1 },
        { label: "Approximately 1 acre", refKey: "pondFull", scale: 1 },
        { label: "Larger than 1 acre", refKey: "pondFull", scale: 1.6 },
        { label: "Existing pond clean-out", refKey: "pondCleanout", scale: 1 },
        { label: "Not sure", refKey: "pondQuarter", scale: 1 }
      ]
    },
    {
      type: "Driveway",
      pricingRefKeys: ["graveldriveway"],
      sizes: [
        { label: "Under 250 ft", lengthFt: 200 },
        { label: "250–500 ft", lengthFt: 375 },
        { label: "500–1,000 ft", lengthFt: 750 },
        { label: "1,000+ ft", lengthFt: 1200 },
        { label: "Not sure", lengthFt: 400 }
      ]
    },
    {
      type: "Grading",
      pricingRefKeys: ["grading"],
      sizes: [
        { label: "Small project", multiplier: 0.6 },
        { label: "Medium project", multiplier: 1 },
        { label: "Large project", multiplier: 2 },
        { label: "Not sure", multiplier: 1 }
      ]
    },
    {
      type: "Building Pad",
      pricingRefKeys: ["buildingpad"],
      sizes: [
        { label: "Small (shop/barn)", multiplier: 0.6 },
        { label: "Standard house pad", multiplier: 1 },
        { label: "Large pad", multiplier: 1.8 },
        { label: "Not sure", multiplier: 1 }
      ]
    },
    {
      type: "Demolition",
      pricingRefKeys: ["demolition"],
      sizes: [
        { label: "Small structure (shed)", multiplier: 0.4 },
        { label: "Medium structure (barn/garage)", multiplier: 1 },
        { label: "Large structure (house/large barn)", multiplier: 2.2 },
        { label: "Not sure", multiplier: 1 }
      ]
    },
    {
      type: "Haul-Off",
      pricingRefKeys: ["haulOff"],
      sizes: [
        { label: "1 load", multiplier: 1 },
        { label: "2-3 loads", multiplier: 2.5 },
        { label: "4+ loads", multiplier: 5 },
        { label: "Not sure", multiplier: 1.5 }
      ]
    }
  ]
};
