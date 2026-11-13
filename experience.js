// Keeps "years of experience" current: counts from the Ecosmob joining date to today.
(function () {
  var start = new Date(2023, 5, 21); // 21 Jun 2023
  var now = new Date();
  var months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months--;
  var y = Math.floor(months / 12), m = months % 12;
  var text = y + (y === 1 ? " yr" : " yrs") + (m ? " " + m + (m === 1 ? " mo" : " mos") : "");
  document.querySelectorAll(".exp-text").forEach(function (el) { el.textContent = text; });
  document.querySelectorAll(".exp-years").forEach(function (el) { el.textContent = y + "+ yrs"; });
})();
