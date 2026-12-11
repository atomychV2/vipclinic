(function () {
  var STORAGE_KEY = "vipclinic_cookie_consent";
  var banner = document.querySelector(".cookie-banner");
  if (!banner) return;

  try {
    if (localStorage.getItem(STORAGE_KEY) === "1") return;
  } catch (e) {}

  banner.classList.add("is-visible");

  var acceptButton = banner.querySelector(".cookie-banner__btn");
  if (acceptButton) {
    acceptButton.addEventListener("click", function () {
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch (e) {}
      banner.classList.remove("is-visible");
    });
  }

  var closeButton = banner.querySelector(".cookie-banner__close");
  if (closeButton) {
    closeButton.addEventListener("click", function () {
      banner.classList.remove("is-visible");
    });
  }
})();
