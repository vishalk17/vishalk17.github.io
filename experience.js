// Keeps "years of experience" current: counts from the Ecosmob joining date to today.
(function () {
  // Counted by month and year only (day ignored): Jun 2023 -> Dec 2026 = 42 months
  var start = new Date(2023, 5, 1); // Jun 2023
  var now = new Date();
  var months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  var y = Math.floor(months / 12), m = months % 12;
  var text = y + (y === 1 ? " yr" : " yrs") + (m ? " " + m + (m === 1 ? " mo" : " mos") : "");
  document.querySelectorAll(".exp-text").forEach(function (el) { el.textContent = text; });
  document.querySelectorAll(".exp-years").forEach(function (el) { el.textContent = y + "+ yrs"; });
  // Decimal years, rounded to the nearest tenth (off by at most ~18 days): 42 mos -> "3.5+", 43 mos -> "3.6+"
  var tenths = Math.round(months * 10 / 12);
  var decimal = (tenths % 10 ? (tenths / 10).toFixed(1) : String(tenths / 10)) + "+";
  document.querySelectorAll(".exp-decimal").forEach(function (el) { el.innerHTML = decimal + "<small>yrs</small>"; });
  document.querySelectorAll(".exp-decimal-text").forEach(function (el) { el.textContent = decimal; });
})();
