/* ============================================================
   ThreeStack — site logic
   PROJECTS and ICONS are injected by PHP (see partials/footer.php)
   ============================================================ */

/* ---------- smooth scroll (Lenis) ---------- */
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lenis = !reducedMotion && window.Lenis ? new Lenis({ anchors: true }) : null;
if (lenis) {
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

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
      <a class="btn btn-primary" href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=${encodeURIComponent(
        `Inquiry: ${p.name} — ThreeStack`
      )}" target="_blank" rel="noopener" data-email="threestack344@gmail.com">Acquire ${p.name}</a>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lenis?.stop();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lenis?.start();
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

/* ---------- email buttons: open Gmail compose + copy address ---------- */
const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-email]");
  if (!el) return;
  const email = el.dataset.email;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email).catch(() => {});
  }
  showToast(`Opening Gmail — ${email} copied to clipboard`);
});

/* ---------- theme toggle ---------- */
const themeToggle = document.getElementById("themeToggle");
themeToggle.setAttribute("aria-pressed", document.documentElement.dataset.theme === "light");

const maskSupported =
  CSS.supports("mask-image", "radial-gradient(circle 1px at 0px 0px, transparent, black)") ||
  CSS.supports("-webkit-mask-image", "radial-gradient(circle 1px at 0px 0px, transparent, black)");

themeToggle.addEventListener("click", (e) => {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    root.dataset.theme = next;
    themeToggle.setAttribute("aria-pressed", next === "light");
    try { localStorage.setItem("ts-theme", next); } catch (err) {}
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { apply(); return; }

  document.querySelectorAll(".theme-wipe").forEach((el) => el.remove());

  const r = themeToggle.getBoundingClientRect();
  const x = e.clientX || r.left + r.width / 2;
  const y = e.clientY || r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const styles = getComputedStyle(root);

  const wipe = document.createElement("div");
  wipe.setAttribute("aria-hidden", "true");
  const done = () => wipe.remove();

  // Safety net: the overlay must never get stuck covering the screen.
  setTimeout(() => { if (wipe.isConnected) { apply(); done(); } }, 1200);

  if (maskSupported) {
    // Cover the screen in the OLD theme color, swap the theme underneath,
    // then reveal the new theme through a growing hole — same visual as
    // view transitions but with zero page snapshots.
    wipe.className = "theme-wipe theme-wipe--hole";
    wipe.style.background = styles.getPropertyValue("--bg");
    wipe.style.setProperty("--wx", `${x}px`);
    wipe.style.setProperty("--wy", `${y}px`);
    wipe.style.setProperty("--ts-hole", "0px");
    document.body.appendChild(wipe);

    root.classList.add("theme-switching");
    apply();
    requestAnimationFrame(() => root.classList.remove("theme-switching"));

    const start = performance.now();
    const tick = (now) => {
      if (!wipe.isConnected) return;
      const p = Math.min((now - start) / 560, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      wipe.style.setProperty("--ts-hole", `${eased * radius}px`);
      if (p < 1) requestAnimationFrame(tick); else done();
    };
    requestAnimationFrame(tick);
  } else {
    // Fallback: expanding solid circle in the new theme's color.
    wipe.className = "theme-wipe";
    wipe.style.background = styles.getPropertyValue("--bg-alt");
    wipe.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    document.body.appendChild(wipe);

    wipe.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    ).finished.then(() => {
      root.classList.add("theme-switching");
      apply();
      requestAnimationFrame(() => root.classList.remove("theme-switching"));
      return wipe.animate({ opacity: [1, 0] }, { duration: 180, fill: "forwards" }).finished;
    }).then(done).catch(done);
  }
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

/* ---------- hero stats count-up ---------- */
const heroStats = document.querySelector(".hero-stats");
if (heroStats) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const counters = heroStats.querySelectorAll("strong[data-count]");

  const countUp = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    if (isNaN(target)) return;
    if (reduced) { el.textContent = target + suffix; return; }

    const duration = 1400;
    let startTime, last = -1;
    const tick = (now) => {
      if (startTime === undefined) startTime = now;
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = Math.round(eased * target);
      if (v !== last) { el.textContent = v + suffix; last = v; }
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = "0" + suffix;
    requestAnimationFrame(tick);
  };

  const run = () => counters.forEach(countUp);

  // On first load the WebGL hero scene hogs frames while initializing
  // (CDN import, JSON parse, shader compile). Wait for its first rendered
  // frame — marked by the .ready class — so the count stays smooth.
  const scheduleRun = () => {
    const scene = document.getElementById("heroScene");
    if (!scene || scene.classList.contains("ready") || reduced) { run(); return; }
    const fallback = setTimeout(run, 3000);
    new MutationObserver((_, mo) => {
      if (!scene.classList.contains("ready")) return;
      clearTimeout(fallback);
      mo.disconnect();
      requestAnimationFrame(run);
    }).observe(scene, { attributes: true, attributeFilter: ["class"] });
  };

  const statIO = new IntersectionObserver(
    (entries, obs) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      obs.disconnect();
      scheduleRun();
    }),
    { threshold: 0.4 }
  );
  statIO.observe(heroStats);
}
