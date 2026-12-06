"use strict";

// Visual contact prototype. No email service or network request is configured.
const emailDialog = document.querySelector("#email-dialog");
const emailTrigger = document.querySelector(".email-trigger");
const emailClose = document.querySelector("#email-dialog .email-close");
const emailForm = document.querySelector(".email-form");

if (emailDialog && emailTrigger && emailClose && emailForm) {
  emailTrigger.addEventListener("click", () => {
    if (emailDialog.open) return;
    emailDialog.showModal();
    document.documentElement.classList.add("email-dialog-open");
  });

  emailClose.addEventListener("click", () => emailDialog.close());

  // Native dialog provides Escape dismissal and keeps keyboard focus inside.
  emailDialog.addEventListener("close", () => {
    document.documentElement.classList.remove("email-dialog-open");
    emailTrigger.focus({ preventScroll: true });
  });

  enableBackdropDismissal(emailDialog);

  // Keep entered text in the panel; never navigate or imply delivery.
  emailForm.addEventListener("submit", (event) => event.preventDefault());
}

// Shared dismissal behavior for native dialogs.
function enableBackdropDismissal(dialog) {
  let startedOnBackdrop = false;
  const outsidePanel = (event) => {
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
  };
  dialog.addEventListener("pointerdown", (event) => {
    startedOnBackdrop = event.target === dialog && outsidePanel(event);
  });
  dialog.addEventListener("click", (event) => {
    if (startedOnBackdrop && event.target === dialog && outsidePanel(event)) {
      dialog.close();
    }
    startedOnBackdrop = false;
  });
}

// Project actions. Set data-project-url on a button when its page exists.
// Until then, show a project-specific notice rather than a broken link.
const projectDialog = document.querySelector("#project-dialog");
const projectTitle = document.querySelector("#project-dialog-title");
const projectClose = document.querySelector(".project-close");
let activeProjectButton = null;

if (projectDialog && projectTitle && projectClose) {
  document.querySelectorAll(".project-button").forEach((button) => {
    button.addEventListener("click", () => {
      const destination = button.dataset.projectUrl?.trim();
      if (destination) {
        window.location.assign(destination);
        return;
      }
      if (projectDialog.open) return;
      activeProjectButton = button;
      projectTitle.textContent = button.dataset.project;
      projectDialog.showModal();
      document.documentElement.classList.add("project-dialog-open");
    });
  });

  projectClose.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("close", () => {
    document.documentElement.classList.remove("project-dialog-open");
    activeProjectButton?.focus({ preventScroll: true });
    activeProjectButton = null;
  });
  enableBackdropDismissal(projectDialog);
}

const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

if (motionAllowed && "IntersectionObserver" in window) {
  // Keep the original text nodes and whitespace in reading order. Wrapping
  // individual words lets CSS reveal them without changing the document copy.
  for (const section of document.querySelectorAll(".hero, .about")) {
    let wordIndex = 0;
    for (const paragraph of section.querySelectorAll(".word-reveal")) {
      const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      while (walker.nextNode()) textNodes.push(walker.currentNode);

      for (const node of textNodes) {
        const fragment = document.createDocumentFragment();
        for (const part of node.textContent.match(/\s+|\S+/gu) ?? []) {
          if (/^\s+$/u.test(part)) {
            fragment.append(document.createTextNode(part));
          } else {
            const word = document.createElement("span");
            word.className = "word";
            word.style.setProperty("--word-delay", `${wordIndex * 30}ms`);
            word.textContent = part;
            fragment.append(word);
            wordIndex += 1;
          }
        }
        node.replaceWith(fragment);
      }
    }
  }

  document.documentElement.classList.add("js-motion");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const section = entry.target;
      section.querySelector(".reveal-heading").classList.add("is-visible");
      window.setTimeout(() => section.classList.add("words-started"), 1250);
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".hero, .about").forEach((section) => observer.observe(section));
}
