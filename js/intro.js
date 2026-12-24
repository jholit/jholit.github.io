"use strict";

(() => {
  const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

  function isFirstHomeVisit() {
    // The directory stays the same for /, /index.html and project-site URLs.
    const key = "portfolio:home-intro:" + new URL(".", window.location.href).pathname;
    try {
      if (window.sessionStorage.getItem(key)) return false;
      window.sessionStorage.setItem(key, "seen");
      return true;
    } catch {
      // Show the settled page when the browser blocks session storage.
      return false;
    }
  }

  const introSections = document.querySelectorAll(".hero, .about");
  if (motionAllowed && "IntersectionObserver" in window && isFirstHomeVisit()) {
    introSections.forEach(prepareWords);

    document.documentElement.classList.add("js-motion");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("intro-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });

    introSections.forEach((section) => observer.observe(section));

    // Back/Forward can restore this exact document mid-animation.
    window.addEventListener("pageshow", event => {
      if (event.persisted) {
        observer.disconnect();
        document.documentElement.classList.remove("js-motion");
      }
    });
  }

  // Wrap text nodes individually to preserve spaces and any inline markup.
  function prepareWords(section) {
    let wordIndex = 0;
    for (const paragraph of section.querySelectorAll(".word-reveal")) {
      const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);

      for (const node of nodes) {
        const fragment = document.createDocumentFragment();
        for (const part of node.textContent.split(/(\s+)/u)) {
          if (!part) continue;
          if (!part.trim()) {
            fragment.append(part);
            continue;
          }
          const word = document.createElement("span");
          word.className = "word";
          word.textContent = part;
          word.style.setProperty("--word-delay", `${wordIndex * 30}ms`);
          fragment.append(word);
          wordIndex += 1;
        }
        node.replaceWith(fragment);
      }
    }
  }
})();
