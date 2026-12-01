"use strict";

const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

if (motionAllowed && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

// These are the only three navigation items. The panels keep the homepage
// usable while the writing samples, blog and contact details are prepared.
const panelCopy = {
  writings: { title: "Writings", message: "Writing samples are coming soon." },
  blog: { title: "Blog", message: "Blog entries are coming soon." },
  contact: { title: "Contact", message: "Contact details are coming soon." },
};

const dialog = document.querySelector(".info-dialog");
const closeButton = document.querySelector(".dialog-close");

document.querySelectorAll("[data-panel]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const panel = panelCopy[link.dataset.panel];
    document.querySelector("#dialog-title").textContent = panel.title;
    document.querySelector("#dialog-message").textContent = panel.message;
    dialog.showModal();
  });
});

closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
