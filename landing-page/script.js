/* Small extras for the landing page.
   Everything here is optional: the page still reads fine with JavaScript off. */

(function () {
  "use strict";

  /* ---- 1. Phone menu ---- */
  var menuBtn = document.getElementById("menuBtn");
  var siteNav = document.getElementById("siteNav");

  if (menuBtn && siteNav) {
    menuBtn.addEventListener("click", function () {
      var open = siteNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close the menu after tapping a link.
    siteNav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        siteNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- 2. Floating button that follows the reader ---- */
  var sticky = document.getElementById("stickyCta");
  var hero = document.querySelector(".hero");
  var footer = document.querySelector(".site-footer");

  function updateSticky() {
    if (!sticky || !hero) return;

    var pastHero = window.scrollY > hero.offsetHeight - 120;

    // Hide it again when the footer is on screen, so it never covers the end.
    var footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
    var footerVisible = footerTop < window.innerHeight - 40;

    if (pastHero) {
      sticky.hidden = false;
      sticky.classList.toggle("hide", footerVisible);
    } else {
      sticky.hidden = true;
    }
  }

  window.addEventListener("scroll", updateSticky, { passive: true });
  window.addEventListener("resize", updateSticky);
  updateSticky();

  /* ---- 3. The video box ---- */
  var videoBox = document.getElementById("videoBox");
  var videoLabel = document.getElementById("videoLabel");

  if (videoBox && videoLabel) {
    function openVideo() {
      videoLabel.textContent = "The video will go here. Coming soon.";
    }
    videoBox.addEventListener("click", openVideo);
    videoBox.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openVideo();
      }
    });
  }

  /* ---- 4. Only one FAQ answer open at a time ---- */
  var faqItems = document.querySelectorAll(".faq details");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
