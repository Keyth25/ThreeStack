/* ============================================================
   IMPACT TRAVEL ASIA — All Booking Categories page
   Renders every booking category with its listings (shared
   catalog from booking-data.js) and starts the booking flow.
   ============================================================ */
(function () {
  "use strict";

  var ITA = window.ITA;
  var header     = document.getElementById("siteHeader");
  var navToggle  = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  var toastEl    = document.getElementById("toast");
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
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMobileMenu();
  });

  /* reflect the session in the nav — otherwise a signed-in user who
     arrived here from a dashboard category card looks logged out */
  ITA.paintAuthLink();

  /* ---------- Scroll reveal ---------- */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  function observeReveals() {
    document.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (i % 5) * 0.05 + "s";
      revealObserver.observe(el);
    });
  }

  /* ---------- Category icons (Lucide-style strokes) ---------- */
  var NAV_ICONS = {
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/></svg>',
    mountain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>',
    car:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H8.3c-.8 0-1.5.4-1.9 1.1L4 11.5C3 12 2.4 13 2.4 14.2V16c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
    moto:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.8" cy="16.8" r="2.7"/><circle cx="18.2" cy="16.8" r="2.7"/><path d="M8.5 16.8h2.7l2.3-5.1h2.7"/><path d="M14.5 7.5h2l1.9 5.6"/><path d="M6 10h4"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
    grid:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>'
  };
  var ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CHEV_PREV_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg>';
  var CHEV_NEXT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>';

  /* ---------- Saved favorites (persisted across visits) ---------- */
  var FAVS_KEY = "ita_favs";
  function getFavs() {
    try { var f = JSON.parse(localStorage.getItem(FAVS_KEY)); return Array.isArray(f) ? f : []; }
    catch (e) { return []; }
  }
  function saveFavs(list) {
    try { localStorage.setItem(FAVS_KEY, JSON.stringify(list)); } catch (e) { /* full */ }
  }
  var favSet = getFavs();
  function favId(catName, name) { return catName + "::" + name; }
  function isFav(catName, name) { return favSet.indexOf(favId(catName, name)) !== -1; }

  /* ---------- Optional single-category view: bookings.php?cat=<key> ---------- */
  var filterKey = null;
  try {
    var q = new URLSearchParams(location.search).get("cat");
    if (q && ITA.CATEGORY_META.some(function (m) { return m.key === q; })) filterKey = q;
  } catch (e) { /* older browsers */ }
  var activeMeta = ITA.CATEGORY_META.filter(function (m) { return !filterKey || m.key === filterKey; });

  /* ---------- Render: sticky category bar ---------- */
  var root = document.getElementById("bookingsRoot");
  var catnavTrack = document.getElementById("bkCatNavTrack");
  var catnavBar = document.getElementById("bkCatNav");

  function totalListings() {
    return ITA.CATEGORY_META.reduce(function (n, m) {
      var c = ITA.BOOKING_CATEGORIES[m.cat];
      return n + (c ? c.listings.length : 0);
    }, 0);
  }

  function catnavPill(m) {
    var cat = ITA.BOOKING_CATEGORIES[m.cat];
    var href = filterKey ? "bookings.php?cat=" + m.key : "#cat-" + m.key;
    return '<a href="' + href + '" class="bk-tab" data-cat-tab="' + m.key + '">' +
      '<span class="bk-tab-ico">' + (NAV_ICONS[m.icon] || "") + "</span>" +
      '<span class="bk-tab-text"><strong>' + m.navLabel + "</strong>" +
      "<small>" + cat.listings.length + " listing" + (cat.listings.length > 1 ? "s" : "") + "</small></span>" +
    "</a>";
  }

  catnavTrack.innerHTML =
    (filterKey
      ? '<a href="bookings.php" class="bk-tab">' +
          '<span class="bk-tab-ico">' + NAV_ICONS.grid + "</span>" +
          '<span class="bk-tab-text"><strong>All Categories</strong>' +
          "<small>" + totalListings() + " listings</small></span>" +
        "</a>"
      : "") +
    ITA.CATEGORY_META.map(catnavPill).join("");
  if (filterKey) {
    var activeTab = catnavTrack.querySelector('[data-cat-tab="' + filterKey + '"]');
    if (activeTab) activeTab.classList.add("is-active");
  }

  /* ---------- Render: one section per category ---------- */
  function bkCardHtml(m, listing, index) {
    var cat = ITA.BOOKING_CATEGORIES[m.cat];
    var name = ITA.escAttr(listing.name);
    var fav = isFav(m.cat, listing.name);
    return '<article class="bk-card reveal" data-cat="' + ITA.escAttr(m.cat) + '" data-listing-index="' + index + '" tabindex="0" role="button" aria-label="View ' + name + '">' +
      '<div class="bk-card-media">' +
        '<img src="' + ITA.listingImg(cat, listing) + '" alt="' + name + '" loading="lazy" />' +
        '<span class="bk-card-badge">' + m.badge + "</span>" +
        '<button type="button" class="bk-card-fav' + (fav ? " is-fav" : "") + '" data-explore-fav aria-pressed="' + fav + '" aria-label="Save ' + name + ' to favorites">' + ITA.HEART_SVG + "</button>" +
        '<span class="bk-card-avail">Available</span>' +
      "</div>" +
      '<div class="bk-card-body">' +
        '<h3 class="bk-card-name">' + name + "</h3>" +
        '<p class="bk-card-loc">' + ITA.PIN_SVG + "<span>" + ITA.escAttr(listing.place) + "</span></p>" +
        '<div class="bk-card-foot">' +
          '<span class="bk-card-price">' + ITA.peso(listing.rate) + " <small>" + cat.rateSuffix + "</small></span>" +
          '<span class="bk-card-rating">' + ITA.STAR_SVG + ITA.listingRating(listing.name) +
            " <small>(" + ITA.listingReviews(listing.name) + ")</small></span>" +
        "</div>" +
      "</div>" +
    "</article>";
  }

  root.innerHTML =
    (filterKey
      ? '<div class="bk-filterbar">' +
          "<span>Showing <strong>" + ITA.escAttr(activeMeta[0].navLabel) + "</strong> only.</span>" +
          '<a href="bookings.php">View all categories &rarr;</a>' +
        "</div>"
      : "") +
    activeMeta.map(function (m) {
      var cat = ITA.BOOKING_CATEGORIES[m.cat];
      var cards = cat.listings.map(function (l, i) { return bkCardHtml(m, l, i); }).join("");
      var count = cat.listings.length;
      return '<section class="bk-cat" id="cat-' + m.key + '" aria-labelledby="cat-' + m.key + '-title">' +
        '<div class="bk-cat-head reveal">' +
          '<span class="bk-cat-ico" aria-hidden="true">' + (NAV_ICONS[m.icon] || "") + "</span>" +
          '<div class="bk-cat-info">' +
            '<h2 id="cat-' + m.key + '-title">' + m.cat + "</h2>" +
            "<p>" + m.desc + "</p>" +
          "</div>" +
          '<div class="bk-cat-side">' +
            '<span class="bk-cat-count">' + count + " listing" + (count > 1 ? "s" : "") + "</span>" +
            '<a class="bk-cat-all" href="bookings.php?cat=' + m.key + '">View All ' + ARROW_SVG + "</a>" +
          "</div>" +
        "</div>" +
        '<div class="bk-carousel">' +
          '<button type="button" class="bk-car-btn bk-car-prev" data-car-scroll="prev" aria-label="Previous listings" hidden>' + CHEV_PREV_SVG + "</button>" +
          '<div class="bk-grid">' + cards + "</div>" +
          '<button type="button" class="bk-car-btn bk-car-next" data-car-scroll="next" aria-label="More listings" hidden>' + CHEV_NEXT_SVG + "</button>" +
        "</div>" +
      "</section>";
    }).join("");
  observeReveals();

  /* ---------- Listing carousels — one row per category ---------- */
  /* arrows hide at the ends; both stay hidden when everything fits */
  function syncCarBtns(track) {
    var wrap = track.closest(".bk-carousel");
    if (!wrap) return;
    var max = track.scrollWidth - track.clientWidth - 4;
    wrap.querySelector('[data-car-scroll="prev"]').hidden = track.scrollLeft <= 4;
    wrap.querySelector('[data-car-scroll="next"]').hidden = track.scrollLeft >= max;
  }
  root.querySelectorAll(".bk-grid").forEach(function (track) {
    track.addEventListener("scroll", function () { syncCarBtns(track); }, { passive: true });
    syncCarBtns(track);
  });
  window.addEventListener("resize", function () {
    root.querySelectorAll(".bk-grid").forEach(syncCarBtns);
  });

  /* ---------- Sticky bar state + scrollspy ---------- */
  function onScrollCatnav() {
    var stuck = catnavBar.getBoundingClientRect().top <=
                parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bk-bar-top")) + 1;
    catnavBar.classList.toggle("is-stuck", stuck);
  }
  window.addEventListener("scroll", onScrollCatnav, { passive: true });
  onScrollCatnav();

  if (!filterKey) {
    var tabs = {};
    catnavTrack.querySelectorAll("[data-cat-tab]").forEach(function (t) {
      tabs[t.getAttribute("data-cat-tab")] = t;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var key = entry.target.id.replace("cat-", "");
        if (entry.isIntersecting) {
          Object.keys(tabs).forEach(function (k) {
            tabs[k].classList.toggle("is-active", k === key);
            if (k === key) tabs[k].setAttribute("aria-current", "true");
            else tabs[k].removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    root.querySelectorAll(".bk-cat").forEach(function (s) { spy.observe(s); });
  }

  /* keep the active pill inside the scrollable track on mobile */
  function scrollActiveTabIntoView() {
    var act = catnavTrack.querySelector(".bk-tab.is-active");
    if (act && catnavTrack.scrollWidth > catnavTrack.clientWidth) {
      catnavTrack.scrollLeft = act.offsetLeft - catnavTrack.clientWidth / 2 + act.clientWidth / 2;
    }
  }
  scrollActiveTabIntoView();

  /* ---------- Card clicks: favorites + start the booking flow ---------- */
  root.addEventListener("click", function (e) {
    var carBtn = e.target.closest("[data-car-scroll]");
    if (carBtn) {
      var wrap = carBtn.closest(".bk-carousel");
      var track = wrap && wrap.querySelector(".bk-grid");
      if (track) {
        var dir = carBtn.getAttribute("data-car-scroll") === "next" ? 1 : -1;
        track.scrollBy({ left: dir * track.clientWidth * 0.86, behavior: "smooth" });
      }
      return;
    }
    var fav = e.target.closest("[data-explore-fav]");
    if (fav) {
      var card0 = fav.closest("[data-listing-index]");
      var cat0 = card0 && card0.getAttribute("data-cat");
      var catObj0 = cat0 && ITA.BOOKING_CATEGORIES[cat0];
      var listing0 = catObj0 && catObj0.listings[+card0.getAttribute("data-listing-index")];
      var on = fav.getAttribute("aria-pressed") !== "true";
      fav.setAttribute("aria-pressed", String(on));
      fav.classList.toggle("is-fav", on);
      if (listing0) {
        var id = favId(cat0, listing0.name);
        var ix = favSet.indexOf(id);
        if (on && ix === -1) favSet.push(id);
        if (!on && ix !== -1) favSet.splice(ix, 1);
        saveFavs(favSet);
        showToast(on ? listing0.name + " saved to favorites."
                     : listing0.name + " removed from favorites.");
      }
      return;
    }
    var card = e.target.closest("[data-listing-index]");
    if (!card) return;

    var catName = card.getAttribute("data-cat");
    var cat = ITA.BOOKING_CATEGORIES[catName];
    var listing = cat && cat.listings[+card.getAttribute("data-listing-index")];
    if (!listing) return;

    var sess = ITA.getSession();
    if (sess && sess.email) {
      if (sess.role === "admin") { window.location.href = "admin.php"; return; }
      /* stay on this page — the booking dialog opens right here */
      openBookModal(catName, +card.getAttribute("data-listing-index"));
      return;
    }
    /* remember what the guest wanted — login lands them straight on it */
    try {
      localStorage.setItem(ITA.PENDING_BOOKING_KEY,
        JSON.stringify({ cat: catName, listing: listing.name }));
    } catch (err) { /* storage unavailable */ }
    showToast("Log in or sign up to book " + listing.name + ".");
    setTimeout(function () { window.location.href = "index.php#login"; }, 500);
  });

  /* listing cards are role="button" articles — Enter/Space opens them */
  root.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.classList.contains("bk-card")) {
      e.preventDefault();
      e.target.click();
    }
  });

  /* ============================================================
     BOOKING MODAL — the same dialog the dashboard shows, opened in
     place so signed-in users never leave this page. The finished
     booking lands in ita_dash_state, so My Bookings lists it under
     Upcoming when they do go back.
     ============================================================ */
  var DASH_STATE_KEY = "ita_dash_state";
  var ACTIVITY_KEY   = "ita_activity";
  var MONTHS3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  var bookModal      = document.getElementById("bookModal");
  var bookForm       = document.getElementById("bookForm");
  var bookHero       = document.getElementById("bookHero");
  var bookCatIcon    = document.getElementById("bookCatIcon");
  var bookModalTitle = document.getElementById("bookModalTitle");
  var bookModalHint  = document.getElementById("bookModalHint");
  var bookListingBtn    = document.getElementById("bookListingBtn");
  var bookListingThumb  = document.getElementById("bookListingThumb");
  var bookListingName   = document.getElementById("bookListingName");
  var bookListingPlace  = document.getElementById("bookListingPlace");
  var bookListingList   = document.getElementById("bookListingList");
  var bookStart      = document.getElementById("bookStart");
  var bookEnd        = document.getElementById("bookEnd");
  var bookEndWrap    = document.getElementById("bookEndWrap");
  var bookStartLabel = document.getElementById("bookStartLabel");
  var bookEndLabel   = document.getElementById("bookEndLabel");
  var bookExtra      = document.getElementById("bookExtra");
  var bookExtraLabel = document.getElementById("bookExtraLabel");
  var bookTotal      = document.getElementById("bookTotal");
  var bookTotalNote  = document.getElementById("bookTotalNote");
  var activeCat      = null;
  var selListing     = 0;
  var bookCloseTimer = null;
  var todayStr       = new Date().toISOString().slice(0, 10);

  /* white glyph inside the teal badge next to the panel title */
  var CAT_ICONS = {
    "Condo Booking":        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.8 12 3.6l8.5 7.2"/><path d="M5.8 9.6V20.4h12.4V9.6"/><path d="M10 20.4v-5h4v5"/></svg>',
    "Tourist Spot Booking": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Z"/><circle cx="12" cy="9" r="2.6"/></svg>',
    "Car Rental Booking":   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11 6.2 6.5A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.9 1.5L19.5 11M3 11h18M5 11a2 2 0 0 0-2 2v3.5h2.2M19 11a2 2 0 0 1 2 2v3.5h-2.2"/><circle cx="7.5" cy="15.5" r="1.7"/><circle cx="16.5" cy="15.5" r="1.7"/><path d="M9.2 15.5h5.6"/></svg>',
    "Motorcycle Booking":   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.8" cy="16.8" r="2.7"/><circle cx="18.2" cy="16.8" r="2.7"/><path d="M8.5 16.8h2.7l2.3-5.1h2.7"/><path d="M14.5 7.5h2l1.9 5.6"/><path d="M6 10h4"/></svg>',
    "Restaurant Booking":   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>'
  };

  function fmtD(d) { return MONTHS3[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }
  function fmtRange(s, e) {
    if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) {
      return MONTHS3[s.getMonth()] + " " + s.getDate() + " – " + e.getDate() + ", " + s.getFullYear();
    }
    return fmtD(s) + " – " + fmtD(e);
  }

  function bookEstimate() {
    var cat = ITA.BOOKING_CATEGORIES[activeCat];
    var listing = cat.listings[selListing] || cat.listings[0];
    var count = Math.max(cat.extra.min, parseInt(bookExtra.value, 10) || cat.extra.value);
    var diff = 0;
    if (!bookEndWrap.hidden && bookStart.value && bookEnd.value) {
      diff = Math.round((new Date(bookEnd.value) - new Date(bookStart.value)) / 86400000);
    }
    var units, total, note;
    if (cat.mode === "person") {
      units = 1;
      total = listing.rate * count;
      note = ITA.peso(listing.rate) + " × " + count + " " + (count === 1 ? cat.extra.one : cat.extra.many);
    } else if (cat.mode === "unit") {
      units = Math.max(1, diff + 1);
      total = listing.rate * units * count;
      note = ITA.peso(listing.rate) + " × " + units + (units === 1 ? " day" : " days") +
             " × " + count + " " + (count === 1 ? cat.extra.one : cat.extra.many);
    } else {
      units = Math.max(1, diff);
      total = listing.rate * units;
      note = ITA.peso(listing.rate) + " × " + units + (units === 1 ? " night" : " nights");
    }
    return { total: total, units: units, listing: listing, count: count, note: note };
  }

  function updateBookTotal() {
    if (!activeCat) return;
    var est = bookEstimate();
    bookTotal.textContent = ITA.peso(est.total);
    bookTotalNote.textContent = est.note;
  }

  /* paint the picked listing onto the dropdown button */
  function paintListingBtn() {
    var cat = ITA.BOOKING_CATEGORIES[activeCat];
    var l = cat.listings[selListing] || cat.listings[0];
    bookListingThumb.src = ITA.listingImg(cat, l);
    bookListingThumb.alt = l.name;
    bookListingName.textContent = l.name;
    bookListingPlace.innerHTML = ITA.PIN_SVG + "<span>" + l.place + "</span>";
    bookListingList.querySelectorAll("[data-i]").forEach(function (li) {
      li.setAttribute("aria-selected", String(+li.getAttribute("data-i") === selListing));
    });
  }

  function openListingList() {
    bookListingList.hidden = false;
    bookListingBtn.setAttribute("aria-expanded", "true");
    var sel = bookListingList.querySelector('[aria-selected="true"]') || bookListingList.firstElementChild;
    if (sel) sel.focus();
  }
  function closeListingList() {
    bookListingList.hidden = true;
    bookListingBtn.setAttribute("aria-expanded", "false");
  }
  bookListingBtn.addEventListener("click", function () {
    if (bookListingList.hidden) openListingList(); else closeListingList();
  });
  bookListingList.addEventListener("click", function (e) {
    var opt = e.target.closest("[data-i]");
    if (!opt) return;
    selListing = +opt.getAttribute("data-i");
    paintListingBtn();
    updateBookTotal();
    closeListingList();
    bookListingBtn.focus();
  });
  bookListingList.addEventListener("keydown", function (e) {
    var opt = e.target.closest("[data-i]");
    if (!opt) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); opt.click(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); (opt.nextElementSibling || opt).focus(); }
    else if (e.key === "ArrowUp")   { e.preventDefault(); (opt.previousElementSibling || opt).focus(); }
  });
  document.addEventListener("click", function (e) {
    if (!bookListingList.hidden && !e.target.closest(".bp-listing")) closeListingList();
  });

  function openBookModal(catName, listingIndex) {
    var cat = ITA.BOOKING_CATEGORIES[catName];
    if (!cat) return;
    activeCat = catName;
    bookModalTitle.textContent = catName;
    bookModalHint.textContent = cat.hint;
    bookCatIcon.innerHTML = CAT_ICONS[catName] || "";
    bookHero.src = cat.img;
    bookHero.alt = catName;

    selListing = (listingIndex != null && cat.listings[listingIndex]) ? listingIndex : 0;
    bookListingList.innerHTML = cat.listings.map(function (l, i) {
      return '<li role="option" tabindex="-1" data-i="' + i + '" aria-selected="false">' +
        '<img src="' + ITA.listingImg(cat, l) + '" alt="" loading="lazy" />' +
        '<span class="bp-opt-text"><strong>' + l.name + '</strong>' +
        '<small>' + ITA.PIN_SVG + "<span>" + l.place + ' &middot; ' + ITA.peso(l.rate) + cat.rateSuffix +
        "</span></small></span></li>";
    }).join("");

    bookStartLabel.textContent = cat.startLabel;
    var hasEnd = !!cat.endLabel;
    bookEndWrap.hidden = !hasEnd;
    bookEnd.required = hasEnd;
    if (hasEnd) bookEndLabel.textContent = cat.endLabel;

    bookExtraLabel.textContent = cat.extra.label;
    var opts = "";
    for (var n = cat.extra.min; n <= cat.extra.max; n++) {
      opts += '<option value="' + n + '">' + n + " " + (n === 1 ? cat.extra.one : cat.extra.many) + "</option>";
    }
    bookExtra.innerHTML = opts;
    bookStart.min = todayStr;
    bookEnd.min = todayStr;

    bookForm.reset();
    bookExtra.value = String(cat.extra.value);
    paintListingBtn();
    closeListingList();
    updateBookTotal();
    clearTimeout(bookCloseTimer);
    bookModal.classList.remove("is-closing");
    bookModal.hidden = false;
    document.body.style.overflow = "hidden";
    bookListingBtn.focus();
  }
  function closeBookModal() {
    if (bookModal.classList.contains("is-closing")) return;
    bookModal.classList.add("is-closing");
    bookCloseTimer = setTimeout(function () {
      bookModal.classList.remove("is-closing");
      bookModal.hidden = true;
      document.body.style.overflow = "";
    }, 300);
  }

  [bookStart, bookEnd, bookExtra].forEach(function (el) {
    el.addEventListener("input", updateBookTotal);
    el.addEventListener("change", updateBookTotal);
  });
  bookStart.addEventListener("change", function () {
    bookEnd.min = bookStart.value || todayStr;
  });

  bookForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var cat = ITA.BOOKING_CATEGORIES[activeCat];
    if (!cat || !bookStart.value) return;
    if (!bookEndWrap.hidden && bookEnd.value && bookEnd.value < bookStart.value) {
      showToast("The " + cat.endLabel.toLowerCase() + " can't be before the " + cat.startLabel.toLowerCase() + ".");
      return;
    }
    var est = bookEstimate();
    var s = new Date(bookStart.value + "T00:00:00");
    var e2 = bookEndWrap.hidden ? s : new Date((bookEnd.value || bookStart.value) + "T00:00:00");
    var dates = cat.mode === "person"
      ? fmtD(s) + " · " + (cat.dateNote || "Whole day")
      : fmtRange(s, e2) + " · " + est.units + " " + (cat.mode === "flat" ? "night" : "day") + (est.units === 1 ? "" : "s");
    var ref = "ITA-" + s.getFullYear() + "-" + String(Date.now()).slice(-4);

    /* same store + shape the dashboard reads — the booking is waiting
       under My Bookings → Upcoming when the user heads back */
    var sess = ITA.getSession() || {};
    var dashState = {};
    try { dashState = JSON.parse(localStorage.getItem(DASH_STATE_KEY)) || {}; } catch (err) { dashState = {}; }
    if (!Array.isArray(dashState.userBookings)) dashState.userBookings = [];
    dashState.userBookings.unshift({
      ref: ref,
      title: est.listing.name,
      type: cat.type,
      place: est.listing.place,
      dates: dates,
      guests: est.count + " " + (est.count === 1 ? cat.extra.one : cat.extra.many),
      price: ITA.peso(est.total),
      status: "upcoming",
      img: cat.img,
      cat: activeCat,
      ts: Date.now(),
      user: sess.name || "Traveler",
      email: sess.email || ""
    });
    try { localStorage.setItem(DASH_STATE_KEY, JSON.stringify(dashState)); } catch (err) { /* full */ }

    /* admin activity log entry — same shape the dashboard writes */
    try {
      var log = JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || [];
      log.unshift({
        kind: "booking",
        name: sess.name || "Traveler",
        email: sess.email || "",
        title: "Booked " + est.listing.name,
        text: est.listing.place + " · " + dates + " · " + ITA.peso(est.total) + " · ref " + ref,
        ts: Date.now()
      });
      if (log.length > 300) log.length = 300;
      localStorage.setItem(ACTIVITY_KEY, JSON.stringify(log));
    } catch (err) { /* storage unavailable */ }

    closeBookModal();
    showToast(est.listing.name + " booked — see it under Upcoming in your dashboard.");
  });

  bookModal.addEventListener("click", function (e) {
    if (e.target === bookModal || e.target.closest("[data-close-modal]")) closeBookModal();
  });
  /* first Escape closes an open listing dropdown, the next closes the panel */
  bookModal.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !bookListingList.hidden) {
      e.stopPropagation();
      closeListingList();
      bookListingBtn.focus();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !bookModal.hidden) closeBookModal();
  });
})();
