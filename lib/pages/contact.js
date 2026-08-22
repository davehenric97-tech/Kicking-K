const site = require("../../data/site");
const { renderPage } = require("../layout");
const { bgImageUrl, breadcrumbsHtml } = require("../helpers");

var PROJECT_TYPES = ["Excavation", "Land Clearing", "Pond", "Grading", "Dirt Work", "Building Pad", "Driveway", "Demolition", "Haul-Off", "Drainage", "Other"];

function build() {
  var typeButtons = PROJECT_TYPES.map(function (t) {
    return `<button type="button" class="choice-btn" data-project-type="${t}">${t}</button>`;
  }).join("");

  var body = `
<section class="page-hero" style="min-height:auto;padding:56px 0 36px;background-image:url('${bgImageUrl("jcb-150x-excavator-side", 1920)}')">
  <div class="container">
    ${breadcrumbsHtml([{ label: "Home", href: "/" }, { label: "Contact / Free Estimate" }])}
    <h1>Get a Free Estimate</h1>
    <p class="lede">Tell us about the property and what you're planning. A few quick steps — no huge form up front.</p>
  </div>
</section>

<section class="bg-off">
  <div class="container" style="max-width:720px;">
    <div class="form-card">
      <div class="form-progress">
        <div class="step active"></div><div class="step"></div><div class="step"></div><div class="step"></div>
      </div>

      <form id="estimateForm" data-estimate-form novel="false" enctype="multipart/form-data">
        <input type="hidden" name="project_type">
        <input type="hidden" name="project_size">

        <!-- STEP 1 -->
        <div class="form-step active">
          <div class="form-step-label">Step 1 of 4 — Project</div>
          <h2 style="margin-bottom:16px;">What can we help you with?</h2>
          <div class="choice-grid">${typeButtons}</div>
          <p class="hint" data-error-project style="display:none;color:var(--red);">Please choose a project type.</p>
          <div class="form-nav" style="justify-content:flex-end;">
            <button type="button" class="btn btn-red" data-step-next>Next →</button>
          </div>
        </div>

        <!-- STEP 2 -->
        <div class="form-step">
          <div class="form-step-label">Step 2 of 4 — Project Size</div>
          <h2 style="margin-bottom:16px;">About how big is the <span data-size-project-label>project</span>?</h2>
          <div class="choice-grid" data-size-options></div>
          <p class="hint" data-error-size style="display:none;color:var(--red);">Please choose an approximate size.</p>
          <div class="form-nav">
            <button type="button" class="btn btn-dark-outline" data-step-prev>← Back</button>
            <button type="button" class="btn btn-red" data-step-next>Next →</button>
          </div>
        </div>

        <!-- STEP 3 -->
        <div class="form-step">
          <div class="form-step-label">Step 3 of 4 — Property</div>
          <h2 style="margin-bottom:16px;">Tell us about the property</h2>
          <div class="form-row">
            <label for="zip">Property ZIP Code</label>
            <input type="text" id="zip" name="zip_code" inputmode="numeric" pattern="[0-9]{5}" required>
            <div class="error">Please enter a valid ZIP code.</div>
          </div>
          <div class="form-row">
            <label>Property Type</label>
            <div class="radio-row">
              <label><input type="radio" name="property_type" value="Residential" required> Residential</label>
              <label><input type="radio" name="property_type" value="Commercial"> Commercial</label>
              <label><input type="radio" name="property_type" value="Farm"> Farm</label>
              <label><input type="radio" name="property_type" value="Ranch"> Ranch</label>
              <label><input type="radio" name="property_type" value="Other"> Other</label>
            </div>
          </div>
          <div class="form-row">
            <label>Is equipment access available?</label>
            <div class="radio-row">
              <label><input type="radio" name="equipment_access" value="Yes" required> Yes</label>
              <label><input type="radio" name="equipment_access" value="No"> No</label>
              <label><input type="radio" name="equipment_access" value="Not sure"> Not sure</label>
            </div>
          </div>
          <div class="form-row">
            <label for="description">Project Description (optional)</label>
            <textarea id="description" name="description" rows="4" placeholder="Anything else that would help us understand the project"></textarea>
          </div>
          <div class="form-row">
            <label for="photos">Upload Photos (optional)</label>
            <input type="file" id="photos" name="photos" accept="image/*" multiple style="display:none;">
            <div class="upload-drop" id="uploadDropZone">Tap to add photos of the property or project</div>
            <div class="upload-list" data-upload-list></div>
          </div>
          <div class="form-nav">
            <button type="button" class="btn btn-dark-outline" data-step-prev>← Back</button>
            <button type="button" class="btn btn-red" data-step-next>Next →</button>
          </div>
        </div>

        <!-- STEP 4 -->
        <div class="form-step">
          <div class="form-step-label">Step 4 of 4 — Contact</div>
          <h2 style="margin-bottom:16px;">How can we reach you?</h2>
          <div class="form-row">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" required>
            <div class="error">Please enter your name.</div>
          </div>
          <div class="form-row">
            <label for="phone">Phone</label>
            <input type="tel" id="phone" name="phone" required>
            <div class="error">Please enter a phone number.</div>
          </div>
          <div class="form-row">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required>
            <div class="error">Please enter a valid email.</div>
          </div>
          <div class="form-row">
            <label>Preferred Contact Method</label>
            <div class="radio-row">
              <label><input type="radio" name="preferred_contact" value="Call" required> Call</label>
              <label><input type="radio" name="preferred_contact" value="Text"> Text</label>
              <label><input type="radio" name="preferred_contact" value="Email"> Email</label>
            </div>
          </div>
          <div class="form-error-banner">Something went wrong sending your request. Please call us at ${site.phone} or try again.</div>
          <div class="form-nav">
            <button type="button" class="btn btn-dark-outline" data-step-prev>← Back</button>
            <button type="submit" class="btn btn-red" data-step-submit>Get My Estimate</button>
          </div>
        </div>
      </form>

      <div class="form-success">
        <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/></svg>
        <h2>Thanks — We've Got It</h2>
        <p class="lede" style="margin:0 auto;">We've received your project information. A member of Kickin K Services will contact you to discuss the property and provide a more accurate estimate.</p>
        <p><a class="btn btn-dark-outline" href="/">Back to Home</a></p>
      </div>
    </div>

    <p style="text-align:center;margin-top:24px;color:var(--gray-500);font-size:.9rem;">
      Prefer to talk now? Call <a href="${site.phoneHref}" data-loc="contact_page">${site.phone}</a> or email <a href="mailto:${site.email}" data-loc="contact_page">${site.email}</a>.
    </p>
  </div>
</section>
`;

  var extraScripts = `<script>
document.addEventListener("DOMContentLoaded", function(){
  var dz = document.getElementById("uploadDropZone");
  var input = document.getElementById("photos");
  if (dz && input) { dz.addEventListener("click", function(){ input.click(); }); }
});
</script>`;

  return [{
    url: "/contact/",
    html: renderPage({
      title: "Get a Free Estimate | Kickin K Services",
      description: "Request a free, no-obligation estimate from Kickin K Services for excavation, land clearing, ponds, grading, driveways, demolition and more in North Texas.",
      canonical: site.domain + "/contact/",
      bodyHtml: body,
      extraScripts: extraScripts
    })
  }];
}

module.exports = build;
