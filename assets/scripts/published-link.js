"use strict";

const repositoryLink = document.querySelector("[data-published-link]");
const { protocol, hostname, pathname } = window.location;

if (
  repositoryLink &&
  protocol === "https:" &&
  hostname === "humanva.github.io" &&
  pathname.startsWith("/jarvis-ai-architecture/")
) {
  repositoryLink.hidden = false;
}
