document.addEventListener("DOMContentLoaded", () => {
  const pages = document.querySelectorAll(".page");
  const navItems = document.querySelectorAll(".nav-item");

  function showPage(pageId) {
    pages.forEach(p => p.classList.add("hidden"));
    navItems.forEach(n => n.classList.remove("active"));

    const page = document.getElementById(pageId);
    const nav = document.querySelector(`[data-page="${pageId}"]`);

    if (page) page.classList.remove("hidden");
    if (nav) nav.classList.add("active");
  }

  function handleHash() {
    const page = location.hash.replace("#", "") || "dashboard";
    showPage(page);
  }

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      location.hash = item.dataset.page;
    });
  });

  window.addEventListener("hashchange", handleHash);
  handleHash();
});
