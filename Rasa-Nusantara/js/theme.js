/*
  Modul tema terang/gelap dengan transisi halus dan penyimpanan preferensi.
*/
(function () {
  const KEY = "rn_theme";
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");

  /* Menerapkan tema ke root dan memperbarui ikon tombol. */
  function setTheme(theme) {
    root.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    localStorage.setItem(KEY, theme);
    if (toggleBtn) toggleBtn.textContent = theme === "dark" ? "☀" : "☾";
  }

  setTheme(localStorage.getItem(KEY) || "light");

  toggleBtn?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setTheme(current === "dark" ? "light" : "dark");
  });
})();
