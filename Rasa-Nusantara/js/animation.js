/*
  Modul animasi: loading screen, reveal on scroll, dan efek ripple.
*/
(function () {
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.getElementById("loadingScreen")?.classList.add("hide");
    }, 900);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  document.addEventListener("pointerdown", (event) => {
    const btn = event.target.closest(".ripple");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty("--x", `${event.clientX - rect.left}px`);
    btn.style.setProperty("--y", `${event.clientY - rect.top}px`);
  });
})();
