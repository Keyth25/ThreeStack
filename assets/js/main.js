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

/* ---------- card spotlight + tilt follows cursor ---------- */
const fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion;
grid.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".sys-card");
  if (!card) return;
  const r = card.getBoundingClientRect();
  const px = e.clientX - r.left, py = e.clientY - r.top;
  card.style.setProperty("--mx", `${px}px`);
  card.style.setProperty("--my", `${py}px`);
  if (fineHover) {
    const x = px / r.width - 0.5, y = py / r.height - 0.5;
    card.style.transform = `translateY(-6px) perspective(950px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg)`;
  }
});
if (fineHover) {
  grid.addEventListener("pointerout", (e) => {
    const card = e.target.closest(".sys-card");
    if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
    card.style.transform = "";
  });
}

/* ---------- filters ---------- */
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const f = btn.dataset.filter;
  document.querySelectorAll(".sys-card").forEach((c) => {
    const hide = f !== "all" && c.dataset.cat !== f;
    c.classList.toggle("hide", hide);
    c.classList.remove("pop");
    if (!hide) { void c.offsetWidth; c.classList.add("pop"); }
  });
});

/* ---------- modal ---------- */
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
let activeProject = null;

function openModal(p) {
  activeProject = p;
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
      <div class="m-price"><span>✓ one-time purchase · full source code included</span></div>
      <div class="m-actions">
        ${p.preview ? `<button class="btn btn-ghost" type="button" data-launch-preview>Live preview</button>` : ""}
        ${p.demo ? `<a class="btn btn-ghost" href="${p.demo}" target="_blank" rel="noopener">Live demo</a>` : ""}
        <a class="btn btn-primary" href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=${encodeURIComponent(
          `Inquiry: ${p.name} — ThreeStack`
        )}" target="_blank" rel="noopener" data-email="threestack344@gmail.com">Acquire ${p.name}</a>
      </div>
      <a class="m-demo" href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=${encodeURIComponent(
        `Demo request: ${p.name} — ThreeStack`
      )}" target="_blank" rel="noopener" data-email="threestack344@gmail.com">Not sure yet? Book a guided demo →</a>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lenis?.stop();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  activeProject = null;
  document.body.style.overflow = "";
  lenis?.start();
}

/* ---------- live preview overlay ---------- */
const previewModal = document.getElementById("previewModal");
const previewFrame = document.getElementById("previewFrame");
const previewTitle = document.getElementById("previewTitle");
const previewInfoBtn = document.getElementById("previewInfoBtn");
const previewInfoPanel = document.getElementById("previewInfoPanel");
const previewInfoBody = document.getElementById("previewInfoBody");
const previewLoading = document.getElementById("previewLoading");
let previewTimer;

function setInfoOpen(open) {
  previewInfoPanel.classList.toggle("open", open);
  previewInfoPanel.setAttribute("aria-hidden", String(!open));
  previewInfoBtn.setAttribute("aria-pressed", String(open));
}

function openPreview(p) {
  if (!p.preview) return;
  clearTimeout(previewTimer);
  setInfoOpen(false);
  previewTitle.textContent = `${p.name} — live preview`;
  previewFrame.title = `${p.name} preview`;
  previewInfoBody.innerHTML = `
    <div class="m-head">
      <div class="sys-icon ${p.accent}">${ICONS[p.icon] || ICONS.box}</div>
      <div><h3>${p.name}</h3><p class="sys-tagline" style="margin:0">${p.tagline}</p></div>
    </div>
    <p class="m-desc">${p.description}</p>
    <p class="m-label">What's inside</p>
    <ul class="m-features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <p class="m-label">Built with</p>
    <div class="m-stack">${p.stack.map((t) => `<span>${t}</span>`).join("")}</div>
    <div class="pv-info-foot">
      <div class="m-price"><span>one-time · full source code included</span></div>
      <a class="pv-ext" href="${p.preview}" target="_blank" rel="noopener">Open in new tab ↗</a>
    </div>`;
  previewLoading.classList.add("show");
  previewFrame.src = p.preview;
  previewModal.classList.add("open");
  previewModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lenis?.stop();
}

function closePreview() {
  if (!previewModal.classList.contains("open")) return;
  previewModal.classList.remove("open");
  previewModal.setAttribute("aria-hidden", "true");
  clearTimeout(previewTimer);
  // Unload after the fade-out so the story video/audio stops cleanly.
  previewTimer = setTimeout(() => { previewFrame.src = "about:blank"; }, 260);
  if (!modal.classList.contains("open")) {
    document.body.style.overflow = "";
    lenis?.start();
  }
}

