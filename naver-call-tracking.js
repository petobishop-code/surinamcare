(function () {
  "use strict";

  window.wcs_add = window.wcs_add || {};
  window.wcs_add.wa = "s_1e2d4a42fc22";
  var ready = false;
  var pending = 0;

  function sendLead() {
    try {
      window.wcs.trans({ type: "lead" });
    } catch (_) {
      // Tracking must never interrupt the phone link.
    }
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    var link = target && target.closest ? target.closest('a[href^="tel:" i]') : null;
    if (!link) return;
    if (ready) sendLead();
    else pending += 1;
  }, true);

  function initialize() {
    if (!window.wcs || typeof window.wcs.trans !== "function") return;
    try {
      window.wcs.inflow("surinamcare.kr");
      window.wcs_do();
      ready = true;
      while (pending > 0) {
        pending -= 1;
        sendLead();
      }
    } catch (_) {
      // A blocked analytics request must not affect site navigation.
    }
  }

  if (window.wcs) {
    initialize();
  } else {
    var script = document.createElement("script");
    script.src = "https://wcs.naver.net/wcslog.js";
    script.async = true;
    script.onload = initialize;
    document.head.appendChild(script);
  }
}());
