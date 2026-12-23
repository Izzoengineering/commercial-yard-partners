/* Commercial Yard Partners — site behavior */
(function () {
  "use strict";

  /* ---- Contact email: single source of truth (meta tag in index.html) ---- */
  var emailMeta = document.querySelector('meta[name="cyp-contact-email"]');
  var contactEmail = emailMeta ? emailMeta.getAttribute("content").trim() : "";
  if (contactEmail) {
    document.querySelectorAll(".js-email").forEach(function (el) {
      el.setAttribute("href", "mailto:" + contactEmail);
      el.textContent = contactEmail;
    });
    var intake = document.getElementById("intake-form");
    if (intake) intake.setAttribute("action", "https://formsubmit.co/" + contactEmail);
  }

  /* ---- Income estimator ---- */
  var spots = document.getElementById("spots");
  if (!spots) return;

  var spotsOut = document.getElementById("spots-out");
  var monthlyEl = document.getElementById("monthly-range");
  var annualEl = document.getElementById("annual-range");
  var detailEl = document.getElementById("rate-detail");

  /* Per-spot monthly rate ranges (low, high) in USD, by lot condition and corridor. */
  var RATES = {
    gravel: { interstate: [170, 220], secondary: [140, 180] },
    paved:  { interstate: [200, 260], secondary: [170, 220] },
    fenced: { interstate: [260, 320], secondary: [220, 270] }
  };

  var CONDITION_LABELS = {
    gravel: "Gravel / Unpaved",
    paved: "Paved / Striped",
    fenced: "Fenced + Gated + Lit"
  };
  var CORRIDOR_LABELS = {
    interstate: "Near Major Interstate",
    secondary: "Secondary / Industrial Area"
  };

  function checked(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }

  function money(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  function current() {
    var n = parseInt(spots.value, 10) || 15;
    var condition = checked("condition") || "gravel";
    var corridor = checked("corridor") || "interstate";
    var rate = RATES[condition][corridor];
    return { spots: n, condition: condition, corridor: corridor, low: rate[0], high: rate[1] };
  }

  function fillTrack() {
    var min = parseInt(spots.min, 10), max = parseInt(spots.max, 10);
    var pct = ((spots.value - min) / (max - min)) * 100;
    spots.style.background =
      "linear-gradient(to right, #D97706 0%, #D97706 " + pct + "%, #E2E8F0 " + pct + "%, #E2E8F0 100%)";
  }

  function update() {
    var c = current();
    spotsOut.textContent = c.spots;
    monthlyEl.textContent = money(c.spots * c.low) + " – " + money(c.spots * c.high);
    annualEl.textContent = money(c.spots * c.low * 12) + " – " + money(c.spots * c.high * 12);
    detailEl.textContent =
      c.spots + " spots × about " + money(c.low) + "–" + money(c.high) + " per spot per month.";
    fillTrack();
  }

  spots.addEventListener("input", update);
  document.querySelectorAll('#estimator-form input[type="radio"]').forEach(function (r) {
    r.addEventListener("change", update);
  });
  var estForm = document.getElementById("estimator-form");
  if (estForm) estForm.addEventListener("submit", function (e) { e.preventDefault(); });
  update();

  /* ---- Estimator CTA: pre-fill intake form and scroll to it ---- */
  var cta = document.getElementById("eval-cta");
  if (cta) {
    cta.addEventListener("click", function () {
      var c = current();
      var openSpots = document.getElementById("open-spots");
      var notes = document.getElementById("notes");
      if (openSpots) openSpots.value = c.spots;
      if (notes) {
        var summary =
          "From income estimator: " + c.spots + " open spots; lot condition: " +
          CONDITION_LABELS[c.condition] + "; location: " + CORRIDOR_LABELS[c.corridor] + ".";
        if (!notes.value.trim() || notes.value.indexOf("From income estimator:") === 0) {
          notes.value = summary;
        }
      }
      /* Pre-check matching lot features */
      var featureMap = { gravel: ["Gravel"], paved: ["Paved"], fenced: ["Fenced", "Gated", "Lit"] };
      (featureMap[c.condition] || []).forEach(function (f) {
        var cb = document.querySelector('input[name="Lot Features[]"][value="' + f + '"]');
        if (cb) cb.checked = true;
      });

      var target = document.getElementById("check-yard");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      var nameField = document.getElementById("full-name");
      if (nameField) setTimeout(function () { nameField.focus({ preventScroll: true }); }, 600);
    });
  }
})();
