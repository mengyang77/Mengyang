'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    const key = link.dataset.target || link.innerHTML.toLowerCase();

    pages.forEach(function (page) {
      page.classList.toggle("active", page.dataset.page === key);
    });

    navigationLinks.forEach(function (l) {
      l.classList.toggle("active", l === link);
    });

    window.scrollTo(0, 0);
  });
});



// publications filter
const pubFilterBtns = document.querySelectorAll("[data-pub-filter]");
const pubItems = document.querySelectorAll("[data-pub-tags]");

pubFilterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const key = this.dataset.pubFilter;
    pubFilterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
    pubItems.forEach(function (item) {
      const match = key === "all" || item.dataset.pubTags.split(" ").includes(key);
      item.style.display = match ? "" : "none";
    });
  });
});


// publication abstract toggle
document.querySelectorAll("[data-abstract-toggle]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const box = this.closest(".pub-body").querySelector(".pub-abstract");
    const open = this.getAttribute("aria-expanded") === "true";
    this.setAttribute("aria-expanded", String(!open));
    box.hidden = open;
  });
});


// photo lightbox
(function () {
  const thumbs = document.querySelectorAll("[data-lightbox]");
  if (!thumbs.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.innerHTML = "<img alt=''>";
  document.body.appendChild(box);
  const big = box.querySelector("img");

  const close = function () { box.hidden = true; };

  thumbs.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      big.src = a.getAttribute("href");
      big.alt = a.getAttribute("aria-label") || "";
      box.hidden = false;
    });
  });

  box.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
