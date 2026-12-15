"use strict";

// The visitor reviews and sends the draft in their own email app.
const emailDialog = document.querySelector("#email-dialog");
const emailTrigger = document.querySelector(".email-trigger");
const emailClose = emailDialog.querySelector(".email-close");
const emailForm = emailDialog.querySelector("form");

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

emailForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(emailForm);
  const field = (name) => data.get(name).trim();
  const name = field("name");
  const email = field("email");
  const company = field("company");
  const subject = field("subject");
  const message = field("message");
  const status = emailForm.querySelector(".email-status");
  if (!name || !email || !subject || !message) {
    status.textContent = "Please enter your name, email address, subject and message.";
    return;
  }
  const lines = [message, "", "From: " + name, "Reply email: " + email];
  if (company) lines.push("Organization: " + company);
  const body = lines.join("\n").replace(/\r?\n/g, "\r\n");
  const recipient = emailForm.getAttribute("action");
  const draft = recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  status.textContent = "Add the recipient’s address in your email app before sending.";
  window.location.href = draft;
});

// A drag that starts inside the dialog must not dismiss it on release.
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