previewInfoBtn.addEventListener("click", () => setInfoOpen(!previewInfoPanel.classList.contains("open")));
document.getElementById("previewInfoClose").addEventListener("click", () => setInfoOpen(false));
previewFrame.addEventListener("load", () => previewLoading.classList.remove("show"));
previewModal.addEventListener("click", (e) => {
  if (e.target.closest("[data-preview-close]")) closePreview();
});
modalBody.addEventListener("click", (e) => {
  if (e.target.closest("[data-launch-preview]") && activeProject) openPreview(activeProject);
});

/* ---------- card action menus ---------- */
function closeCardMenus() {
  document.querySelectorAll(".sys-menu.open").forEach((m) => {
    m.classList.remove("open");
    m.closest(".sys-cta-wrap")
      ?.querySelector("[data-card-menu]")
      ?.setAttribute("aria-expanded", "false");
  });
}
document.addEventListener("click", (e) => {
  if (!e.target.closest(".sys-cta-wrap")) closeCardMenus();
});

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".sys-card");
  if (!card) return;
  const p = PROJECTS.find((x) => x.id === card.dataset.id);
  if (!p) return;

  const menuBtn = e.target.closest("[data-card-menu]");
  if (menuBtn) {
    const menu = card.querySelector(".sys-menu");
    const willOpen = !menu.classList.contains("open");
    closeCardMenus();
    if (willOpen) {
      menu.classList.add("open");
      menuBtn.setAttribute("aria-expanded", "true");
    }
    return;
  }

  if (e.target.closest("[data-menu-preview]")) {
    closeCardMenus();
    if (p.preview) openPreview(p); else openModal(p);
    return;
  }
  if (e.target.closest("[data-menu-details]")) {
    closeCardMenus();
    openModal(p);
    return;
  }
  if (e.target.closest(".sys-menu")) {
    if (e.target.closest("a")) closeCardMenus(); // let mailto links navigate
    return;
  }
  openModal(p);
});
modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  closeCardMenus();
  if (previewInfoPanel.classList.contains("open")) setInfoOpen(false);
  else if (previewModal.classList.contains("open")) closePreview();
  else closeModal();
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

const setMenu = (open) => {
  navToggle.classList.toggle("open", open);
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
};
navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
addEventListener("resize", () => {
  if (innerWidth > 900) setMenu(false);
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

/* ---------- scroll progress bar ---------- */
const scrollBar = document.getElementById("scrollBar");
if (scrollBar) {
  const updateProgress = () => {
    const el = document.documentElement;
    const max = el.scrollHeight - el.clientHeight;
    scrollBar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

/* ---------- nav scrollspy ---------- */
const spyLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const spyTargets = spyLinks
  .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
  .filter(Boolean);
if (spyTargets.length) {
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      spyLinks.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`)
      );
    }),
    { rootMargin: "-38% 0px -55% 0px" }
  );
  spyTargets.forEach((t) => spy.observe(t));
}

/* ---------- back to top ---------- */
const toTop = document.getElementById("toTop");
if (toTop) {
  addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 700), { passive: true });
  toTop.addEventListener("click", () =>
    lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" })
  );
}

/* ---------- ambient cursor glow ---------- */
const cursorGlow = document.getElementById("cursorGlow");
if (cursorGlow && fineHover) {
  let gx = innerWidth / 2, gy = -300, cx = gx, cy = gy;
  addEventListener("pointermove", (e) => { gx = e.clientX; gy = e.clientY; }, { passive: true });
  (function glowLoop() {
    cx += (gx - cx) * 0.07;
    cy += (gy - cy) * 0.07;
    cursorGlow.style.transform = `translate(${cx - 280}px, ${cy - 280}px)`;
    requestAnimationFrame(glowLoop);
  })();
} else if (cursorGlow) {
  cursorGlow.remove();
}

/* ---------- staggered reveal delays ---------- */
document
  .querySelectorAll(".pillars, .steps, .team-grid, .systems-grid, .faq-list")
  .forEach((groupEl) => {
    [...groupEl.children].forEach((child, i) => {
      if (child.classList && child.classList.contains("reveal")) {
        child.style.setProperty("--d", `${Math.min(i * 0.07, 0.42)}s`);
      }
    });
  });
