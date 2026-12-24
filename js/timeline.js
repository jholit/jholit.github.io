"use strict";

(() => {
  const search = document.getElementById("event-search");
  const status = document.getElementById("search-status");
  const viewport = document.getElementById("timeline");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const events = [...document.querySelectorAll(".timeline-event")].map(element => {
    const card = element.querySelector(".event-card");
    const year = element.dataset.year;
    return {
      element,
      marker: element.querySelector(".event-marker"),
      card,
      searchText: `${card.textContent} ${year} ${year.replace(/\s/g, "")}`.toLowerCase()
    };
  });

  const CARD_DELAY = 5000;
  const HOVER_DELAY = 8000;
  const CLOSE_DELAY = 350; // Matches the event-card CSS transition.
  let matched = events;
  let active = null;
  let pending = null;
  let advanceTimer;
  let revealTimer;

  function cancelAdvance() {
    clearTimeout(advanceTimer);
  }

  function cancelReveal() {
    clearTimeout(revealTimer);
    pending = null;
  }

  function setActive(event, enabled) {
    event.element.classList.toggle("is-active", enabled);
    event.marker.setAttribute("aria-expanded", String(enabled));
    event.card.setAttribute("aria-hidden", String(!enabled));
    event.card.inert = !enabled;
    if (event.card.matches("a")) event.card.tabIndex = enabled ? 0 : -1;
  }

  function keepVisible(event) {
    const card = event.card.getBoundingClientRect();
    const view = viewport.getBoundingClientRect();
    const delta = card.left < view.left + 8
      ? card.left - view.left - 8
      : Math.max(0, card.right - view.right + 8);

    if (delta) viewport.scrollBy({ left: delta, behavior: motion.matches ? "auto" : "smooth" });
  }

  function reveal(event) {
    pending = null;
    active = event;
    setActive(event, true);
    keepVisible(event);
  }

  function show(event, immediate = false) {
    cancelReveal();
    if (event === active) return;

    const previous = active;
    if (previous) setActive(previous, false);
    active = null;
    if (!event) return;

    if (previous && !immediate && !motion.matches) {
      // Complete the previous card's closing transition before revealing the next.
      pending = event;
      revealTimer = setTimeout(() => reveal(event), CLOSE_DELAY);
    } else {
      reveal(event);
    }
  }

  function scheduleAdvance(delay = CARD_DELAY) {
    cancelAdvance();
    if (matched.length < 2 || document.hidden) return;

    advanceTimer = setTimeout(() => {
      // Do not hide the active navigation link while someone is using the keyboard.
      if (active?.card.contains(document.activeElement)) {
        scheduleAdvance(HOVER_DELAY);
        return;
      }

      const current = pending ?? active;
      const next = matched[(matched.indexOf(current) + 1) % matched.length];
      show(next);
      scheduleAdvance(CARD_DELAY + (motion.matches ? 0 : CLOSE_DELAY));
    }, delay);
  }

  function chooseManually(event) {
    if (!matched.includes(event)) return;
    show(event, true);
    scheduleAdvance(HOVER_DELAY);
  }

  for (const event of events) {
    for (const target of [event.marker, event.card]) {
      target.addEventListener("pointerenter", pointer => {
        if (["mouse", "pen"].includes(pointer.pointerType)) chooseManually(event);
      });
      target.addEventListener("focusin", () => chooseManually(event));
    }
    event.marker.addEventListener("click", () => chooseManually(event));
  }

  function filterEvents() {
    cancelAdvance();
    cancelReveal();
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    matched = events.filter(event => {
      const match = terms.every(term => event.searchText.includes(term));
      event.element.hidden = !match;
      return match;
    });

    // Normalize every card, including one in the middle of a closing transition.
    active = matched.includes(active) ? active : matched[0] ?? null;
    for (const event of events) setActive(event, event === active);
    if (active) keepVisible(active);

    status.textContent = `${matched.length} matching event${matched.length === 1 ? "" : "s"}`;
    scheduleAdvance();
  }

  search.addEventListener("input", filterEvents);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAdvance();
    } else {
      scheduleAdvance();
    }
  });

  function updatePanning() {
    viewport.classList.toggle("can-pan", viewport.scrollWidth > viewport.clientWidth + 1);
  }
  if ("ResizeObserver" in window) {
    new ResizeObserver(updatePanning).observe(viewport);
  } else {
    window.addEventListener("resize", updatePanning);
  }
  updatePanning();

  // Preserve native touch/trackpad scrolling; add mouse dragging and arrow keys.
  let drag = null;
  viewport.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse" || event.button !== 0 ||
        event.target.closest("a, button, .event-card") ||
        viewport.scrollWidth <= viewport.clientWidth) return;
    drag = { id: event.pointerId, x: event.clientX, left: viewport.scrollLeft, active: false };
  });

  viewport.addEventListener("pointermove", event => {
    if (!drag || event.pointerId !== drag.id) return;
    const distance = event.clientX - drag.x;
    if (!drag.active && Math.abs(distance) > 5) {
      drag.active = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add("dragging");
      cancelAdvance();
    }
    if (drag.active) {
      event.preventDefault();
      viewport.scrollLeft = drag.left - distance;
    }
  });

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    drag = null;
    viewport.classList.remove("dragging");
    scheduleAdvance(HOVER_DELAY);
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
  }

  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    viewport.addEventListener(type, endDrag);
  }
  viewport.addEventListener("pointerleave", event => {
    if (drag && !drag.active) endDrag(event);
  });

  viewport.addEventListener("keydown", event => {
    if (event.target !== viewport || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    viewport.scrollBy({ left: (event.key === "ArrowLeft" ? -1 : 1) * viewport.clientWidth * 0.7 });
    scheduleAdvance(HOVER_DELAY);
  });

  filterEvents();
})();
