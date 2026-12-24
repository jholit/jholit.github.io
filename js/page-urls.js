"use strict";

(() => {
  if (location.protocol === "file:") {
    // Directory links work on GitHub Pages; direct file previews need index.html.
    for (const link of document.querySelectorAll('a[href$="/"]')) {
      if (link.protocol === "file:") link.pathname += "index.html";
    }
    return;
  }

  if (/^https?:$/.test(location.protocol) && location.pathname.endsWith("/index.html")) {
    // Normalize old bookmarks without losing their query, fragment, or history.
    const url = new URL(location.href);
    url.pathname = url.pathname.replace(/index\.html$/, "");
    history.replaceState(history.state, "", url);
  }
})();
