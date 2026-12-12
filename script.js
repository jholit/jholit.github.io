"use strict";

// Contact composer: opens a draft in the visitor’s email application. No backend or automatic delivery.
const emailDialog = document.querySelector("#email-dialog");
const emailTrigger = document.querySelector(".email-trigger");
const emailClose = document.querySelector("#email-dialog .email-close");
const emailForm = document.querySelector(".email-form");
const emailExpand = document.querySelector(".email-expand");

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

  emailExpand?.addEventListener("click", () => {
    const expanded = emailDialog.classList.toggle("is-expanded");
    emailExpand.setAttribute("aria-pressed", String(expanded));
    emailExpand.setAttribute("aria-label", expanded ? "Restore email form size" : "Expand email form");
    emailExpand.title = expanded ? "Restore email form size" : "Expand email form";
  });

  emailForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(emailForm);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const status = emailForm.querySelector(".email-status");
    if (!name || !email || !subject || !message) {
      status.textContent = "Please enter your name, email address, subject and message.";
      return;
    }
    const body = [message, "", "From: " + name, "Reply email: " + email, ...(company ? ["Organization: " + company] : [])].join("\r\n");
    const recipient = emailForm.getAttribute("action");
    const draft = recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "If your email application does not open, copy your message and use the address above.";
    window.location.href = draft;
  });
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
