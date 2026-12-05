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
let galImages = [];
let galIndex = 0;

const CAT_NAMES = { web: "Web Experience" };
const SVG = {
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
  arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>',
  zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2 6.3 6.3 2-6.3 2-2 6.3-2-6.3-6.3-2 6.3-2z"/></svg>',
};

/* ---------- output encoding ----------
   Project fields are interpolated into innerHTML templates below.
   Today PROJECTS comes from a static PHP file, but escape everything
   anyway so this stays safe if the source ever becomes dynamic. */
const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ESC_MAP[c]);

// href/src values: allow http(s) and relative paths only — no javascript:/data:/protocol-relative.
const safeUrl = (u) => {
  const s = String(u ?? "").trim();
  if (/^https?:\/\//i.test(s)) return s;
  if (/^\/(?!\/)/.test(s)) return s;
  if (/^[^/\\:][^:]*$/.test(s)) return s;
  return "#";
};

function galShow(i) {
  if (!galImages.length) return;
  galIndex = (i + galImages.length) % galImages.length;
  const img = document.getElementById("mdGalleryImg");
  if (img) {
    img.style.opacity = "0";
    const next = new Image();
    next.onload = () => { img.src = galImages[galIndex]; img.style.opacity = "1"; };
    next.src = galImages[galIndex];
    // If cached, onload may fire before assignment — src swap fallback:
    if (next.complete) { img.src = galImages[galIndex]; img.style.opacity = "1"; }
  }
  const count = document.getElementById("mdGalleryCount");
  if (count) count.textContent = `${galIndex + 1} / ${galImages.length}`;
  document.querySelectorAll("#mdDots [data-dot]").forEach((d, di) => {
    d.classList.toggle("on", di === galIndex);
  });
}

function openModal(p) {
  activeProject = p;
  galImages = (p.gallery && p.gallery.length ? p.gallery : p.thumb ? [p.thumb] : []);
  galIndex = 0;
  const highlights = (p.highlights && p.highlights.length ? p.highlights : p.pills || []).slice(0, 3);
  const multi = galImages.length > 1;
  modalBody.innerHTML = `
    <div class="md-top">
      <div class="md-brand">
        <span class="md-logo">${ICONS[p.icon] || ICONS.box}</span>
        <h3>${esc(p.name)}</h3>
      </div>
      <span class="md-vline" aria-hidden="true"></span>
      <span class="md-cat">${SVG.globe} ${esc(CAT_NAMES[p.category] || p.category)}</span>
      <button class="modal-close" type="button" data-close aria-label="Close">×</button>
    </div>
    <div class="md-body">
      <div class="md-left">
        <figure class="md-gallery" id="mdGallery">
          ${galImages.length ? `<img id="mdGalleryImg" src="${esc(galImages[0])}" alt="${esc(p.name)} preview" />` : ""}
          <button class="md-back" type="button" data-close>${SVG.arrowL} Back to Systems</button>
          ${multi ? `
          <button class="md-nav md-prev" type="button" data-gal="-1" aria-label="Previous image">${SVG.chevL}</button>
          <button class="md-nav md-next" type="button" data-gal="1" aria-label="Next image">${SVG.chevR}</button>
          <div class="md-dots" id="mdDots">${galImages.map((_, i) => `<button type="button" data-dot="${i}" class="${i === 0 ? "on" : ""}" aria-label="Show image ${i + 1}"></button>`).join("")}</div>` : ""}
          <span class="md-count">${SVG.photo} <b id="mdGalleryCount">1 / ${galImages.length}</b></span>
          <button class="md-zoom" type="button" data-zoom aria-label="View fullscreen">${SVG.zoom}</button>
        </figure>
        <div class="md-status">
          <span class="md-live${p.preview ? "" : " off"}"><i></i>${p.preview ? "Live Preview Available" : "Preview on request"}</span>
          ${p.slogan ? `<span class="md-sep" aria-hidden="true"></span><span class="md-slogan">${SVG.sparkle} ${esc(p.slogan)}</span>` : ""}
        </div>
      </div>
      <aside class="md-info">
        <span class="md-watermark" aria-hidden="true">${ICONS[p.icon] || ICONS.box}</span>
        ${p.badge ? `<span class="md-badge b-${esc(p.badge_tone) || "violet"}">${ICONS[p.badge_icon] || ICONS.star} ${esc(p.badge)}</span>` : ""}
        <h3 class="md-name">${esc(p.name)}</h3>
        <p class="md-sub">${esc(p.tagline)}</p>
        <p class="md-desc">${esc(p.description)}</p>
        ${highlights.length ? `<ul class="md-highs">${highlights.map(([ic, label]) => `<li><span class="md-hi-icon">${ICONS[ic] || ICONS.box}</span>${esc(label)}</li>`).join("")}</ul>` : ""}
        <p class="md-stack-label">${SVG.code} Technology Stack</p>
        <div class="md-stack">${(p.stack || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <button class="md-cta" type="button" data-launch-preview${p.preview ? "" : " disabled"}><span class="md-cta-label">${SVG.rocket} Try Live Demo</span>${SVG.arrowR}</button>
        <button class="md-details-btn" type="button" data-details aria-expanded="false">${SVG.list} <span>View Details</span></button>
        <div class="md-details" id="mdDetails">
          <div class="md-details-in">
            <p class="m-label">What's inside</p>
            <ul class="m-features">${(p.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
            <div class="md-buy">
              <span class="md-price">✓ one-time purchase · full source code included</span>
              <a class="md-acquire" href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=${encodeURIComponent(
                `Inquiry: ${p.name} — ThreeStack`
              )}" target="_blank" rel="noopener" data-email="threestack344@gmail.com">Acquire ${esc(p.name)}</a>
              <a class="md-demolink" href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=${encodeURIComponent(
                `Demo request: ${p.name} — ThreeStack`
              )}" target="_blank" rel="noopener" data-email="threestack344@gmail.com">Not sure yet? Book a guided demo →</a>
            </div>
          </div>
        </div>
      </aside>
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
      <div class="sys-icon ${esc(p.accent)}">${ICONS[p.icon] || ICONS.box}</div>
      <div><h3>${esc(p.name)}</h3><p class="sys-tagline" style="margin:0">${esc(p.tagline)}</p></div>
    </div>
    <p class="m-desc">${esc(p.description)}</p>
    <p class="m-label">What's inside</p>
    <ul class="m-features">${(p.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
    <p class="m-label">Built with</p>
    <div class="m-stack">${(p.stack || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="pv-info-foot">
      <div class="m-price"><span>one-time · full source code included</span></div>
      <a class="pv-ext" href="${safeUrl(p.preview)}" target="_blank" rel="noopener">Open in new tab ↗</a>
    </div>`;
  previewLoading.classList.add("show");
  previewFrame.src = safeUrl(p.preview);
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
  const gal = e.target.closest("[data-gal]");
  if (gal) galShow(galIndex + Number(gal.dataset.gal));
  const dot = e.target.closest("[data-dot]");
  if (dot) galShow(Number(dot.dataset.dot));
  if (e.target.closest("[data-zoom]")) {
    const fig = document.getElementById("mdGallery");
    if (fig && fig.requestFullscreen) fig.requestFullscreen();
  }
  const det = e.target.closest("[data-details]");
  if (det) {
    const box = document.getElementById("mdDetails");
    const open = !box.classList.contains("open");
    box.classList.toggle("open", open);
    det.setAttribute("aria-expanded", String(open));
    det.querySelector("span").textContent = open ? "Hide Details" : "View Details";
  }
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
  if (modal.classList.contains("open") && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    galShow(galIndex + (e.key === "ArrowRight" ? 1 : -1));
    return;
  }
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
