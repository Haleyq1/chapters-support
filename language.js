(() => {
  const language = new URLSearchParams(location.search).get("lang") === "zh-Hans" ? "zh-Hans" : "en";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-language]").forEach((section) => {
    section.hidden = section.dataset.language !== language;
  });
  const active = document.querySelector(`[data-language="${language}"]`);
  if (active?.dataset.title) document.title = active.dataset.title;
})();
