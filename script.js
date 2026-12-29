// Tabs driven by the URL hash (#cv / #projects), plus scroll-in reveals.
(function () {
  const tabs = document.querySelectorAll("[data-tab]");
  const links = document.querySelectorAll(".tabs [data-tab-link]");

  function show(name) {
    if (![...tabs].some((t) => t.dataset.tab === name)) name = "cv";
    tabs.forEach((t) => (t.hidden = t.dataset.tab !== name));
    links.forEach((l) => {
      const on = l.dataset.tabLink === name;
      l.classList.toggle("active", on);
      l.setAttribute("aria-selected", on);
    });
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    observe();
  }

  window.addEventListener("hashchange", () => show(location.hash.slice(1)));

  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("in");
                io.unobserve(e.target);
              }
            }),
          { threshold: 0.12 }
        )
      : null;

  function observe() {
    document
      .querySelectorAll(".tab:not([hidden]) .card, .tab:not([hidden]) .stat, .tab:not([hidden]) .block > .lede")
      .forEach((el) => {
        if (el.classList.contains("in")) return;
        if (!io) return el.classList.add("in");
        el.classList.add("reveal");
        io.observe(el);
      });
  }

  show(location.hash.slice(1) || "cv");

  // Light / dark toggle. Remembers the choice; until then follows the system.
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches);
  const label = () =>
    toggle.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode");

  toggle.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  });
  systemDark.addEventListener("change", label);
  label();
})();
