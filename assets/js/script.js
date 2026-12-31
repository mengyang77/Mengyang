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
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if ((this.dataset.target || this.innerHTML.toLowerCase()) === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}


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
