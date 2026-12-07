/* ============================================================
   IMPACT TRAVEL ASIA — Landing Page Interactions
   ============================================================ */
(function () {
  "use strict";

  /* shared booking catalog + helpers — see booking-data.js */
  var ITA = window.ITA || {};

  var header   = document.getElementById("siteHeader");
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  var toastEl  = document.getElementById("toast");
  var toastTimer = null;

  /* ---------- Toast ---------- */
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 3200);
  }

  /* ---------- Smooth scroll helper ---------- */
  function scrollToSection(selector) {
    var el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Sticky header state ---------- */
  function onScrollHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 30);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile menu ---------- */
  function closeMobileMenu() {
    mobileMenu.hidden = true;
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }
  navToggle.addEventListener("click", function () {
    var isOpen = !mobileMenu.hidden;
    if (isOpen) { closeMobileMenu(); return; }
    mobileMenu.hidden = false;
    navToggle.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
  });
  mobileMenu.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMobileMenu();
  });
  document.addEventListener("click", function (e) {
    if (!mobileMenu.hidden && !e.target.closest(".site-header")) closeMobileMenu();
  });

  /* ---------- Active nav link on scroll ---------- */
  var navSections = ["home", "explore", "about", "help"];
  var navLinkMap = {};
  document.querySelectorAll(".nav-link").forEach(function (link) {
    navLinkMap[link.getAttribute("href").slice(1)] = link;
  });
  function updateActiveNav() {
    var y = window.scrollY + 160;
    var current = "home";
    navSections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= y) current = id;
    });
    Object.keys(navLinkMap).forEach(function (id) {
      navLinkMap[id].classList.toggle("is-active", id === current);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- Scroll reveal ---------- */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 0.07 + "s";
    revealObserver.observe(el);
  });

  /* ---------- Modal system ---------- */
  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("is-closing");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var note = modal.querySelector("#authError");
    if (note) note.hidden = true;
    var focusable = modal.querySelector(".auth-form:not([hidden]) [data-autofocus]") ||
                    modal.querySelector("input, button:not(.modal-close), .modal-close, .panel-close");
    if (focusable) focusable.focus();
  }
  function closeModal(backdrop) {
    if (backdrop.classList.contains("is-closing")) return;
    var panel = backdrop.querySelector(".side-panel");
    if (!panel) {
      backdrop.hidden = true;
      document.body.style.overflow = "";
      return;
    }
    backdrop.classList.add("is-closing");
    setTimeout(function () {
      if (!backdrop.classList.contains("is-closing")) return;
      backdrop.classList.remove("is-closing");
      backdrop.hidden = true;
      document.body.style.overflow = "";
    }, 300);
  }
  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(btn.getAttribute("data-open-modal"));
    });
  });
  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop || e.target.closest("[data-close-modal]")) {
        closeModal(backdrop);
      }
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop:not([hidden])").forEach(closeModal);
      closeMobileMenu();
      return;
    }
    /* keep Tab focus inside an open side panel */
    if (e.key !== "Tab") return;
    var panel = document.querySelector(".modal-backdrop:not([hidden]) .side-panel");
    if (!panel) return;
    var focusables = [].slice.call(
      panel.querySelectorAll("a[href], button:not([disabled]), input:not([disabled])")
    ).filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0];
    var last  = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* deep link from the preview page: index.php#login opens the auth panel */
  if (location.hash === "#login") openModal("loginModal");

  /* ---------- Auth tabs + demo submit ---------- */
  var authTabs = document.getElementById("authTabs");
  var loginTab  = document.getElementById("loginTab");
  var signupTab = document.getElementById("signupTab");
  var loginForm  = document.getElementById("loginForm");
  var signupForm = document.getElementById("signupForm");
  var authError  = document.getElementById("authError");
  var authPanelTitle = document.getElementById("authPanelTitle");
  var authPanelSub   = document.getElementById("authPanelSub");

  function switchAuthTab(showSignup) {
    loginTab.classList.toggle("is-active", !showSignup);
    signupTab.classList.toggle("is-active", showSignup);
    loginTab.setAttribute("aria-selected", String(!showSignup));
    signupTab.setAttribute("aria-selected", String(showSignup));
    loginTab.tabIndex = showSignup ? -1 : 0;
    signupTab.tabIndex = showSignup ? 0 : -1;
    authTabs.classList.toggle("show-signup", showSignup);
    loginForm.hidden = showSignup;
    signupForm.hidden = !showSignup;
    authError.hidden = true;
    authPanelTitle.textContent = showSignup ? "Create your account" : "Welcome back";
    authPanelSub.textContent = showSignup
      ? "Join IMPACT Travel Asia and start exploring."
      : "Log in to pick up where you left off.";
  }
  loginTab.addEventListener("click", function () { switchAuthTab(false); });
  signupTab.addEventListener("click", function () { switchAuthTab(true); });
  authTabs.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    var showSignup = e.key === "ArrowRight";
    switchAuthTab(showSignup);
    (showSignup ? signupTab : loginTab).focus();
  });
  /* ---------- Front-end demo auth (localStorage, no backend) ---------- */
  var SESSION_KEY = ITA.SESSION_KEY;
  var USERS_KEY = "ita_users";
  var ACTIVITY_KEY = "ita_activity";
  var PENDING_BOOKING_KEY = ITA.PENDING_BOOKING_KEY;
  var DEMO_USER  = { name: "Alex Traveler", email: "demo@impacttravelasia.com",  password: "demo123",  role: "user" };
  var ADMIN_USER = { name: "System Admin",  email: "admin@impacttravelasia.com", password: "admin123", role: "admin" };

  /* every auth event is tracked so the admin dashboard can follow user activity */
  function trackActivity(kind, title, text, user) {
    var log = [];
    try { log = JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || []; } catch (e) { log = []; }
    log.unshift({
      kind: kind,
      name: user.name,
      email: user.email,
      title: title,
      text: text || "",
      ts: Date.now()
    });
    if (log.length > 300) log.length = 300;
    try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(log)); } catch (e) { /* full */ }
  }

  function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { return null; }
  }
  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch (e) { return []; }
  }
  function startSession(user) {
    var role = user.role || "user";
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email, role: role }));
    var target = role === "admin" ? "admin.php" : "dashboard.php";
    /* a guest who hit "Book Now" on a listing is taken straight to it */
    if (role !== "admin") {
      var pending = null;
      try { pending = JSON.parse(localStorage.getItem(PENDING_BOOKING_KEY)); } catch (e) { /* corrupted */ }
      if (pending && pending.cat) {
        target = "dashboard.php?book=" + encodeURIComponent(pending.cat) +
                 "&listing=" + encodeURIComponent(pending.listing || "");
      }
    }
    try { localStorage.removeItem(PENDING_BOOKING_KEY); } catch (e) {}
    window.location.href = target;
  }
  function showAuthError(message) {
    authError.textContent = message;
    authError.hidden = false;
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = loginForm.email.value.trim().toLowerCase();
    var password = loginForm.password.value;
    var user = null;
    if (email === ADMIN_USER.email && password === ADMIN_USER.password) {
      user = ADMIN_USER;
    } else if (email === DEMO_USER.email && password === DEMO_USER.password) {
      user = DEMO_USER;
    } else {
      getUsers().forEach(function (u) {
        if (u.email === email && u.password === password) user = u;
      });
    }
    if (!user) {
      showAuthError("Invalid email or password. Try one of the demo accounts below.");
      return;
    }
    trackActivity("login", "Logged in", "", user);
    startSession(user);
  });

  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = signupForm.name.value.trim();
    var email = signupForm.email.value.trim().toLowerCase();
    var password = signupForm.password.value;
    var exists = email === DEMO_USER.email || email === ADMIN_USER.email ||
      getUsers().some(function (u) { return u.email === email; });
    if (exists) {
      showAuthError("That email is already registered — try logging in.");
      return;
    }
    var users = getUsers();
    var newUser = { name: name, email: email, password: password, joined: Date.now() };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    trackActivity("signup", "Created an account", "", newUser);
    startSession({ name: name, email: email });
  });

  /* demo credential autofill */
  document.getElementById("demoFill").addEventListener("click", function () {
    loginForm.email.value = DEMO_USER.email;
    loginForm.password.value = DEMO_USER.password;
    authError.hidden = true;
    showToast("User demo credentials filled in — hit Login.");
  });
  document.getElementById("adminFill").addEventListener("click", function () {
    loginForm.email.value = ADMIN_USER.email;
    loginForm.password.value = ADMIN_USER.password;
    authError.hidden = true;
    showToast("Admin demo credentials filled in — hit Login.");
  });

  /* if already signed in, the nav button goes straight to the right dashboard */
  ITA.paintAuthLink();

  /* ---------- Password visibility toggles ---------- */
  document.querySelectorAll(".pw-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = btn.closest(".field-control").querySelector("input");
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.classList.toggle("is-on", show);
      btn.setAttribute("aria-pressed", String(show));
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      input.focus({ preventScroll: true });
    });
  });

  /* ---------- Signup password strength meter ---------- */
  var signupPassword = document.getElementById("signupPassword");
  var pwMeter      = document.getElementById("pwMeter");
  var pwMeterFill  = document.getElementById("pwMeterFill");
  var pwMeterLabel = document.getElementById("pwMeterLabel");
  var PW_LABELS = ["", "Weak", "Fair", "Good", "Strong"];
  signupPassword.addEventListener("input", function () {
    var v = signupPassword.value;
    if (!v) { pwMeter.hidden = true; return; }
    pwMeter.hidden = false;
    var score = 0;
    if (v.length >= 8) score++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    score = Math.max(1, score);
    pwMeterFill.setAttribute("data-level", score);
    pwMeterLabel.textContent = PW_LABELS[score];
  });

  /* ---------- Social / forgot demo actions ---------- */
  document.querySelectorAll(".social-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showToast(btn.getAttribute("data-social") + " sign-in is coming soon.");
    });
  });
  document.getElementById("forgotLink").addEventListener("click", function (e) {
    e.preventDefault();
    showToast("Password recovery is not available in this demo.");
  });

  /* ---------- Preview modal (booking) ---------- */
  var previewContent = document.getElementById("previewContent");

  function openPreview(html) {
    previewContent.innerHTML = html;
    openModal("previewModal");
  }

  var peso = ITA.peso;

  /* catalog data, thumbnails and shared card markup now live in
     booking-data.js so bookings.php renders the identical set */
  var BOOKING_CATEGORIES = ITA.BOOKING_CATEGORIES;
  var escAttr = ITA.escAttr;
  var listingImg = ITA.listingImg;

  /* ---------- Explore section: every listing, filterable by category ----------
     Always visible below the booking cards, showing every category on the "All"
     tab — clicking a category card just picks the matching tab and scrolls down. */
  var EXPLORE_TABS = [{ key: "all", label: "All" }].concat(
    ITA.CATEGORY_META.map(function (m) {
      return { key: m.key, label: m.label, cat: m.cat };
    })
  );
  var exploreView  = "grid";
  var exploreTabs  = document.getElementById("exploreTabs");
  var exploreGrid  = document.getElementById("exploreGrid");
  var activeExploreTab = "all";

  function exploreTabForCat(catName) {
    var tab = EXPLORE_TABS.find(function (t) { return t.cat === catName; });
    return tab ? tab.key : "all";
  }

  var listingRating = ITA.listingRating;
  var STAR_SVG  = ITA.STAR_SVG;
  var HEART_SVG = ITA.HEART_SVG;
  var PIN_SVG   = ITA.PIN_SVG;
  var LOCK_SVG  = ITA.LOCK_SVG;

  /* amenity icons used by the booking dialog's feature chips */
  var AMENITY_ICONS = {
    wifi:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 9a14 14 0 0 1 19 0M5.6 12.6a9.5 9.5 0 0 1 12.8 0M8.6 16a5 5 0 0 1 6.8 0M12 19.6h.01"/></svg>',
    snow:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M4 6.5l16 11M20 6.5l-16 11M12 2l-2.2 2.2M12 2l2.2 2.2M12 22l-2.2-2.2M12 22l2.2-2.2"/></svg>',
    cook:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v6a2 2 0 0 0 4 0V3M8 3v18"/><path d="M16.5 3c-1.7 1.4-2.5 3.8-2.5 6.4 0 2 1 3.1 2.5 3.6v8"/></svg>',
    key:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="4.2"/><path d="m11.5 11.5 8 8M15.5 15.5 18 13M18.5 18.5 21 16"/></svg>',
    flag:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4.5M5 5c4.5-2.2 8.5 2.2 15 0v9c-6.5 2.2-10.5-2.2-15 0"/></svg>',
    ticket:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2.5 2.5 0 0 0 0 5v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5V15a2.5 2.5 0 0 0 0-5V7.5Z"/><path d="M14 8.5v1.6M14 13v1.6M14 17.5v.1"/></svg>',
    food:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3v6a2 2 0 0 0 4 0V3M7 3v18"/><path d="M15 3v18M15 3c2.2 1.2 3.5 3.6 3.5 6h-3.5"/></svg>',
    car:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11 6.2 6.5A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.9 1.5L19.5 11M3 11h18M5 11a2 2 0 0 0-2 2v3.5h2.2M19 11a2 2 0 0 1 2 2v3.5h-2.2"/><circle cx="7.5" cy="15.5" r="1.7"/><circle cx="16.5" cy="15.5" r="1.7"/><path d="M9.2 15.5h5.6"/></svg>',
    shield:  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 4.5 4.7v5.6c0 4.7 3.2 9 7.5 10.7 4.3-1.7 7.5-6 7.5-10.7V4.7L12 2Zm-1.2 13.4-3-3 1.2-1.2 1.8 1.8 4.4-4.4 1.2 1.2-5.6 5.6Z"/></svg>',
    road:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 20 9.5 4M19.5 20 14.5 4M12 6v1.8M12 11v2M12 16v2"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a8 8 0 0 0-8 8v4.5A2.5 2.5 0 0 0 6.5 18H8v-6H6a6 6 0 0 1 12 0h-2v6h1.5A2.5 2.5 0 0 0 20 15.5V11a8 8 0 0 0-8-8Zm-4 15.5A2.5 2.5 0 0 0 10.5 21h1a1 1 0 0 0 0-2h-1a.5.5 0 0 1-.5-.5V18h-2v.5Z"/></svg>',
    helmet:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14.5a8 8 0 0 1 16 0V16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5Z"/><path d="M12 6.5V4.5M8.5 12h7"/></svg>',
    fuel:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V6a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v15M3.5 21H15M7.5 8h4v4h-4z"/><path d="M14 9.5h1.5a2 2 0 0 1 2 2V16a1.3 1.3 0 0 0 2.6 0V9.8L18.5 8"/></svg>',
    id:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.8 16.4c.7-1.5 1.6-1.9 2.7-1.9s2 .4 2.7 1.9M14.5 9.5h4M14.5 13h4"/></svg>'
  };

  function exploreListings(tabKey) {
    var tabs = tabKey === "all" ? EXPLORE_TABS.slice(1)
                                : EXPLORE_TABS.filter(function (t) { return t.key === tabKey; });
    var items = [];
    tabs.forEach(function (t) {
      var cat = BOOKING_CATEGORIES[t.cat];
      if (!cat) return;
      cat.listings.forEach(function (l, i) {
        items.push({ tab: t, cat: cat, catName: t.cat, listing: l, index: i });
      });
    });
    return items;
  }

  function exploreCardsHtml(tabKey) {
    return exploreListings(tabKey).map(function (it) {
      return ITA.listingCardHtml(it.catName, it.listing, it.index,
                               it.tab.label.replace(/s$/, ""));
    }).join("");
  }

  /* swap the cards + active pill when a filter tab is picked */
  function applyExploreTab(tabKey) {
    activeExploreTab = tabKey;
    exploreTabs.querySelectorAll("[data-explore-tab]").forEach(function (b) {
      var on = b.getAttribute("data-explore-tab") === tabKey;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    exploreGrid.innerHTML = exploreCardsHtml(tabKey);
    syncCategoryCards(tabKey);
  }

  /* the teal .is-open ring on a booking card tracks the active explore tab
     ("All" matches no card, so nothing stays highlighted) */
  function syncCategoryCards(tabKey) {
    document.querySelectorAll(".category-card").forEach(function (c) {
      var isMatch = tabKey !== "all" &&
        exploreTabForCat(c.getAttribute("data-booking")) === tabKey;
      c.classList.toggle("is-open", isMatch);
    });
  }

  function applyExploreView(view) {
    exploreView = view;
    document.querySelectorAll("[data-explore-view]").forEach(function (b) {
      var on = b.getAttribute("data-explore-view") === view;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    exploreGrid.classList.toggle("is-list", view === "list");
  }

  /* build the tab pills + initial grid, then reveal the section — it starts
     hidden in the markup so no-JS visitors never see an empty shell */
  var exploreSection = document.getElementById("browse");
  exploreTabs.innerHTML = EXPLORE_TABS.map(function (t) {
    var on = t.key === activeExploreTab;
    return '<button type="button" class="explore-tab' + (on ? " is-active" : "") + '" data-explore-tab="' + t.key + '" role="tab" aria-selected="' + on + '">' + t.label + '</button>';
  }).join("");
  exploreGrid.innerHTML = exploreCardsHtml(activeExploreTab);
  exploreSection.hidden = false;

  /* clicks inside the explore section: hearts, tabs, layout, cards */
  document.getElementById("browse").addEventListener("click", function (e) {
    var fav = e.target.closest("[data-explore-fav]");
    if (fav) {
      var on = fav.getAttribute("aria-pressed") !== "true";
      fav.setAttribute("aria-pressed", String(on));
      fav.classList.toggle("is-fav", on);
      return;
    }
    var tabBtn = e.target.closest("[data-explore-tab]");
    if (tabBtn) {
      applyExploreTab(tabBtn.getAttribute("data-explore-tab"));
      return;
    }
    var viewBtn = e.target.closest("[data-explore-view]");
    if (viewBtn) {
      applyExploreView(viewBtn.getAttribute("data-explore-view"));
      return;
    }
    var item = e.target.closest("[data-listing-index]");
    if (item) {
      openPreview(listingPreview(item.getAttribute("data-cat"), +item.getAttribute("data-listing-index")));
    }
  });

  /* explore cards are role="button" articles — Enter/Space opens them */
  exploreGrid.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.classList.contains("explore-card")) {
      e.preventDefault();
      e.target.click();
    }
  });

  function listingPreview(catName, index) {
    var cat = BOOKING_CATEGORIES[catName];
    var l = cat && cat.listings[index];
    if (!l) return "";
    var note = (getSession() && getSession().email)
      ? "You'll pick dates and confirm this booking in your dashboard."
      : "You'll be asked to log in or sign up to finish this booking.";
    var chips = (cat.amenities || []).map(function (a) {
      return '<span class="preview-amenity">' + (AMENITY_ICONS[a.icon] || "") + escAttr(a.label) + '</span>';
    }).join("");
    return '' +
      '<div class="preview-hero">' +
        '<img src="' + listingImg(cat, l) + '" alt="' + escAttr(l.name) + '" />' +
        '<span class="preview-badge">' + PIN_SVG + escAttr(l.place) + '</span>' +
      '</div>' +
      '<div class="preview-head">' +
        '<h3>' + escAttr(l.name) + '</h3>' +
        '<span class="preview-rating">' + STAR_SVG + listingRating(l.name) + '</span>' +
      '</div>' +
      '<div class="preview-meta">' +
        '<span class="preview-loc">' + PIN_SVG + escAttr(l.place) + '</span>' +
        '<span class="preview-sep" aria-hidden="true">&middot;</span>' +
        '<span class="preview-rate">' + peso(l.rate) + ' <small>' + cat.rateSuffix + '</small></span>' +
      '</div>' +
      '<p class="modal-text preview-desc">' + cat.blurb + '</p>' +
      '<div class="preview-amenities">' + chips + '</div>' +
      '<button type="button" class="btn btn-book btn-block" data-book-now data-cat="' + escAttr(catName) + '" data-listing="' + escAttr(l.name) + '">Book Now</button>' +
      '<p class="demo-note">' + LOCK_SVG + '<span>' + note + '</span></p>';
  }

  /* booking cards are plain links to bookings.php#cat-<key> — the All
     Booking Categories page lists every listing for that category */

  /* delegate clicks inside the preview modal */
  previewContent.addEventListener("click", function (e) {
    var bookNow = e.target.closest("[data-book-now]");
    if (bookNow) {
      var catName = bookNow.getAttribute("data-cat");
      var listingName = bookNow.getAttribute("data-listing");
      var sess = getSession();
      if (sess && sess.email) {
        window.location.href = sess.role === "admin"
          ? "admin.php"
          : "dashboard.php?book=" + encodeURIComponent(catName) +
            "&listing=" + encodeURIComponent(listingName);
        return;
      }
      /* remember what the guest wanted so login lands them on it */
      try {
        localStorage.setItem(PENDING_BOOKING_KEY, JSON.stringify({ cat: catName, listing: listingName }));
      } catch (err) { /* storage unavailable */ }
      closeModal(document.getElementById("previewModal"));
      openModal("loginModal");
      showToast("Log in or sign up to book " + listingName + ".");
      return;
    }
  });

  /* ---------- Search ---------- */
  var searchForm  = document.getElementById("searchForm");
  var searchInput = document.getElementById("searchInput");
  var searchEmpty = document.getElementById("searchEmpty");

  /* the hero search filters the explore grid's listings by name/place */
  function resetListingFilter() {
    exploreGrid.querySelectorAll(".explore-card").forEach(function (c) {
      c.classList.remove("is-filtered-out");
    });
    searchEmpty.hidden = true;
  }
  document.getElementById("resetSearch").addEventListener("click", function () {
    searchInput.value = "";
    resetListingFilter();
    showToast("Showing all listings.");
  });

  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = searchInput.value.trim().toLowerCase();
    exploreSection.hidden = false;
    applyExploreTab("all");
    if (!q) {
      searchEmpty.hidden = true;
      scrollToSection("#browse");
      showToast("Showing all listings.");
      return;
    }
    var matches = 0;
    exploreGrid.querySelectorAll(".explore-card").forEach(function (card) {
      var hit = card.textContent.toLowerCase().indexOf(q) !== -1;
      card.classList.toggle("is-filtered-out", !hit);
      if (hit) matches++;
    });
    searchEmpty.hidden = matches !== 0;
    scrollToSection("#browse");
    showToast(matches ? "Found " + matches + " listing" + (matches > 1 ? "s" : "") + " matching \u201C" + q + "\u201D."
                    : "No listings matched \u201C" + q + "\u201D.");
  });

  /* ---------- CTA scroll targets ---------- */
  function openExplore() {
    exploreSection.hidden = false;
    applyExploreTab("all");
    scrollToSection("#browse");
  }
  document.getElementById("adventureCta").addEventListener("click", openExplore);
  document.getElementById("adventureCtaMobile").addEventListener("click", openExplore);
  document.getElementById("learnMoreBtn").addEventListener("click", function () {
    scrollToSection("#testimonials");
  });
})();
