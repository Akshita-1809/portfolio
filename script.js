// Theme toggle + year + mobile nav
(function() {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("theme") || "dark";
  if (savedTheme === "light") root.classList.add("light");
  document.getElementById("year").textContent = new Date().getFullYear();

  const toggle = document.getElementById("themeToggle");
  toggle.addEventListener("click", () => {
    root.classList.toggle("light");
    localStorage.setItem("theme", root.classList.contains("light") ? "light" : "dark");
  });

  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  btn.addEventListener("click", () => {
    const show = nav.classList.toggle("show");
    btn.setAttribute("aria-expanded", String(show));
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
})();
