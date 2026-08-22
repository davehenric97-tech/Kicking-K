// ============================================================
// SERVICE PAGES DATA — the source of truth for every /services/ page.
// Add a new service by adding an object to this array; the build
// script will automatically generate its page, nav entries, and
// sitemap entry.
// ============================================================

const IMG = {
  jobsite: "jobsite-jcb-takeuchi-clearing",
  jcbSide: "jcb-150x-excavator-side",
  truck: "ram-truck-trailer-mini-excavator",
  dozer: "dozer-land-clearing",
};

module.exports = [
  // ---------------- EXCAVATION ----------------
  {
    slug: "excavation",
    name: "Excavation",
    navGroup: "Core Dirt Work",
    metaTitle: "Excavation Contractor in Blue Ridge, TX | Kickin K Services",
    metaDescription: "Licensed, insured excavation contractor serving Blue Ridge and North Texas. Foundation digs, utility trenches, pad sites and general excavation. Free estimates.",
    h1: "Excavation Contractor in Blue Ridge, TX",
    image: IMG.jcbSide,
    imageAlt: "Kickin K Services JCB 150X LC excavator on a North Texas excavation jobsite",
    intro: "Excavation is the foundation of every project we run — literally. Whether it's digging for a foundation, cutting a utility trench, or moving dirt to get a site to grade, we bring a JCB 150X LC excavator and the operators to run it right.",
    body: [
      {
        heading: "General excavation for North Texas properties",
        paragraphs: [
          "Kickin K Services handles excavation work for homeowners, builders and landowners throughout Blue Ridge and the surrounding Collin County area. That includes foundation excavation, utility and drainage trenches, footings, retaining wall cuts, and general dirt removal or placement.",
          "Every site is different. Texas blackland prairie clay behaves differently than sandy or rocky soil, and access, slope and drainage all affect how a job gets approached. Before we bring equipment out, we walk the property and talk through what the ground is actually going to require."
        ]
      },
      {
        heading: "Equipment that gets the job done",
        paragraphs: [
          "We run a JCB 150X LC excavator for the bulk of our excavation work, backed by a Takeuchi TL8 compact track loader for finish grading, material handling and tighter access areas. That combination lets us dig, load, and move material without waiting on rented equipment or a second crew."
        ]
      }
    ],
    includes: [
      "Foundation and footing excavation",
      "Utility trench digging",
      "Cut-and-fill dirt work",
      "Retaining wall and drainage cuts",
      "Equipment pad excavation",
      "Site access and staging excavation"
    ],
    process: [
      "Property walk and scope discussion",
      "Preliminary estimate based on project details",
      "Utility awareness and site prep",
      "Excavation with tracked equipment",
      "Grading and cleanup of the work area"
    ],
    whyUs: "We own our equipment, which means we're not waiting on a rental yard or a subcontractor to keep a job moving. Ten years in the dirt across North Texas soil conditions means we've seen what most residential and rural excavation jobs throw at you.",
    pricingKey: "excavation",
    faqs: [
      {
        q: "How much does excavation cost in Blue Ridge, TX?",
        a: "Excavation pricing depends on soil type, depth, access and how much material needs to be moved or hauled off. Small jobs like footings or trenches typically run smaller than large cut-and-fill projects. Get a site-specific estimate for an accurate number."
      },
      {
        q: "Do you handle excavation for new home construction?",
        a: "Yes. We work with homeowners and builders on excavation for house pads, foundations and utility trenching ahead of construction."
      },
      {
        q: "Can you excavate on properties with limited equipment access?",
        a: "In many cases, yes. Our Takeuchi TL8 compact track loader is sized for tighter access than a full-size excavator alone. Tell us about the access when you request an estimate and we'll evaluate it."
      }
    ],
    relatedSlugs: ["dirt-work", "site-preparation", "building-pads", "trenching"]
  },

  // ---------------- DIRT WORK ----------------
  {
    slug: "dirt-work",
    name: "Dirt Work",
    navGroup: "Core Dirt Work",
    metaTitle: "Dirt Work Contractor Blue Ridge TX | Kickin K Services",
    metaDescription: "Dirt work, cut-and-fill, hauling and grading for North Texas properties. Kickin K Services moves dirt for house pads, driveways, drainage and more.",
    h1: "Dirt Work in Blue Ridge & North Texas",
    image: IMG.jobsite,
    imageAlt: "Kickin K Services Takeuchi compact track loader performing dirt work on a Texas jobsite",
    intro: "\"Dirt work\" covers a lot of ground — cutting high spots, filling low spots, moving material from one part of a property to another, and getting a site ready for whatever comes next.",
    body: [
      {
        heading: "Moving and shaping dirt with a purpose",
        paragraphs: [
          "Most dirt work jobs start with a problem: a low area that holds water, a pad that needs to come up, a driveway that needs a stable base, or a yard that just doesn't drain right. We evaluate the property, figure out where the dirt needs to come from and go to, and move it with the JCB excavator and Takeuchi track loader.",
          "This is also the stage where soil quality matters. Not all fill dirt compacts the same way, and getting it wrong under a driveway or pad shows up later as settling and cracking. We account for that when we plan the work."
        ]
      },
      {
        heading: "Common dirt work projects",
        paragraphs: [
          "We handle cut-and-fill for building sites, low-spot fill for drainage, dirt import or export, rough grading ahead of finish landscaping, and general property reshaping for acreage and rural properties."
        ]
      }
    ],
    includes: [
      "Cut-and-fill grading",
      "Fill dirt import and placement",
      "Excess dirt removal and haul-off",
      "Low-spot and drainage correction",
      "Building pad rough-in",
      "Rural property reshaping"
    ],
    process: [
      "On-site evaluation of grade and drainage",
      "Plan for cut, fill and haul quantities",
      "Dirt work with excavator and track loader",
      "Compaction and rough grade check",
      "Final walk-through"
    ],
    whyUs: "We've moved dirt on enough North Texas properties to know that guessing at fill quantities costs you money either way — too little and you're paying for a second trip, too much and you paid to haul dirt you didn't need.",
    pricingKey: "dirtwork",
    faqs: [
      {
        q: "How much dirt do I need for my project?",
        a: "It depends on the size of the area and how much you need to raise or lower it. We calculate this on-site during your estimate rather than guessing from a phone call."
      },
      {
        q: "Can you bring in fill dirt, or only move what's already on the property?",
        a: "Both. We can import fill dirt when a property doesn't have enough usable material on-site, or work with what's already there."
      },
      {
        q: "Do you handle drainage issues as part of dirt work?",
        a: "Yes, poor drainage is one of the most common reasons people call us for dirt work. See our Drainage & Water Management page for more detail."
      }
    ],
    relatedSlugs: ["grading", "site-preparation", "excavation", "drainage"]
  },

  // ---------------- LAND CLEARING ----------------
  {
    slug: "land-clearing",
    name: "Land Clearing",
    navGroup: "Land Clearing",
    metaTitle: "Land Clearing Contractor Blue Ridge TX | Kickin K Services",
    metaDescription: "Land clearing for acreage, building sites and pasture in Blue Ridge and North Texas. Trees, brush and undergrowth cleared and hauled off. Free estimates.",
    h1: "Land Clearing in Blue Ridge, TX",
    image: IMG.dozer,
    imageAlt: "Land clearing contractor removing trees and brush in North Texas with a dozer",
    intro: "Raw land doesn't build on itself. Before a home site, pasture, driveway or pond can happen, the trees, brush and undergrowth usually have to come out first — and come out clean.",
    body: [
      {
        heading: "Clearing acreage the right way",
        paragraphs: [
          "We clear everything from a single overgrown lot to multiple acres of North Texas brush and timber. That includes removing trees, cutting and hauling brush, pulling stumps, and leaving the ground in a condition that's actually usable for what comes next — whether that's construction, pasture, or a driveway.",
          "How we approach a job depends on what's out there. A property with scattered mesquite and cedar clears differently than dense hardwood bottomland. We look at the site before quoting so the plan actually matches the vegetation."
        ]
      },
      {
        heading: "You don't have to clear every tree",
        paragraphs: [
          "Full clearing isn't always the goal. Some landowners want a building site cleared but mature trees left standing along a fence line or around a future home site. We can clear selectively when that's what the property calls for — tell us what you want to keep."
        ]
      }
    ],
    includes: [
      "Tree and brush removal",
      "Undergrowth and thicket clearing",
      "Stump removal",
      "Selective clearing around desired trees",
      "Debris hauling and disposal",
      "Site cleanup after clearing"
    ],
    process: [
      "Walk the property and mark what stays vs. goes",
      "Estimate based on acreage and vegetation density",
      "Clear trees, brush and undergrowth",
      "Remove stumps and haul debris",
      "Final grade and site cleanup"
    ],
    whyUs: "We own the equipment to clear real acreage — not just brush-hog a lot. If it's a few acres of dense North Texas brush, we've cleared it before.",
    pricingKey: "landclearing",
    faqs: [
      {
        q: "How much does land clearing cost per acre in Texas?",
        a: "It depends heavily on vegetation density — light brush clears for a lot less than dense trees and thicket. See our Pricing Guide for typical ranges, and request an estimate for your specific acreage."
      },
      {
        q: "Can you clear 5 acres or more?",
        a: "Yes. We regularly clear multi-acre properties for building sites, pasture conversion and general property improvement."
      },
      {
        q: "What happens to the trees and brush after clearing?",
        a: "Depending on the project and site access, material is either hauled off, piled for burning where permitted, or mulched. We'll go over options for your property during your estimate."
      }
    ],
    relatedSlugs: ["brush-clearing", "acreage-improvement", "site-preparation", "debris-removal"]
  },

  // ---------------- BRUSH CLEARING ----------------
  {
    slug: "brush-clearing",
    name: "Brush Clearing",
    navGroup: "Land Clearing",
    metaTitle: "Brush Clearing Blue Ridge TX | Kickin K Services",
    metaDescription: "Brush clearing for pastures, fence lines and overgrown property in North Texas. Kickin K Services clears brush and undergrowth without clearing every tree.",
    h1: "Brush Clearing in North Texas",
    image: IMG.dozer,
    imageAlt: "Kickin K Services clearing heavy brush along a North Texas property line",
    intro: "Brush clearing is the lighter-touch version of land clearing — clearing out undergrowth, small trees and brush while leaving mature trees and the general landscape intact.",
    body: [
      {
        heading: "For properties that need cleaned up, not cleared out",
        paragraphs: [
          "A lot of North Texas acreage doesn't need to be scraped bare — it needs the brush, saplings and undergrowth cut back so the property is usable and walkable again, fence lines are visible, and pasture can actually support grass or livestock.",
          "We handle brush clearing for pastures going back into rotation, fence line maintenance, overgrown lots, and properties where the goal is a cleaned-up look rather than a fully cleared building site."
        ]
      }
    ],
    includes: [
      "Undergrowth and sapling removal",
      "Fence line brush clearing",
      "Pasture brush reclamation",
      "Overgrown lot cleanup",
      "Brush hauling and disposal"
    ],
    process: [
      "Property walk to define the clearing scope",
      "Estimate based on acreage and brush density",
      "Brush and undergrowth removal",
      "Haul-off or pile as agreed",
      "Site walk-through"
    ],
    whyUs: "Brush clearing is about judgment as much as equipment — knowing what to cut and what to leave. We'll talk through the property with you before anything gets touched.",
    pricingKey: "brushclearing",
    faqs: [
      {
        q: "What's the difference between brush clearing and land clearing?",
        a: "Brush clearing removes undergrowth, brush and small growth while generally leaving mature trees. Full land clearing removes trees as well, typically to prepare a site for construction or pasture conversion."
      },
      {
        q: "Can brush clearing help reclaim overgrown pasture?",
        a: "Yes, brush clearing is one of the most common ways to bring overgrown pasture back into usable condition for grazing or hay."
      }
    ],
    relatedSlugs: ["land-clearing", "acreage-improvement", "property-cleanup"]
  },

  // ---------------- GRADING ----------------
  {
    slug: "grading",
    name: "Grading",
    navGroup: "Core Dirt Work",
    metaTitle: "Grading Contractor Blue Ridge TX | Kickin K Services",
    metaDescription: "Property and site grading in Blue Ridge and North Texas. Kickin K Services grades land for drainage, building pads, driveways and general site work.",
    h1: "Grading Contractor in Blue Ridge, TX",
    image: IMG.jobsite,
    imageAlt: "Kickin K Services grading a jobsite in Blue Ridge, Texas",
    intro: "Grading is what determines whether water runs off a property the way it's supposed to — or pools where you don't want it. It's also what makes a pad, driveway or yard usable and stable.",
    body: [
      {
        heading: "Getting the slope right",
        paragraphs: [
          "Proper grading means shaping the land with enough slope to move water away from structures and problem areas, without creating erosion or unusable terrain. We grade building pads, driveways, yards and general acreage to establish or correct the slope of a property.",
          "This is one of those jobs where doing it wrong costs more later — a poorly graded pad or driveway shows up as standing water, erosion, or foundation issues down the line. We take drainage into account on every grading job, not just the finished look."
        ]
      }
    ],
    includes: [
      "Rough and finish grading",
      "Drainage-focused slope correction",
      "Building pad grading",
      "Driveway and access road grading",
      "Yard and acreage grading"
    ],
    process: [
      "Evaluate current grade and drainage patterns",
      "Plan slope and drainage direction",
      "Grade with excavator and track loader",
      "Check grade and compaction",
      "Final inspection with property owner"
    ],
    whyUs: "Grading without thinking about where the water goes just moves the problem. We grade with drainage in mind from the first pass.",
    pricingKey: "grading",
    faqs: [
      {
        q: "What is the difference between excavation and grading?",
        a: "Excavation is digging and removing material — think foundations and trenches. Grading is shaping and sloping the land surface, usually for drainage or to prepare a level or sloped surface for building, driveways or landscaping."
      },
      {
        q: "Can grading fix a yard that floods or holds water?",
        a: "In many cases, yes. Standing water is often a sign the property needs slope correction. We'll evaluate the site and let you know what grading can (and can't) fix."
      }
    ],
    relatedSlugs: ["dirt-work", "drainage", "site-preparation", "excavation"]
  },

  // ---------------- SITE PREPARATION ----------------
  {
    slug: "site-preparation",
    name: "Site Preparation",
    navGroup: "Core Dirt Work",
    metaTitle: "Site Preparation Contractor Blue Ridge TX | Kickin K Services",
    metaDescription: "Site prep for new construction, driveways and outbuildings in North Texas. Clearing, grading and excavation handled by Kickin K Services.",
    h1: "Site Preparation for North Texas Construction",
    image: IMG.jobsite,
    imageAlt: "Site preparation work by Kickin K Services ahead of construction in North Texas",
    intro: "Before a foundation gets poured, a barn goes up, or a driveway gets built, the site has to be prepped — cleared, graded, and stable. That prep work sets the tone for everything that follows.",
    body: [
      {
        heading: "One contractor for the whole prep phase",
        paragraphs: [
          "Site preparation usually combines several of our services — clearing what's in the way, excavating and grading the site, and getting the ground to a stable, buildable condition. Rather than coordinating multiple contractors for each piece, Kickin K Services handles the full prep phase.",
          "We work with homeowners planning new construction, builders needing a site ready for their crew, and landowners putting up outbuildings, barns or shops."
        ]
      }
    ],
    includes: [
      "Clearing the building envelope",
      "Excavation and grading to grade",
      "Building pad rough-in",
      "Access road and driveway prep",
      "Utility trench prep"
    ],
    process: [
      "Site walk and construction plan review (if available)",
      "Clearing and excavation as needed",
      "Grading to target elevations",
      "Compaction and stability check",
      "Handoff to builder or next phase"
    ],
    whyUs: "We've prepped sites for homes, shops and outbuildings across North Texas. If your builder or contractor needs the ground ready by a certain date, we plan the work around that.",
    pricingKey: "sitework",
    faqs: [
      {
        q: "Do you work directly with builders and general contractors?",
        a: "Yes, we regularly coordinate directly with builders and GCs on timing and site requirements."
      },
      {
        q: "What should happen to a site before foundation work starts?",
        a: "Generally: clearing, excavation to the required depth, grading to the correct elevation, and compaction. See our Resources section for a more detailed breakdown."
      }
    ],
    relatedSlugs: ["building-pads", "excavation", "grading", "land-clearing"]
  },

  // ---------------- BUILDING PADS ----------------
  {
    slug: "building-pads",
    name: "Building Pad / House Pad Construction",
    navGroup: "Core Dirt Work",
    metaTitle: "Building Pad & House Pad Construction Blue Ridge TX",
    metaDescription: "House pad and building pad construction in North Texas. Kickin K Services excavates, grades and compacts pads for homes, shops and barns.",
    h1: "Building Pad & House Pad Construction",
    image: IMG.jcbSide,
    imageAlt: "Kickin K Services building a house pad on a North Texas property",
    intro: "A house pad — or a pad for a shop, barn or outbuilding — is only as good as the dirt work underneath it. Get it wrong and you're looking at settling, drainage problems and foundation issues years down the road.",
    body: [
      {
        heading: "Built to hold up",
        paragraphs: [
          "We build pads for new homes, barndominiums, shops and outbuildings across North Texas. That means cutting or filling to the target elevation, compacting the fill in lifts rather than dumping it all at once, and grading the finished pad with drainage away from the structure.",
          "If you have engineered plans specifying pad elevation, compaction requirements or fill type, we'll work to those specs. If you don't have plans yet, we can help you think through what the pad needs based on the site."
        ]
      }
    ],
    includes: [
      "Cut-and-fill to target elevation",
      "Compacted fill placement",
      "Finish grading with drainage slope",
      "Pad sizing for homes, shops and barns",
      "Coordination with builder specs when provided"
    ],
    process: [
      "Review plans or discuss pad requirements",
      "Clear and excavate the pad area",
      "Place and compact fill as needed",
      "Grade to final elevation with drainage slope",
      "Verify pad is ready for foundation work"
    ],
    whyUs: "We treat pad work as structural, not cosmetic — because it is. A pad that's compacted and graded correctly protects everything built on top of it.",
    pricingKey: "buildingpad",
    faqs: [
      {
        q: "How much does a building pad cost?",
        a: "It depends on pad size, how much cut or fill is required, and access. See our Pricing Guide for a starting range and request a site-specific estimate."
      },
      {
        q: "Do you build pads for barndominiums and shops, not just houses?",
        a: "Yes, we build pads for any structure — homes, shops, barns and outbuildings."
      }
    ],
    relatedSlugs: ["site-preparation", "excavation", "grading"]
  },

  // ---------------- DRIVEWAY CONSTRUCTION ----------------
  {
    slug: "driveways",
    name: "Driveway Construction",
    navGroup: "Driveways",
    metaTitle: "Driveway Construction Blue Ridge TX | Kickin K Services",
    metaDescription: "New driveway construction for rural and residential North Texas properties. Grading, base and gravel driveways built by Kickin K Services.",
    h1: "Driveway Construction in North Texas",
    image: IMG.truck,
    imageAlt: "Kickin K Services equipment used for driveway construction in Blue Ridge, Texas",
    intro: "A driveway that holds up in Texas weather starts below the surface — with proper grading, a stable base, and drainage that keeps water moving instead of pooling on the road.",
    body: [
      {
        heading: "Building a driveway that lasts",
        paragraphs: [
          "We build new driveways from the ground up: clearing and grading the path, establishing a compacted base, and finishing with gravel or preparing the surface for your paving contractor. Rural driveways also need to handle drainage across the route, not just at the entrance.",
          "Length, terrain, and how the driveway ties into the road all factor into the plan. We evaluate the full route before quoting."
        ]
      }
    ],
    includes: [
      "Driveway path clearing and grading",
      "Base preparation and compaction",
      "Drainage culverts where needed",
      "Gravel driveway construction",
      "Grading prep for asphalt or concrete contractors"
    ],
    process: [
      "Walk the driveway route and discuss layout",
      "Clear and rough grade the path",
      "Build and compact the base",
      "Add drainage crossings if needed",
      "Finish grade or gravel surface"
    ],
    whyUs: "A driveway is one of the first things people see on a rural property. We build the base to hold up under trucks and trailers, not just cars.",
    pricingKey: "driveway",
    faqs: [
      {
        q: "How much does a gravel driveway cost per linear foot?",
        a: "It depends on driveway width, base material, and how much grading and drainage work is required. See our Pricing Guide for typical linear-foot ranges."
      },
      {
        q: "Do I need drainage work as part of my driveway?",
        a: "Often, yes — especially for longer rural driveways crossing low spots. We'll flag this during your site visit."
      }
    ],
    relatedSlugs: ["gravel-driveways", "grading", "drainage", "culvert-installation"]
  },

  // ---------------- GRAVEL DRIVEWAYS ----------------
  {
    slug: "gravel-driveways",
    name: "Gravel Driveways",
    navGroup: "Driveways",
    metaTitle: "Gravel Driveway Installation Blue Ridge TX | Kickin K Services",
    metaDescription: "Gravel driveway installation and repair for North Texas properties. Base, drainage and finish gravel work by Kickin K Services.",
    h1: "Gravel Driveway Installation in North Texas",
    image: IMG.truck,
    imageAlt: "Gravel driveway construction equipment from Kickin K Services",
    intro: "Gravel is the practical choice for a lot of rural North Texas driveways — durable, permeable, and a fraction of the cost of asphalt or concrete when it's built right.",
    body: [
      {
        heading: "New gravel driveways and repairs",
        paragraphs: [
          "We install new gravel driveways from base to finish surface, and we also fix existing gravel driveways that have gone soft, rutted or muddy. A lot of driveway problems trace back to skipping the base layer or ignoring drainage — we don't skip either.",
          "Gravel type and depth matter for how a driveway performs long-term, especially in Texas clay. We'll talk through material options during your estimate."
        ]
      }
    ],
    includes: [
      "New gravel driveway installation",
      "Base course and compaction",
      "Existing driveway regrading and re-graveling",
      "Drainage correction for muddy driveways",
      "Ongoing driveway maintenance grading"
    ],
    process: [
      "Assess route, soil and drainage",
      "Grade and compact the base",
      "Place and grade gravel surface",
      "Address any low spots or drainage crossings",
      "Final compaction pass"
    ],
    whyUs: "We build gravel driveways to shed water, not hold it — which is the difference between a driveway that lasts and one that turns to mud every spring.",
    pricingKey: "graveldriveway",
    faqs: [
      {
        q: "What's the best gravel for a rural Texas driveway?",
        a: "It depends on your budget, soil and expected traffic. We'll walk through options for your specific driveway during your estimate — see our Resources section for a general overview."
      },
      {
        q: "Can you fix a muddy or rutted gravel driveway?",
        a: "Yes, this is one of our most common calls. Usually it's a drainage or base issue rather than just needing more gravel on top."
      }
    ],
    relatedSlugs: ["driveways", "drainage", "grading"]
  },

  // ---------------- POND EXCAVATION ----------------
  {
    slug: "pond-excavation",
    name: "Pond Excavation",
    navGroup: "Ponds",
    metaTitle: "Pond Excavation Blue Ridge TX | Kickin K Services",
    metaDescription: "Pond digging and excavation in Blue Ridge and North Texas. Quarter-acre to multi-acre ponds excavated by Kickin K Services. Free estimates.",
    h1: "Pond Excavation in Blue Ridge, TX",
    image: IMG.jcbSide,
    imageAlt: "Kickin K Services excavator digging a pond on a North Texas property",
    intro: "A pond is one of the most rewarding projects we build — and one of the easiest to get wrong without the right equipment and site evaluation. We dig ponds sized from a quarter acre up to larger acreage ponds.",
    body: [
      {
        heading: "What goes into digging a pond right",
        paragraphs: [
          "Before any digging starts, we look at soil type, the water table, drainage into and out of the site, and how the excavated dirt will be used or hauled. North Texas clay generally holds water well, but every site is different, and depth and slope both affect whether a pond holds up long-term.",
          "We size ponds based on what the property and the landowner's goals call for — livestock water, fishing, aesthetics, or a combination. Depth, bank slope and spillway placement all get planned before equipment shows up."
        ]
      },
      {
        heading: "From a quarter acre to larger acreage ponds",
        paragraphs: [
          "We've dug ponds across a range of sizes — roughly a quarter acre up to a full acre and beyond. Larger ponds take more planning around dirt placement and hauling, since a bigger pond means significantly more excavated material to deal with."
        ]
      }
    ],
    includes: [
      "Site evaluation for soil and drainage",
      "Pond sizing and depth planning",
      "Excavation and bank shaping",
      "Spillway and overflow planning",
      "Excavated dirt placement or haul-off"
    ],
    process: [
      "Site visit to evaluate soil, drainage and access",
      "Discuss size, depth and intended use",
      "Excavate and shape the pond",
      "Grade banks and spillway",
      "Final walk-through"
    ],
    whyUs: "Pond work is equipment-intensive and unforgiving of mistakes — you don't get a second try on the hole. Our excavator and operators are set up for exactly this kind of work.",
    pricingKey: "pondQuarter",
    faqs: [
      {
        q: "How much does it cost to dig a pond in Texas?",
        a: "Pond cost depends heavily on size, depth, soil conditions, access and how far excavated dirt needs to be moved. See our Pricing Guide for placeholder ranges by pond size, and request a site visit for an accurate number."
      },
      {
        q: "How deep should a pond be in North Texas?",
        a: "Depth depends on your goals — a fishing or livestock pond generally needs more depth than a decorative pond, and Texas summers make adequate depth important for keeping water through dry stretches. We'll evaluate your site specifically."
      },
      {
        q: "Can you dig a pond anywhere on my property?",
        a: "Not always — soil type, drainage, existing grade and sometimes local regulations affect where a pond can go and how it will perform. We evaluate this during your site visit rather than guessing from a map."
      }
    ],
    relatedSlugs: ["pond-construction", "pond-enlargement", "pond-cleanout", "drainage"]
  },

  // ---------------- POND CONSTRUCTION ----------------
  {
    slug: "pond-construction",
    name: "Pond Construction",
    navGroup: "Ponds",
    metaTitle: "Pond Construction North Texas | Kickin K Services",
    metaDescription: "Full-service pond construction for North Texas properties — design considerations, excavation, dam and spillway work by Kickin K Services.",
    h1: "Pond Construction for North Texas Properties",
    image: IMG.jcbSide,
    imageAlt: "Pond construction equipment and jobsite from Kickin K Services",
    intro: "Pond construction covers the full picture — not just digging a hole, but shaping banks, building or tying into a dam where needed, and setting up drainage so the pond fills and holds the way it's supposed to.",
    body: [
      {
        heading: "Design considerations before we dig",
        paragraphs: [
          "Where the water comes from matters as much as where the hole goes. We look at natural drainage, watershed size relative to pond size, soil composition, and how excavated material will be used — often to build up banks or a dam on the downhill side.",
          "For ponds that rely on a dam or berm rather than being dug entirely into existing grade, that earthwork has to be compacted properly or the pond won't hold water reliably."
        ]
      }
    ],
    includes: [
      "Pond design and site evaluation",
      "Excavation and earthmoving",
      "Dam and berm construction where needed",
      "Bank shaping and stabilization",
      "Spillway and overflow setup"
    ],
    process: [
      "Evaluate watershed, soil and drainage",
      "Plan pond footprint and any dam/berm work",
      "Excavate and place fill for banks or dam",
      "Compact and shape the finished structure",
      "Set up spillway and inspect"
    ],
    whyUs: "We think through where the water is coming from and going to before we ever start digging — that's what separates a pond that holds water from one that doesn't.",
    pricingKey: "pondHalf",
    faqs: [
      {
        q: "Do I need a permit to build a pond in Texas?",
        a: "It depends on your location, the pond's size, and whether it involves damming a watercourse. This is worth confirming with local authorities before construction — we can discuss what we typically see during your estimate, but permitting is the landowner's responsibility to confirm."
      },
      {
        q: "How long does pond construction take?",
        a: "Timeline depends on pond size, soil conditions and weather. Smaller ponds may take a few days of equipment time; larger ponds with dam work take longer. We'll give you a project-specific estimate."
      }
    ],
    relatedSlugs: ["pond-excavation", "pond-enlargement", "pond-cleanout"]
  },

  // ---------------- POND ENLARGEMENT ----------------
  {
    slug: "pond-enlargement",
    name: "Pond Enlargement",
    navGroup: "Ponds",
    metaTitle: "Pond Enlargement & Expansion North Texas | Kickin K Services",
    metaDescription: "Expand an existing pond's size or depth. Kickin K Services enlarges North Texas ponds with excavation and bank reshaping.",
    h1: "Pond Enlargement in North Texas",
    image: IMG.jcbSide,
    imageAlt: "Excavator working on pond enlargement for a North Texas property",
    intro: "Ponds that were dug small, dug shallow, or have silted in over the years can often be expanded rather than started over — deeper, wider, or both.",
    body: [
      {
        heading: "Growing an existing pond",
        paragraphs: [
          "Enlarging a pond means extending the footprint, increasing depth, or both, while reshaping banks so the expanded pond holds together structurally and holds water reliably. We evaluate the existing pond's condition, soil and drainage before recommending an approach.",
          "This is different from a straight clean-out — enlargement is about growing the pond's capacity, not just restoring it to original condition."
        ]
      }
    ],
    includes: [
      "Existing pond evaluation",
      "Footprint expansion excavation",
      "Depth increase where feasible",
      "Bank reshaping and stabilization",
      "Excavated material placement"
    ],
    process: [
      "Evaluate existing pond and surrounding grade",
      "Plan expanded footprint and depth",
      "Excavate to enlarge the pond",
      "Reshape and stabilize banks",
      "Final grading and inspection"
    ],
    whyUs: "We treat an enlargement like a new pond project in terms of planning, because the added water volume and reshaped banks need to hold up the same way a new pond would.",
    pricingKey: "pondHalf",
    faqs: [
      {
        q: "Can any pond be made bigger or deeper?",
        a: "Most can be enlarged to some degree, but soil, surrounding grade and drainage all affect how much. We evaluate this on-site rather than over the phone."
      }
    ],
    relatedSlugs: ["pond-excavation", "pond-construction", "pond-cleanout"]
  },

  // ---------------- POND CLEAN-OUT ----------------
  {
    slug: "pond-cleanout",
    name: "Pond Clean-Out / Rehabilitation",
    navGroup: "Ponds",
    metaTitle: "Pond Clean-Out & Rehabilitation Blue Ridge TX",
    metaDescription: "Pond clean-out, silt removal and rehabilitation for North Texas ponds. Kickin K Services restores ponds that have silted in or gone shallow.",
    h1: "Pond Clean-Out & Rehabilitation",
    image: IMG.jcbSide,
    imageAlt: "Pond clean-out and rehabilitation work by Kickin K Services",
    intro: "Ponds silt in over time. What started as a 6-foot-deep pond can shrink to a few feet of usable water after years of runoff and sediment build-up — a clean-out restores the depth and capacity.",
    body: [
      {
        heading: "Restoring an existing pond",
        paragraphs: [
          "A pond clean-out involves removing accumulated silt and sediment, often requiring the pond to be drained or worked around low water. We evaluate how much material has built up, where it can go once removed, and whether the pond's banks or spillway also need attention while we're in there.",
          "This is a different project than digging a new pond — it's restoration, and it usually costs less than starting over, assuming the pond's original design was sound."
        ]
      }
    ],
    includes: [
      "Silt and sediment removal",
      "Depth restoration",
      "Bank repair during clean-out",
      "Spillway inspection and repair",
      "Removed material placement or haul-off"
    ],
    process: [
      "Evaluate silt depth and pond condition",
      "Plan access and material removal/placement",
      "Remove accumulated silt and sediment",
      "Repair banks or spillway as needed",
      "Final inspection"
    ],
    whyUs: "We've cleaned out ponds that hadn't been touched in years. Restoring depth and capacity is usually more cost-effective than digging a new pond from scratch.",
    pricingKey: "pondCleanout",
    faqs: [
      {
        q: "How do I know if my pond needs a clean-out?",
        a: "Common signs are a noticeably shallower pond than when it was built, murky or stagnant water, and reduced water-holding capacity in dry months. A site visit will confirm what's actually going on."
      },
      {
        q: "Is pond clean-out cheaper than digging a new pond?",
        a: "Often, yes, assuming the existing pond's design and location are sound. Extensive rehabilitation on a poorly designed pond may cost closer to a new build — we'll be straight with you about which makes more sense."
      }
    ],
    relatedSlugs: ["pond-excavation", "pond-enlargement", "pond-construction"]
  },

  // ---------------- DRAINAGE ----------------
  {
    slug: "drainage",
    name: "Drainage & Water Management",
    navGroup: "Site Work",
    metaTitle: "Drainage & Water Management Blue Ridge TX | Kickin K Services",
    metaDescription: "Drainage solutions for North Texas properties — grading, culverts and water management from Kickin K Services.",
    h1: "Drainage & Water Management",
    image: IMG.jobsite,
    imageAlt: "Drainage and grading work by Kickin K Services in North Texas",
    intro: "Water problems on a property are almost always a grading or drainage-path problem. Fixing them means getting water moving where it should go instead of where it's pooling now.",
    body: [
      {
        heading: "Solving standing water and erosion",
        paragraphs: [
          "We address drainage through grading (correcting slope so water runs off), trenching and culvert installation (giving water a controlled path), and general site regrading around structures, driveways and problem low spots.",
          "Texas clay soil compounds drainage issues because it doesn't absorb water quickly, so proper surface grading matters even more than it might in sandier soil."
        ]
      }
    ],
    includes: [
      "Drainage evaluation and planning",
      "Grading for positive drainage",
      "Culvert installation",
      "Drainage trenching",
      "Erosion-prone area correction"
    ],
    process: [
      "Evaluate where water is coming from and pooling",
      "Plan grading and/or drainage infrastructure",
      "Grade and/or install culverts and trenches",
      "Verify water is moving as intended",
      "Follow-up recommendations if needed"
    ],
    whyUs: "We don't sell drainage work you don't need — sometimes a small grading correction solves what looks like a bigger problem.",
    pricingKey: "sitework",
    faqs: [
      {
        q: "Why does my yard hold water after it rains?",
        a: "Usually it's a grading issue — the ground doesn't have enough slope to move water away, or the natural drainage path has been blocked or altered. We evaluate the specific cause on-site."
      },
      {
        q: "Do you install culverts under driveways?",
        a: "Yes, culvert installation is a common part of driveway and drainage projects — see our Culvert Installation page."
      }
    ],
    relatedSlugs: ["culvert-installation", "grading", "trenching"]
  },

  // ---------------- DEMOLITION ----------------
  {
    slug: "demolition",
    name: "Demolition",
    navGroup: "Demolition & Cleanup",
    metaTitle: "Demolition Contractor Blue Ridge TX | Kickin K Services",
    metaDescription: "Structure demolition and debris removal in Blue Ridge and North Texas. Kickin K Services handles demo and haul-off for outbuildings, barns and more.",
    h1: "Demolition Contractor in Blue Ridge, TX",
    image: IMG.jcbSide,
    imageAlt: "Demolition equipment from Kickin K Services on a North Texas jobsite",
    intro: "Old barns, sheds, mobile homes and structures that have outlived their use take up space and, often, sit in the way of what a property owner actually wants to do with the land.",
    body: [
      {
        heading: "Demolition and debris handled together",
        paragraphs: [
          "We handle demolition of outbuildings, barns, sheds, old homes and other structures, along with removing the resulting debris. Rather than leaving you with a pile of material after the tear-down, we clear it off the property so the site is actually usable when we're done.",
          "Before demo starts, we look at what utilities may be connected, what materials are involved, and how equipment will access the structure."
        ]
      }
    ],
    includes: [
      "Structure demolition (barns, sheds, outbuildings)",
      "Concrete slab and foundation removal",
      "Debris hauling and disposal",
      "Site grading after demolition",
      "Utility awareness during demo"
    ],
    process: [
      "Site visit to assess the structure and access",
      "Confirm utility disconnects if applicable",
      "Demolish the structure",
      "Haul off debris",
      "Grade and clean the site"
    ],
    whyUs: "We handle demo and haul-off as one job, so you're not left managing a debris pile after the structure comes down.",
    pricingKey: "demolition",
    faqs: [
      {
        q: "Do you handle demolition and debris haul-off together?",
        a: "Yes, we typically handle both so the site is clean and usable when we're finished, not just cleared of the standing structure."
      },
      {
        q: "Can you demolish a structure with utilities still connected?",
        a: "Utilities generally need to be disconnected before demolition. We'll walk through what needs to happen before we schedule the work."
      }
    ],
    relatedSlugs: ["structure-removal", "debris-removal", "haul-off"]
  },

  // ---------------- STRUCTURE REMOVAL ----------------
  {
    slug: "structure-removal",
    name: "Structure Removal",
    navGroup: "Demolition & Cleanup",
    metaTitle: "Structure Removal North Texas | Kickin K Services",
    metaDescription: "Removal of barns, sheds, mobile homes and old structures from North Texas properties. Kickin K Services handles removal and site cleanup.",
    h1: "Structure Removal Services",
    image: IMG.jcbSide,
    imageAlt: "Structure removal work in progress by Kickin K Services",
    intro: "Sometimes it's one specific structure that needs to go — a collapsing shed, an old mobile home, a defunct barn — rather than a full demolition project.",
    body: [
      {
        heading: "Targeted removal of unwanted structures",
        paragraphs: [
          "We remove individual structures that have outlived their usefulness or are in the way of new plans for a property. That includes assessing the structure, safely taking it down or apart, and clearing the resulting material and debris from the site."
        ]
      }
    ],
    includes: [
      "Barn and shed removal",
      "Mobile home removal",
      "Fence and small structure removal",
      "Foundation and slab removal",
      "Site cleanup after removal"
    ],
    process: [
      "Assess the structure and site access",
      "Remove the structure",
      "Haul off resulting debris",
      "Grade the cleared area"
    ],
    whyUs: "We size the approach to the structure — a small shed doesn't need the same equipment or time as a barn, and we quote accordingly.",
    pricingKey: "demolition",
    faqs: [
      {
        q: "What's the difference between demolition and structure removal?",
        a: "They overlap significantly. We use \"structure removal\" for smaller, more targeted jobs and \"demolition\" for larger or more involved tear-downs, but both include removing the structure and cleaning up the site."
      }
    ],
    relatedSlugs: ["demolition", "debris-removal", "property-cleanup"]
  },

  // ---------------- DEBRIS REMOVAL ----------------
  {
    slug: "debris-removal",
    name: "Debris Removal",
    navGroup: "Demolition & Cleanup",
    metaTitle: "Debris Removal Blue Ridge TX | Kickin K Services",
    metaDescription: "Debris removal and haul-off for construction, land clearing and demolition projects in North Texas. Kickin K Services clears the site.",
    h1: "Debris Removal in North Texas",
    image: IMG.truck,
    imageAlt: "Kickin K Services trailer used for debris removal and haul-off",
    intro: "Construction debris, cleared brush, demolition material and general property junk all have to go somewhere — off the property, not just into a pile.",
    body: [
      {
        heading: "Clearing debris so the site is actually usable",
        paragraphs: [
          "We remove debris generated by our own land clearing, demolition and excavation work, and we also take standalone debris removal jobs for properties that just need material hauled off — old fencing, downed trees, construction leftovers, and general accumulated debris."
        ]
      }
    ],
    includes: [
      "Construction debris removal",
      "Land clearing debris haul-off",
      "Demolition debris removal",
      "General property debris cleanup",
      "Loading and hauling with trailer equipment"
    ],
    process: [
      "Assess debris volume and type",
      "Load and haul debris off-site",
      "Confirm the area is clear",
      "Grade if needed after removal"
    ],
    whyUs: "We run our own trailer and equipment for hauling, so debris removal doesn't depend on renting a dumpster or waiting on a separate hauler.",
    pricingKey: "haulOff",
    faqs: [
      {
        q: "Can you remove debris that another contractor left behind?",
        a: "Yes, we handle standalone debris removal jobs even when we weren't the ones who created the debris."
      }
    ],
    relatedSlugs: ["haul-off", "demolition", "property-cleanup"]
  },

  // ---------------- HAUL-OFF ----------------
  {
    slug: "haul-off",
    name: "Haul-Off Services",
    navGroup: "Demolition & Cleanup",
    metaTitle: "Haul-Off Services Blue Ridge TX | Kickin K Services",
    metaDescription: "Dirt, debris and material haul-off for North Texas properties. Kickin K Services hauls excess material off-site with trailer equipment.",
    h1: "Haul-Off Services",
    image: IMG.truck,
    imageAlt: "Kickin K Services gooseneck trailer used for haul-off services",
    intro: "Excess dirt, old material, brush, and construction leftovers don't disappear on their own. We haul it off so your property is clear when the job is done.",
    body: [
      {
        heading: "Getting material off the property",
        paragraphs: [
          "Haul-off is often the last step of an excavation, land clearing, or demolition job — but we also take it as a standalone service for property owners who just need material removed. We run our own trailer and truck, so hauling is built into how we work, not an extra coordination step."
        ]
      }
    ],
    includes: [
      "Excess dirt haul-off",
      "Brush and debris haul-off",
      "Demolition material haul-off",
      "General property material removal"
    ],
    process: [
      "Assess material type and volume",
      "Load material",
      "Haul off-site",
      "Confirm site is clear"
    ],
    whyUs: "Owning our own truck and trailer means haul-off doesn't slow a project down waiting on outside equipment.",
    pricingKey: "haulOff",
    faqs: [
      {
        q: "Do you haul away dirt left over from excavation?",
        a: "Yes, excess dirt haul-off is one of the most common services we provide alongside excavation and grading work."
      }
    ],
    relatedSlugs: ["debris-removal", "demolition", "property-cleanup"]
  },

  // ---------------- TRENCHING ----------------
  {
    slug: "trenching",
    name: "Trenching",
    navGroup: "Site Work",
    metaTitle: "Trenching Contractor Blue Ridge TX | Kickin K Services",
    metaDescription: "Utility and drainage trenching for North Texas properties. Kickin K Services digs trenches for water, electrical and drainage lines.",
    h1: "Trenching Services in North Texas",
    image: IMG.jcbSide,
    imageAlt: "Trenching work performed by Kickin K Services excavator",
    intro: "Water lines, electrical runs, drainage pipe — most of it goes underground, and getting it there means digging a clean, correctly sized trench without tearing up the rest of the property.",
    body: [
      {
        heading: "Trenching for utilities and drainage",
        paragraphs: [
          "We dig trenches for water lines, electrical conduit, drainage pipe and other underground utilities on residential and rural properties. Depth and width depend on what's going in the trench and any code requirements that apply to your project.",
          "We're mindful of existing utilities and will confirm locates before digging on any site where underground lines may already be present."
        ]
      }
    ],
    includes: [
      "Utility trenching (water, electrical, drainage)",
      "Trench backfill",
      "Drainage line trenching",
      "Rural property utility runs"
    ],
    process: [
      "Confirm trench requirements and utility locates",
      "Excavate the trench",
      "Coordinate with your utility/plumbing contractor for line placement",
      "Backfill and compact"
    ],
    whyUs: "Trenching looks simple until you hit an unmarked line or dig the wrong depth. We do it carefully, not just fast.",
    pricingKey: "sitework",
    faqs: [
      {
        q: "Do you call for utility locates before trenching?",
        a: "Yes, confirming existing utility locations is a standard part of any trenching job to avoid damaging existing lines."
      }
    ],
    relatedSlugs: ["culvert-installation", "drainage", "excavation"]
  },

  // ---------------- CULVERT INSTALLATION ----------------
  {
    slug: "culvert-installation",
    name: "Culvert Installation",
    navGroup: "Site Work",
    metaTitle: "Culvert Installation Blue Ridge TX | Kickin K Services",
    metaDescription: "Driveway and drainage culvert installation for North Texas properties. Kickin K Services installs culverts to manage water crossing driveways and roads.",
    h1: "Culvert Installation",
    image: IMG.jobsite,
    imageAlt: "Culvert and drainage installation work by Kickin K Services",
    intro: "Where a driveway or access road crosses a drainage path, a culvert keeps water moving underneath instead of washing out the surface on top.",
    body: [
      {
        heading: "Keeping driveways and drainage working together",
        paragraphs: [
          "We install culverts at driveway crossings and other points where water needs to pass under a road, driveway or berm. Getting the culvert size and placement right is what keeps it from washing out or backing up water during heavy rain — which North Texas gets its share of.",
        ]
      }
    ],
    includes: [
      "Culvert sizing and placement evaluation",
      "Trenching and culvert installation",
      "Driveway crossing culverts",
      "Backfill and grading around the culvert"
    ],
    process: [
      "Evaluate drainage flow and culvert needs",
      "Trench and place the culvert",
      "Backfill and compact around it",
      "Grade the surface"
    ],
    whyUs: "An undersized or poorly placed culvert fails during the next big rain. We size and place them to actually handle the water your property sees.",
    pricingKey: "sitework",
    faqs: [
      {
        q: "How do I know if my driveway needs a culvert?",
        a: "If your driveway crosses a ditch, low spot or natural drainage path, it likely needs one. We'll evaluate this during a site visit."
      }
    ],
    relatedSlugs: ["drainage", "driveways", "trenching"]
  },

  // ---------------- PROPERTY CLEANUP ----------------
  {
    slug: "property-cleanup",
    name: "Property Cleanup",
    navGroup: "Land Clearing",
    metaTitle: "Property Cleanup Blue Ridge TX | Kickin K Services",
    metaDescription: "General property cleanup for North Texas homeowners and landowners. Brush, debris and junk removal from Kickin K Services.",
    h1: "Property Cleanup Services",
    image: IMG.dozer,
    imageAlt: "Property cleanup work by Kickin K Services in North Texas",
    intro: "Some properties don't need major clearing or excavation — they just need cleaned up. Overgrown brush, old debris, junk piles and general neglect, handled in one pass.",
    body: [
      {
        heading: "General cleanup for overgrown or neglected properties",
        paragraphs: [
          "Property cleanup covers a wide range: clearing overgrowth, removing accumulated debris and junk, cutting back brush that's taken over, and generally getting a property back to a usable, presentable condition — whether you just bought it, inherited it, or it's simply gotten away from you over the years."
        ]
      }
    ],
    includes: [
      "Overgrowth and brush removal",
      "Junk and debris haul-off",
      "General grading touch-ups",
      "Fence line and perimeter cleanup"
    ],
    process: [
      "Walk the property and scope the cleanup",
      "Clear brush, debris and junk",
      "Haul off removed material",
      "Final grade and walk-through"
    ],
    whyUs: "We treat cleanup properties with the same equipment and attention as a major project — just scaled to what the property actually needs.",
    pricingKey: "landclearing",
    faqs: [
      {
        q: "I just bought a neglected property — where do you start?",
        a: "We start with a walk-through to see what's actually there, then scope a cleanup plan based on what needs to go and what can stay."
      }
    ],
    relatedSlugs: ["brush-clearing", "debris-removal", "acreage-improvement"]
  },

  // ---------------- ACREAGE IMPROVEMENT ----------------
  {
    slug: "acreage-improvement",
    name: "Acreage Improvement",
    navGroup: "Land Clearing",
    metaTitle: "Acreage Improvement North Texas | Kickin K Services",
    metaDescription: "Land and acreage improvement services for North Texas landowners — clearing, grading, drainage and access work from Kickin K Services.",
    h1: "Acreage Improvement Services",
    image: IMG.dozer,
    imageAlt: "Acreage improvement and land clearing by Kickin K Services",
    intro: "Turning raw or underused acreage into land that works for you — pasture, home sites, better access, usable outdoor space — usually takes a combination of clearing, grading and dirt work.",
    body: [
      {
        heading: "Improving what your acreage can do for you",
        paragraphs: [
          "We work with landowners on comprehensive acreage improvement projects that combine clearing, grading, drainage correction and access road work to make raw or underutilized land more usable — for building, grazing, recreation, or resale value.",
          "These projects are usually planned in phases based on priority and budget. We'll help you think through what to tackle first."
        ]
      }
    ],
    includes: [
      "Land clearing and brush removal",
      "Grading and drainage correction",
      "Access road and driveway work",
      "Pasture and building site preparation",
      "Multi-phase project planning"
    ],
    process: [
      "Full property walk and priority discussion",
      "Phase planning based on goals and budget",
      "Execute clearing, grading and access work",
      "Review results and plan next phases if applicable"
    ],
    whyUs: "We've worked full-property improvement projects, not just single-service jobs, so we can help plan the sequence that makes sense for your land.",
    pricingKey: "landclearing",
    faqs: [
      {
        q: "Can you help plan multi-phase acreage improvements?",
        a: "Yes, we regularly help landowners sequence larger projects — clearing first, then access, then building sites, for example — based on priorities and budget."
      }
    ],
    relatedSlugs: ["land-clearing", "ranch-farm-excavation", "grading"]
  },

  // ---------------- RANCH / FARM EXCAVATION ----------------
  {
    slug: "ranch-farm-excavation",
    name: "Ranch / Farm Excavation",
    navGroup: "Land Clearing",
    metaTitle: "Ranch & Farm Excavation North Texas | Kickin K Services",
    metaDescription: "Excavation and land services for ranches and farms in North Texas — ponds, access roads, pads and clearing from Kickin K Services.",
    h1: "Ranch & Farm Excavation Services",
    image: IMG.dozer,
    imageAlt: "Ranch and farm excavation equipment from Kickin K Services",
    intro: "Working ranches and farms have their own set of dirt work needs — stock ponds, equipment access, building pads for barns and shops, and clearing that fits around active operations.",
    body: [
      {
        heading: "Excavation work built around a working property",
        paragraphs: [
          "We handle excavation and land services for ranch and farm properties, including stock pond construction, access road work, barn and shop pad construction, land clearing for pasture, and general dirt work — scheduled around the fact that the property is still operating.",
        ]
      }
    ],
    includes: [
      "Stock pond excavation",
      "Barn and shop pad construction",
      "Ranch road and access work",
      "Pasture clearing",
      "General farm dirt work"
    ],
    process: [
      "Walk the property with the landowner",
      "Plan work around active operations",
      "Execute excavation, clearing or pad work",
      "Final walk-through"
    ],
    whyUs: "We understand ranch and farm properties are working land, not a blank job site — we plan around livestock, equipment and active use.",
    pricingKey: "landclearing",
    faqs: [
      {
        q: "Can you work around active livestock or farm operations?",
        a: "Yes, we plan scheduling and access around your operation — just let us know the constraints when you request an estimate."
      }
    ],
    relatedSlugs: ["pond-excavation", "building-pads", "acreage-improvement"]
  },

  // ---------------- COMMERCIAL EXCAVATION ----------------
  {
    slug: "commercial-excavation",
    name: "Commercial Excavation",
    navGroup: "Core Dirt Work",
    metaTitle: "Commercial Excavation Contractor North Texas | Kickin K Services",
    metaDescription: "Commercial site excavation and grading for North Texas businesses and developers. Kickin K Services handles commercial dirt work.",
    h1: "Commercial Excavation Contractor",
    image: IMG.jobsite,
    imageAlt: "Commercial excavation jobsite worked by Kickin K Services",
    intro: "Commercial sites bring their own scheduling pressure and scope — pad sites, utility work, and grading that needs to stay on a project timeline.",
    body: [
      {
        heading: "Excavation for commercial and small development sites",
        paragraphs: [
          "We take on commercial excavation and site work for smaller developments, commercial pad sites, and business properties throughout North Texas. That includes site clearing, excavation, grading and coordination with other trades on the project.",
        ]
      }
    ],
    includes: [
      "Commercial pad site excavation",
      "Site grading",
      "Utility trenching coordination",
      "Clearing for commercial development",
      "Timeline-driven project scheduling"
    ],
    process: [
      "Review project scope and timeline",
      "Coordinate with other trades/GC as needed",
      "Execute excavation and grading",
      "Meet project milestones"
    ],
    whyUs: "We understand commercial jobs run on a schedule other trades depend on, and we plan our work to keep the project moving.",
    pricingKey: "sitework",
    faqs: [
      {
        q: "Do you work on commercial projects with general contractors?",
        a: "Yes, we coordinate directly with GCs and other trades on commercial site work."
      }
    ],
    relatedSlugs: ["excavation", "site-preparation", "grading"]
  }
];
