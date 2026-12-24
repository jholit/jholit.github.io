"use strict";

(() => {
  const dialog = document.querySelector("#email-dialog");
  const trigger = document.querySelector(".email-trigger");
  const closeButton = dialog.querySelector(".email-close");
  const form = dialog.querySelector("form");
  const status = form.querySelector(".email-status");
  const address = dialog.querySelector("#email-recipient-address");
  const copyButton = dialog.querySelector(".email-copy");
  const copyStatus = dialog.querySelector(".email-copy-status");

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address.value);
      copyStatus.textContent = "Copied!";
    } catch {
      address.focus();
      address.select();
      try {
        if (document.execCommand("copy")) {
          copyStatus.textContent = "Copied!";
          return;
        }
      } catch {}
      copyStatus.textContent = "Address selected. Copy it using your device’s copy command.";
    }
  });

  trigger.addEventListener("click", () => {
    if (!dialog.open) dialog.showModal();
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }));

  // Dismiss only when both the pointer press and release occur on the backdrop.
  let pressedBackdrop = false;
  function isBackdrop(event) {
    if (event.target !== dialog) return false;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    return event.clientX < left || event.clientX > right ||
      event.clientY < top || event.clientY > bottom;
  }

  dialog.addEventListener("pointerdown", event => {
    pressedBackdrop = isBackdrop(event);
  });
  dialog.addEventListener("pointercancel", () => {
    pressedBackdrop = false;
  });
  dialog.addEventListener("click", event => {
    if (pressedBackdrop && isBackdrop(event)) dialog.close();
    pressedBackdrop = false;
  });

  // Build a draft; the visitor reviews and sends it in their own email app.
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const field = name => String(data.get(name) ?? "").trim();
    const [name, email, company, subject, message] =
      ["name", "email", "company", "subject", "message"].map(field);

    if (!name || !email || !subject || !message) {
      status.textContent = "Please enter your name, email address, subject and message.";
      return;
    }

    const lines = [message, "", `From: ${name}`, `Reply email: ${email}`];
    if (company) lines.push(`Organization: ${company}`);
    const body = lines.join("\n").replace(/\r?\n/g, "\r\n");
    const recipient = form.getAttribute("action");

    status.textContent = "Review and send the draft in your email app.";
    window.location.href = `${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
