/* ------------------------------------------------------------------
   ONE PLACE TO CHANGE AT LAUNCH
   When Our Euchre is live, paste the App Store link between the quotes:
     appStoreURL: "https://apps.apple.com/app/id6842984771"
   Every "Coming soon" button on the site turns into "Download on the
   App Store" and links there. Leave it empty until then.
------------------------------------------------------------------- */
window.OUR_EUCHRE = {
  appStoreURL: ""
};

/* No analytics, no cookies, no network calls. This only updates buttons. */
(function () {
  var url = (window.OUR_EUCHRE.appStoreURL || "").trim();
  if (!url) return;
  document.querySelectorAll("[data-store]").forEach(function (el) {
    el.setAttribute("href", url);
    el.removeAttribute("aria-disabled");
    el.classList.remove("is-soon");
    var small = el.querySelector("small");
    if (small) small.textContent = "Download on the";
    else el.textContent = "Download";
  });
})();
