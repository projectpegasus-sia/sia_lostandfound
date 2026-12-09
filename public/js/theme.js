// Run before the stylesheet to avoid a light flash when dark mode is selected.
(() => {
  const key = "pup-spot-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  let choice = null;
  try {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") choice = saved;
  } catch {
    /* The toggle still works when browser storage is unavailable. */
  }

  function syncControls() {
    const dark = document.documentElement.dataset.theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const label = `Switch to ${dark ? "light" : "dark"} mode`;
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", String(dark));
      button.innerHTML = dark
        ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>'
        : '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14A8.8 8.8 0 0 1 10 3.5a9 9 0 1 0 10.5 10.5Z"/></svg>';
    });
  }

  function apply() {
    const theme = choice || (system.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#17131d" : "#761b3e");
    syncControls();
  }

  apply();
  document.addEventListener("DOMContentLoaded", syncControls);
  document.addEventListener("pup:theme-controls", syncControls);
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    choice =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(key, choice);
    } catch {
      /* Keep the choice for this page. */
    }
    apply();
  });
  system.addEventListener("change", () => {
    if (!choice) apply();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== key && event.key !== null) return;
    choice =
      event.newValue === "dark" || event.newValue === "light"
        ? event.newValue
        : null;
    apply();
  });
})();
