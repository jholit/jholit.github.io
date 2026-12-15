"use strict";

if (location.protocol === "file:") {
  // Open the page itself when previewing a folder link from disk.
  for (const link of document.querySelectorAll("a[href]")) {
    if (link.protocol === "file:" && link.pathname.endsWith("/")) {
      link.pathname += "index.html";
    }
  }
} else if (location.pathname.endsWith("/index.html")) {
  // Clean up existing bookmarks without reloading or adding a history entry.
  const url = new URL(location.href);
  url.pathname = url.pathname.replace(/index\.html$/, "");
  history.replaceState(history.state, "", url);
}
