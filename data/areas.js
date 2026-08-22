// ============================================================
// SERVICE AREAS — EDITABLE CONFIGURATION
// Only cities listed here get a published service-area page and
// appear in "we serve" claims sitewide. Do not add a city until
// the business has confirmed it's an active service area.
// ============================================================

module.exports = {
  primary: "Blue Ridge",
  region: "Collin County & North Texas",
  // Home base gets the deepest content. Additional cities are
  // genuine nearby communities in Collin County / North Texas —
  // confirm with the owner before expanding this list further.
  areas: [
    {
      slug: "blue-ridge-tx",
      city: "Blue Ridge",
      state: "TX",
      isPrimary: true,
      blurb: "Blue Ridge is home base for Kickin K Services. We're on rural and acreage properties throughout the area regularly for excavation, pond and land clearing work.",
      localNotes: "Blue Ridge and the surrounding area is largely rural acreage and working farm/ranch land, which means a lot of our work here is pond construction, land clearing, and access road and driveway work for properties that don't sit on a city utility grid."
    },
    {
      slug: "mckinney-tx",
      city: "McKinney",
      state: "TX",
      blurb: "We serve McKinney and the surrounding growth corridor for excavation, site prep and grading work on residential and small commercial properties.",
      localNotes: "McKinney's rapid growth means a steady mix of new construction site prep and established-property drainage and grading work."
    },
    {
      slug: "princeton-tx",
      city: "Princeton",
      state: "TX",
      blurb: "Princeton and the surrounding area see a mix of new-build site preparation and rural land clearing — both squarely in our wheelhouse.",
      localNotes: "Princeton's mix of new development and outlying rural acreage means both building pad work and traditional land-clearing jobs."
    },
    {
      slug: "farmersville-tx",
      city: "Farmersville",
      state: "TX",
      blurb: "Farmersville's rural character makes it a natural fit for our pond, land clearing and ranch excavation services.",
      localNotes: "Close to Blue Ridge with a similar mix of farm and ranch properties — pond and acreage work are common here."
    },
    {
      slug: "melissa-tx",
      city: "Melissa",
      state: "TX",
      blurb: "We work with Melissa homeowners and landowners on grading, driveways and site preparation.",
      localNotes: "A growing residential base alongside remaining rural properties on the edges of town."
    },
    {
      slug: "anna-tx",
      city: "Anna",
      state: "TX",
      blurb: "Anna area properties call on us for driveway construction, grading and general dirt work.",
      localNotes: "New residential growth combined with outlying acreage properties."
    },
    {
      slug: "fairview-tx",
      city: "Fairview",
      state: "TX",
      blurb: "We serve Fairview for excavation, grading and drainage work on residential and estate-sized properties.",
      localNotes: "Larger residential lots in Fairview often need drainage and grading attention that smaller suburban lots don't."
    },
    {
      slug: "collin-county-tx",
      city: "Collin County",
      state: "TX",
      isRegional: true,
      blurb: "Kickin K Services covers excavation, land clearing and pond work across Collin County — from Blue Ridge to the surrounding communities.",
      localNotes: "Collin County spans dense suburban growth and open rural acreage, and we work both ends of that spectrum."
    }
  ]
};
