/* ============================================================
   ThreeStack — site logic
   PROJECTS and ICONS are injected by PHP (see partials/footer.php)
   ============================================================ */

const grid = document.getElementById("systemsGrid");

/* ---------- card spotlight follows cursor ---------- */
grid.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".sys-card");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
});

/* ---------- filters ---------- */
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const f = btn.dataset.filter;
  document.querySelectorAll(".sys-card").forEach((c) => {
    c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f);
  });
});

/* ---------- modal ---------- */
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");

function openModal(p) {
  modalBody.innerHTML = `
    <div class="m-head">
      <div class="sys-icon ${p.accent}">${ICONS[p.icon] || ICONS.box}</div>
      <div><h3>${p.name}</h3><p class="sys-tagline" style="margin:0">${p.tagline}</p></div>
    </div>
    <p class="m-desc">${p.description}</p>
    <p class="m-label">What's inside</p>
    <ul class="m-features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <p class="m-label">Built with</p>
    <div class="m-stack">${p.stack.map((t) => `<span>${t}</span>`).join("")}</div>
    <div class="m-foot">
      <div class="m-price"><strong>${p.price}</strong><span>one-time · full source code included</span></div>
      <a class="btn btn-primary" href="mailto:hello@threestack.dev?subject=${encodeURIComponent(
        `Inquiry: ${p.name} — ThreeStack`
      )}">Acquire ${p.name}</a>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".sys-card");
  if (!card) return;
  const p = PROJECTS.find((x) => x.id === card.dataset.id);
  if (p) openModal(p);
});
modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* ---------- theme toggle ---------- */
const themeToggle = document.getElementById("themeToggle");
themeToggle.setAttribute("aria-pressed", document.documentElement.dataset.theme === "light");
themeToggle.addEventListener("click", (e) => {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    root.dataset.theme = next;
    themeToggle.setAttribute("aria-pressed", next === "light");
    try { localStorage.setItem("ts-theme", next); } catch (err) {}
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) { apply(); return; }

  // Circular reveal expanding from the toggle button
  const r = themeToggle.getBoundingClientRect();
  const x = e.clientX || r.left + r.width / 2;
  const y = e.clientY || r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  root.classList.add("theme-switching");
  const vt = document.startViewTransition(apply);
  vt.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
  vt.finished.finally(() => root.classList.remove("theme-switching"));
});

/* ---------- nav ---------- */
const nav = document.getElementById("nav");
const navLinks = document.getElementById("navLinks");
const navToggle = document.getElementById("navToggle");

addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
  }
});

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("visible")),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
