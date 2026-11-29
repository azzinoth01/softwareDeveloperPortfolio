// Small helpers for the portfolio: mobile menu, trailer and screenshot lightbox.
(function () {
  "use strict";

  // Mobile menu -------------------------------------------------------------
  var toggle = document.querySelector(".navToggle");
  var nav = document.getElementById("siteNav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Trailer: the YouTube player is only loaded after a click -----------------
  var videoButtons = document.querySelectorAll(".video__frame");

  Array.prototype.forEach.call(videoButtons, function (button) {
    button.addEventListener("click", function () {
      if (button.classList.contains("is-playing")) {
        return;
      }

      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(button.getAttribute("data-video-id")) + "?autoplay=1";
      frame.title = button.getAttribute("data-video-title") || "";
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";

      button.innerHTML = "";
      button.appendChild(frame);
      button.classList.add("is-playing");
    });
  });

  // Screenshot lightbox ------------------------------------------------------
  var items = document.querySelectorAll(".gallery__item");
  var lightbox = document.querySelector(".lightbox");

  if (items.length && lightbox) {
    var image = lightbox.querySelector(".lightbox__image");
    var closeButton = lightbox.querySelector(".lightbox__close");
    var previousButton = lightbox.querySelector(".lightbox__prev");
    var nextButton = lightbox.querySelector(".lightbox__next");
    var current = 0;
    var lastFocus = null;

    var show = function (index) {
      current = (index + items.length) % items.length;
      var thumbnail = items[current].querySelector("img");
      image.src = items[current].getAttribute("href");
      image.alt = thumbnail ? thumbnail.alt : "";
    };

    var open = function (index) {
      lastFocus = document.activeElement;
      show(index);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeButton.focus();
    };

    var close = function () {
      lightbox.hidden = true;
      image.src = "";
      document.body.style.overflow = "";
      if (lastFocus) {
        lastFocus.focus();
      }
    };

    Array.prototype.forEach.call(items, function (item, index) {
      item.addEventListener("click", function (event) {
        event.preventDefault();
        open(index);
      });
    });

    closeButton.addEventListener("click", close);
    previousButton.addEventListener("click", function () { show(current - 1); });
    nextButton.addEventListener("click", function () { show(current + 1); });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        close();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) {
        return;
      }
      if (event.key === "Escape") { close(); }
      if (event.key === "ArrowLeft") { show(current - 1); }
      if (event.key === "ArrowRight") { show(current + 1); }
    });
  }
})();
