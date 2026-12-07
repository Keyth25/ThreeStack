/* ============================================================
   IMPACT TRAVEL ASIA — User Dashboard Interactions
   Front-end demo only: all data lives in memory / localStorage.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Session ---------- */
  var SESSION_KEY = "ita_session";
  var session = null;
  try { session = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { /* corrupted */ }
  if (!session || !session.email) {
    location.replace("index.php");
    return;
  }
  if (session.role === "admin") {
    location.replace("admin.php");
    return;
  }

  /* ---------- User-activity tracking (read by the admin dashboard) ---------- */
  var ACTIVITY_KEY = "ita_activity";
  function track(kind, title, text) {
    var log = [];
    try { log = JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || []; } catch (e) { log = []; }
    log.unshift({
      kind: kind,
      name: session.name || "Traveler",
      email: session.email,
      title: title,
      text: text || "",
      ts: Date.now()
    });
    if (log.length > 300) log.length = 300;
    try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(log)); } catch (e) { /* full */ }
  }

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 3200);
  }

  /* ---------- User identity ---------- */
  function initials(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "U";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }
  function firstName() {
    return (session.name || "Traveler").split(/\s+/)[0];
  }

  /* the hero banner greets per-module: each panel carries its own
     headline/sub-copy in data-hero / data-hero-sub ("{name}" = first name) */
  var heroTitle = document.getElementById("heroTitle");
  var heroSub = document.getElementById("heroSub");
  var currentPanel = "bookings";
  function paintHero() {
    var panel = document.getElementById("panel-" + currentPanel);
    if (!panel || !heroTitle || !heroSub) return;
    var hero = panel.getAttribute("data-hero");
    heroTitle.textContent = hero ? hero.replace("{name}", firstName()) : "";
    heroSub.textContent = panel.getAttribute("data-hero-sub") || "";
  }

  function paintUser() {
    var ini = initials(session.name);
    var name = session.name || "Traveler";
    document.getElementById("userName").textContent = name;
    document.getElementById("userEmail").textContent = session.email;
    document.getElementById("dropName").textContent = name;
    document.getElementById("dropEmail").textContent = session.email;
    document.getElementById("userAvatar").textContent = ini;
    document.getElementById("topbarAvatar").textContent = ini;
    document.getElementById("dropAvatar").textContent = ini;
    paintHero();
    var nameInput = document.getElementById("setName");
    var emailInput = document.getElementById("setEmail");
    if (nameInput) nameInput.value = session.name || "";
    if (emailInput) emailInput.value = session.email || "";
    if (session.phone) document.getElementById("setPhone").value = session.phone;
    if (session.location) document.getElementById("setLocation").value = session.location;
  }
  paintUser();

  /* ---------- Panel navigation ---------- */
  /* every element with data-panel acts as a trigger: the nav tabs
     ("My Bookings", "Profile") and the avatar-dropdown menu items */
  var panelTriggers = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".dash-panel"));
  var navTitle = document.getElementById("navTitle");
  var navSub = document.getElementById("navSub");
  var statRow = document.getElementById("statRow");
  var sidebar = document.getElementById("dashSidebar");
  var scrim = document.getElementById("dashScrim");
  var burger = document.getElementById("dashBurger");

  function showPanel(name) {
    currentPanel = name;
    panelTriggers.forEach(function (item) {
      item.classList.toggle("is-active", item.getAttribute("data-panel") === name);
    });
    panels.forEach(function (panel) {
      var active = panel.id === "panel-" + name;
      panel.classList.toggle("is-active", active);
      if (active) {
        navTitle.innerHTML = panel.getAttribute("data-title");
        navSub.textContent = panel.getAttribute("data-sub");
      }
    });
    paintHero();
    /* the hero stat cards only belong to the bookings overview */
    statRow.hidden = name !== "bookings";
    closeUserMenu();
    closeNotifDrop();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  panelTriggers.forEach(function (item) {
    item.addEventListener("click", function () {
      showPanel(item.getAttribute("data-panel"));
    });
  });

  /* ---------- Avatar dropdown menu ---------- */
  var navUserBtn = document.getElementById("navUserBtn");
  var userMenu = document.getElementById("userMenu");

  function openUserMenu() {
    closeNotifDrop();
    userMenu.hidden = false;
    navUserBtn.setAttribute("aria-expanded", "true");
  }
  function closeUserMenu() {
    userMenu.hidden = true;
    navUserBtn.setAttribute("aria-expanded", "false");
  }
  navUserBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (userMenu.hidden) openUserMenu(); else closeUserMenu();
  });
  document.addEventListener("click", function (e) {
    if (!userMenu.hidden && !e.target.closest(".nav-user")) closeUserMenu();
    if (!notifDrop.hidden && !e.target.closest(".nav-notif")) closeNotifDrop();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeUserMenu(); closeNotifDrop(); closeSidebar(); }
  });

  /* ---------- Sidebar drawer (mobile) ---------- */
  function openSidebar() {
    sidebar.classList.add("is-open");
    scrim.hidden = false;
    burger.setAttribute("aria-expanded", "true");
  }
  function closeSidebar() {
    sidebar.classList.remove("is-open");
    scrim.hidden = true;
    burger.setAttribute("aria-expanded", "false");
  }
  burger.addEventListener("click", function () {
    if (sidebar.classList.contains("is-open")) closeSidebar(); else openSidebar();
  });
  scrim.addEventListener("click", closeSidebar);

  /* ============================================================
     DEMO DATA
     ============================================================ */
  var IMG = "public/assets/images/";

  var bookings = [
    {
      ref: "ITA-2026-8841",
      title: "Azure Sands Resort Condo",
      type: "Condo Stay",
      place: "Boracay Island",
      dates: "Dec 18 – 22, 2026 · 4 nights",
      guests: "2 guests",
      price: "₱18,500",
      status: "upcoming",
      img: IMG + "02_condo_booking.jpg"
    },
    {
      ref: "ITA-2027-0117",
      title: "Island Hopping — Tour A",
      type: "Tourist Spot",
      place: "El Nido, Palawan",
      dates: "Jan 9, 2027 · Whole day",
      guests: "2 guests",
      price: "₱3,200",
      status: "upcoming",
      img: IMG + "03_tourist_spot_booking.jpg"
    },
    {
      ref: "ITA-2026-7302",
      title: "Toyota Vios — Self Drive",
      type: "Car Rental",
      place: "Cebu City",
      dates: "Nov 14 – 16, 2026 · 3 days",
      guests: "Unlimited mileage",
      price: "₱6,600",
      status: "completed",
      img: IMG + "04_car_rental.jpg"
    },
    {
      ref: "ITA-2026-6119",
      title: "Honda Click 125i",
      type: "Motorcycle Rental",
      place: "Siargao Island",
      dates: "Oct 3 – 6, 2026 · 4 days",
      guests: "Helmets included",
      price: "₱2,400",
      status: "completed",
      img: IMG + "05_motorcycle_booking.jpg"
    },
    {
      ref: "ITA-2026-5044",
      title: "Pineview Suites — Weekend Stay",
      type: "Condo Stay",
      place: "Baguio City",
      dates: "Sep 12 – 13, 2026 · 2 nights",
      guests: "2 guests",
      price: "₱4,800",
      status: "cancelled",
      img: IMG + "09_baguio_destination.jpg"
    }
  ];

  var favorites = [
    { name: "Boracay Island",   rating: "4.9", img: IMG + "06_boracay_destination.jpg", note: "White sand beaches & sunsets" },
    { name: "El Nido, Palawan", rating: "4.8", img: IMG + "07_el_nido_destination.jpg", note: "Lagoons & limestone cliffs" },
    { name: "Siargao Island",   rating: "4.8", img: IMG + "08_siargao_destination.jpg", note: "Surf capital of the PH" },
    { name: "Baguio City",      rating: "4.7", img: IMG + "09_baguio_destination.jpg", note: "Cool mountain escape" }
  ];

  var reviews = [
    {
      trip: "Toyota Vios Rental — Cebu",
      stars: 5,
      date: "Nov 17, 2026",
      text: "Pickup was fast and the car was spotless. Driving around Cebu was the best part of the trip!",
      helpful: 4
    },
    {
      trip: "Honda Click 125i — Siargao",
      stars: 4,
      date: "Oct 7, 2026",
      text: "Great scooter for the island roads. Helmets were included — wish the drop-off point was closer to General Luna though.",
      helpful: 2
    }
  ];

  var notifications = [
    {
      kind: "booking",
      title: "Booking confirmed",
      text: "Your Island Hopping — Tour A in El Nido on Jan 9, 2027 is confirmed. Check your email for the itinerary.",
      time: "2 hours ago",
      unread: true
    },
    {
      kind: "payment",
      title: "Payment received",
      text: "We received your payment of ₱3,200 for booking ITA-2027-0117.",
      time: "5 hours ago",
      unread: true
    },
    {
      kind: "promo",
      title: "Weekend deal: 20% off Siargao",
      text: "Save 20% on motorcycle rentals in Siargao when you book before Sunday.",
      time: "Yesterday",
      unread: false
    },
    {
      kind: "review",
      title: "How was your stay?",
      text: "Share your experience at Toyota Vios Rental — Cebu to help other travelers.",
      time: "Nov 18, 2026",
      unread: false
    }
  ];

  var payments = [
    { brand: "VISA",   cls: "visa",   label: "Visa ending in 4242",  sub: "Expires 08/28 · Alex Traveler", primary: true },
    { brand: "GCash",  cls: "gcash",  label: "GCash Wallet",         sub: "+63 912 ••• •789",              primary: false },
    { brand: "M/C",    cls: "master", label: "Mastercard ···· 8810", sub: "Expires 01/27 · Alex Traveler", primary: false }
  ];

  /* ---------- Persisted demo state ---------- */
  var STATE_KEY = "ita_dash_state";
  var state;
  try { state = JSON.parse(localStorage.getItem(STATE_KEY)) || {}; } catch (e) { state = {}; }
  if (!Array.isArray(state.removedFavs))    state.removedFavs = [];
  if (!Array.isArray(state.cancelledRefs))  state.cancelledRefs = [];
  if (!Array.isArray(state.userBookings))   state.userBookings = [];
  if (!Array.isArray(state.extraCards))     state.extraCards = [];
  if (!Array.isArray(state.removedCards))   state.removedCards = [];
  if (!Array.isArray(state.userReviews))    state.userReviews = [];
  if (typeof state.notifsRead !== "boolean") state.notifsRead = false;
  if (typeof state.annRead !== "number")      state.annRead = 0;
  if (typeof state.prefs !== "object" || !state.prefs) state.prefs = {};
  function saveState() { localStorage.setItem(STATE_KEY, JSON.stringify(state)); }

  /* ============================================================
     MY BOOKINGS
     ============================================================ */
  var bookingList = document.getElementById("bookingList");
  var bookingEmpty = document.getElementById("bookingEmpty");
  var bookingPages = document.getElementById("bookingPages");
  var activeFilter = "all";
  var BOOKINGS_PER_PAGE = 5;
  var bookingPage = 1;

  function starSvg(off) {
    return '<svg viewBox="0 0 24 24" fill="currentColor" class="' + (off ? "star-off" : "") + '"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg>';
  }
  function pinSvg() {
    return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
  }
  function calSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>';
  }
  function userSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  }
  function eyeSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  }
  function trashSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 13h8l1-13"/></svg>';
  }
  function redoSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/></svg>';
  }
  function chevSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>';
  }

  function bookingStatus(b) {
    if (state.cancelledRefs.indexOf(b.ref) !== -1) return "cancelled";
    return b.status;
  }

  function renderBookings() {
    var allBookings = state.userBookings.concat(bookings);
    var counts = { upcoming: 0, completed: 0, cancelled: 0 };
    var spent = 0;
    allBookings.forEach(function (b) {
      var s = bookingStatus(b);
      counts[s]++;
      if (s !== "cancelled") spent += priceNum(b.price);
    });
    document.getElementById("statUpcoming").textContent = counts.upcoming;
    document.getElementById("statCompleted").textContent = counts.completed;
    document.getElementById("statCancelled").textContent = counts.cancelled;
    document.getElementById("statSpend").textContent = peso(spent);

    var filtered = allBookings.filter(function (b) {
      return activeFilter === "all" || bookingStatus(b) === activeFilter;
    });
    var totalPages = Math.max(1, Math.ceil(filtered.length / BOOKINGS_PER_PAGE));
    if (bookingPage > totalPages) bookingPage = totalPages;
    var startIdx = (bookingPage - 1) * BOOKINGS_PER_PAGE;

    var html = "";
    filtered.slice(startIdx, startIdx + BOOKINGS_PER_PAGE).forEach(function (b) {
      var status = bookingStatus(b);
      var cat = b.cat || TYPE_TO_CAT[b.type] || "";
      var actions =
        '<button type="button" class="chip-btn" data-view="' + b.ref + '">' + eyeSvg() + 'View Details</button>' +
        (status === "upcoming"
          ? '<button type="button" class="chip-btn chip-btn-danger" data-cancel="' + b.ref + '">' + trashSvg() + 'Cancel</button>'
          : cat
            ? '<button type="button" class="chip-btn chip-btn-accent" data-rebook="' + cat + '" data-listing="' + b.title + '">' + redoSvg() + 'Book Again</button>'
            : "");
      html +=
        '<article class="booking-card">' +
          '<div class="booking-thumb"><img src="' + b.img + '" alt="' + b.title + '" loading="lazy" /></div>' +
          '<div class="booking-info">' +
            '<h3>' + b.title + '</h3>' +
            '<div class="booking-meta">' +
              '<span>' + pinSvg() + b.place + ' · ' + b.type + '</span>' +
              '<span>' + calSvg() + b.dates + '</span>' +
              '<span>' + userSvg() + b.guests + '</span>' +
            '</div>' +
            '<span class="booking-ref">' + b.ref + '</span>' +
          '</div>' +
          '<div class="booking-side">' +
            '<span class="booking-price">' + b.price + '</span>' +
            '<span class="status-chip status-' + status + '"><i class="status-dot" aria-hidden="true"></i>' + status + '</span>' +
            '<div class="booking-actions">' + actions + '</div>' +
          '</div>' +
          '<span class="booking-chev" aria-hidden="true">' + chevSvg() + '</span>' +
        '</article>';
    });
    bookingList.innerHTML = html;
    bookingEmpty.hidden = filtered.length !== 0;
    renderBookingPages(filtered.length);
  }

  /* five bookings per page — prev / numbered / next controls under the list */
  function renderBookingPages(total) {
    var totalPages = Math.ceil(total / BOOKINGS_PER_PAGE);
    if (totalPages <= 1) { bookingPages.innerHTML = ""; return; }
    var html = '<span class="page-info">Page ' + bookingPage + ' of ' + totalPages + '</span><div class="page-btns">';
    html += '<button type="button" class="page-btn page-prev" data-page="' + (bookingPage - 1) + '"' +
            (bookingPage === 1 ? " disabled" : "") + ' aria-label="Previous page">' + chevSvg() + '</button>';
    for (var i = 1; i <= totalPages; i++) {
      html += '<button type="button" class="page-btn' + (i === bookingPage ? " is-active" : "") +
              '" data-page="' + i + '"' + (i === bookingPage ? ' aria-current="page"' : "") + '>' + i + '</button>';
    }
    html += '<button type="button" class="page-btn" data-page="' + (bookingPage + 1) + '"' +
            (bookingPage === totalPages ? " disabled" : "") + ' aria-label="Next page">' + chevSvg() + '</button>';
    bookingPages.innerHTML = html + "</div>";
  }

  bookingPages.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;
    bookingPage = parseInt(btn.getAttribute("data-page"), 10);
    renderBookings();
    bookingList.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("bookingFilters").addEventListener("click", function (e) {
    var tab = e.target.closest(".filter-tab");
    if (!tab) return;
    setBookingFilter(tab.getAttribute("data-filter"));
  });

  function setBookingFilter(name) {
    activeFilter = name;
    bookingPage = 1;
    document.querySelectorAll("#bookingFilters .filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t.getAttribute("data-filter") === name);
    });
    renderBookings();
  }

  /* the hero stat cards double as filter shortcuts for the list */
  document.querySelectorAll("[data-goto-filter]").forEach(function (card) {
    card.addEventListener("click", function () {
      setBookingFilter(card.getAttribute("data-goto-filter"));
      bookingList.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  function cancelBooking(ref) {
    if (state.cancelledRefs.indexOf(ref) !== -1) return;
    state.cancelledRefs.push(ref);
    saveState();
    renderBookings();
    track("cancel", "Cancelled booking " + ref);
    pushNotification("Booking cancelled", "Booking " + ref + " was cancelled. Any refund will appear under Notifications.");
    showToast("Booking " + ref + " cancelled.");
  }

  bookingList.addEventListener("click", function (e) {
    var cancel = e.target.closest("[data-cancel]");
    var rebook = e.target.closest("[data-rebook]");
    var view   = e.target.closest("[data-view]");
    if (cancel) { cancelBooking(cancel.getAttribute("data-cancel")); return; }
    if (rebook) {
      openBookModal(rebook.getAttribute("data-rebook"), rebook.getAttribute("data-listing"));
      return;
    }
    if (view) openDetailModal(view.getAttribute("data-view"));
  });

  /* ============================================================
     NEW BOOKING — landing-page category cards + booking modal
     ============================================================ */
  var TYPE_TO_CAT = {
    "Condo Stay":        "Condo Booking",
    "Tourist Spot":      "Tourist Spot Booking",
    "Car Rental":        "Car Rental Booking",
    "Motorcycle Rental": "Motorcycle Booking",
    "Restaurant":        "Restaurant Booking"
  };

  /* mode: "flat" = rate per night, "unit" = rate per day per item,
     "person" = rate per traveler, whole-day trip */
  var BOOKING_CATEGORIES = {
    "Condo Booking": {
      type: "Condo Stay",
      img: IMG + "02_condo_booking.jpg",
      hint: "Stay in comfort — pick a condo, choose your dates, and you're set.",
      mode: "flat",
      rateSuffix: "/night",
      startLabel: "Check-in", endLabel: "Check-out",
      extra: { label: "Guests", one: "guest", many: "guests", value: 2, min: 1, max: 8 },
      listings: [
        { name: "Azure Sands Resort Condo", place: "Boracay Island", rate: 4600 },
        { name: "Marina Bay Residences",    place: "Cebu City",      rate: 3100 },
        { name: "Cloud 9 Beachfront Loft",  place: "Siargao Island", rate: 2800 },
        { name: "Pineview Suites",          place: "Baguio City",    rate: 2400 }
      ]
    },
    "Tourist Spot Booking": {
      type: "Tourist Spot",
      img: IMG + "03_tourist_spot_booking.jpg",
      hint: "Explore more — reserve tours and attraction passes.",
      mode: "person",
      rateSuffix: "/person",
      startLabel: "Tour date", endLabel: null,
      extra: { label: "Travelers", one: "traveler", many: "travelers", value: 2, min: 1, max: 15 },
      listings: [
        { name: "Island Hopping — Tour A",        place: "El Nido, Palawan", rate: 1600 },
        { name: "Boracay Sunset Paraw Sailing",   place: "Boracay Island",   rate: 1200 },
        { name: "Siargao Land Tour",              place: "Siargao Island",   rate: 1400 },
        { name: "Baguio City Tour — Full Day",    place: "Baguio City",      rate: 950 }
      ]
    },
    "Car Rental Booking": {
      type: "Car Rental",
      img: IMG + "04_car_rental.jpg",
      hint: "Drive your journey — choose from sedans, SUVs, and vans.",
      mode: "unit",
      rateSuffix: "/day",
      startLabel: "Pick-up date", endLabel: "Return date",
      extra: { label: "Vehicles", one: "vehicle", many: "vehicles", value: 1, min: 1, max: 3 },
      listings: [
        { name: "Toyota Vios — Self Drive",    place: "Cebu City",      rate: 2200 },
        { name: "Toyota Innova — With Driver", place: "Manila",         rate: 3500 },
        { name: "Suzuki Ertiga — Self Drive",  place: "Boracay Island", rate: 2500 },
        { name: "Nissan Navara 4x4",           place: "Davao City",     rate: 3800 }
      ]
    },
    "Motorcycle Booking": {
      type: "Motorcycle Rental",
      img: IMG + "05_motorcycle_booking.jpg",
      hint: "Ride freely — scooters and motorbikes for open-road exploring.",
      mode: "unit",
      rateSuffix: "/day",
      startLabel: "Pick-up date", endLabel: "Return date",
      extra: { label: "Bikes", one: "bike", many: "bikes", value: 1, min: 1, max: 4 },
      listings: [
        { name: "Honda Click 125i",           place: "Siargao Island",  rate: 600 },
        { name: "Yamaha NMAX 155",            place: "Cebu City",       rate: 750 },
        { name: "Vespa Sprint 150",           place: "Boracay Island",  rate: 900 },
        { name: "Honda XR150L — Dual Sport",  place: "Baguio City",     rate: 850 }
      ]
    },
    "Restaurant Booking": {
      type: "Restaurant",
      img: IMG + "11_restaurant_booking.jpg",
      hint: "Reserve a table — from beachfront cafés to curated fine dining.",
      mode: "person",
      rateSuffix: "/guest",
      startLabel: "Reservation date", endLabel: null,
      dateNote: "Reserved seating",
      extra: { label: "Guests", one: "guest", many: "guests", value: 2, min: 1, max: 10 },
      listings: [
        { name: "Sea Breeze Restaurant", place: "Manila",           rate: 1250 },
        { name: "Sky Garden Dining",     place: "Boracay Island",   rate: 980  },
        { name: "Harbor View Resto",     place: "El Nido, Palawan", rate: 780  },
        { name: "Garden Café",           place: "Baguio City",      rate: 560  },
        { name: "Sunset Grill & Tavern", place: "Cebu City",        rate: 890  },
        { name: "The Coral Table",       place: "Siargao Island",   rate: 1450 }
      ]
    }
  };

  /* listings published by the admin (ita_listings) are merged into their
     matching category so users can book them like the built-in ones.
     Listings the admin took offline (active:false / offListings) are
     hidden — the admin Listings panel controls availability. */
  try {
    var adminListings = JSON.parse(localStorage.getItem("ita_listings")) || [];
    if (Array.isArray(adminListings)) {
      adminListings.forEach(function (l) {
        var cat = BOOKING_CATEGORIES[l.cat];
        if (cat && l.name && l.rate > 0 && l.active !== false) {
          cat.listings.push({ name: l.name, place: l.place || "Philippines", rate: l.rate });
        }
      });
    }
    var adminFlags = JSON.parse(localStorage.getItem("ita_admin_state")) || {};
    var off = Array.isArray(adminFlags.offListings) ? adminFlags.offListings : [];
    if (off.length) {
      Object.keys(BOOKING_CATEGORIES).forEach(function (catName) {
        var cat = BOOKING_CATEGORIES[catName];
        cat.listings = cat.listings.filter(function (l) {
          return off.indexOf(catName + "::" + l.name) === -1;
        });
      });
    }
  } catch (e) { /* corrupted */ }

  /* ---------- Helpers ---------- */
  function peso(n) { return "₱" + n.toLocaleString("en-US"); }
  function priceNum(p) { return parseFloat(String(p).replace(/[^\d.]/g, "")) || 0; }

  var MONTHS3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtD(d) { return MONTHS3[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }
  function fmtRange(s, e) {
    if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) {
      return MONTHS3[s.getMonth()] + " " + s.getDate() + " – " + e.getDate() + ", " + s.getFullYear();
    }
    return fmtD(s) + " – " + fmtD(e);
  }

  /* ---------- Booking modal ---------- */
  var bookModal      = document.getElementById("bookModal");
  var detailModal    = document.getElementById("detailModal");
  var detailContent  = document.getElementById("detailContent");
  var bookForm       = document.getElementById("bookForm");
  var bookHero       = document.getElementById("bookHero");
  var bookModalTitle = document.getElementById("bookModalTitle");
  var bookModalHint  = document.getElementById("bookModalHint");
  var bookListing    = document.getElementById("bookListing");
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
  var todayStr       = new Date().toISOString().slice(0, 10);

  function bookEstimate() {
    var cat = BOOKING_CATEGORIES[activeCat];
    var listing = cat.listings[+bookListing.value] || cat.listings[0];
    var count = Math.max(cat.extra.min, parseInt(bookExtra.value, 10) || cat.extra.value);
    var diff = 0;
    if (!bookEndWrap.hidden && bookStart.value && bookEnd.value) {
      diff = Math.round((new Date(bookEnd.value) - new Date(bookStart.value)) / 86400000);
    }
    var units, total, note;
    if (cat.mode === "person") {
      units = 1;
      total = listing.rate * count;
      note = peso(listing.rate) + " × " + count + " " + (count === 1 ? cat.extra.one : cat.extra.many);
    } else if (cat.mode === "unit") {
      units = Math.max(1, diff + 1);
      total = listing.rate * units * count;
      note = peso(listing.rate) + " × " + units + (units === 1 ? " day" : " days") +
             " × " + count + " " + (count === 1 ? cat.extra.one : cat.extra.many);
    } else {
      units = Math.max(1, diff);
      total = listing.rate * units;
      note = peso(listing.rate) + " × " + units + (units === 1 ? " night" : " nights");
    }
    return { total: total, units: units, listing: listing, count: count, note: note };
  }

  function updateBookTotal() {
    if (!activeCat) return;
    var est = bookEstimate();
    bookTotal.textContent = peso(est.total);
    bookTotalNote.textContent = est.note;
  }

  function openBookModal(catName, listingName) {
    var cat = BOOKING_CATEGORIES[catName];
    if (!cat) return;
    activeCat = catName;
    bookModalTitle.textContent = catName;
    bookModalHint.textContent = cat.hint;
    bookHero.src = cat.img;
    bookHero.alt = catName;

    bookListing.innerHTML = cat.listings.map(function (l, i) {
      return '<option value="' + i + '">' + l.name + ' — ' + l.place +
             ' · ' + peso(l.rate) + cat.rateSuffix + '</option>';
    }).join("");

    bookStartLabel.textContent = cat.startLabel;
    var hasEnd = !!cat.endLabel;
    bookEndWrap.hidden = !hasEnd;
    bookEnd.required = hasEnd;
    if (hasEnd) bookEndLabel.textContent = cat.endLabel;

    bookExtraLabel.textContent = cat.extra.label;
    bookExtra.min = cat.extra.min;
    bookExtra.max = cat.extra.max;
    bookStart.min = todayStr;
    bookEnd.min = todayStr;

    bookForm.reset();
    bookExtra.value = cat.extra.value;
    if (listingName) {
      cat.listings.forEach(function (l, i) {
        if (listingName.indexOf(l.name) !== -1) bookListing.value = String(i);
      });
    }
    updateBookTotal();
    bookModal.hidden = false;
    document.body.style.overflow = "hidden";
    bookListing.focus();
  }
  function closeBookModal() {
    bookModal.hidden = true;
    document.body.style.overflow = "";
  }

  [bookListing, bookStart, bookEnd, bookExtra].forEach(function (el) {
    el.addEventListener("input", updateBookTotal);
    el.addEventListener("change", updateBookTotal);
  });
  bookStart.addEventListener("change", function () {
    bookEnd.min = bookStart.value || todayStr;
  });

  /* the quick-book cards are plain links to bookings.php#cat-<key> —
     no JS needed; picking a listing there deep-links back into the modal */
  document.getElementById("newBookingBtn").addEventListener("click", function () {
    document.getElementById("bookAgain").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  bookForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var cat = BOOKING_CATEGORIES[activeCat];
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
    state.userBookings.unshift({
      ref: ref,
      title: est.listing.name,
      type: cat.type,
      place: est.listing.place,
      dates: dates,
      guests: est.count + " " + (est.count === 1 ? cat.extra.one : cat.extra.many),
      price: peso(est.total),
      status: "upcoming",
      img: cat.img,
      cat: activeCat,
      ts: Date.now(),
      user: session.name || "Traveler",
      email: session.email
    });
    saveState();
    setBookingFilter("upcoming");
    closeBookModal();
    bookingList.scrollIntoView({ behavior: "smooth", block: "start" });
    track("booking", "Booked " + est.listing.name,
      est.listing.place + " · " + dates + " · " + peso(est.total) + " · ref " + ref);
    pushNotification("Booking confirmed",
      "Your " + est.listing.name + " in " + est.listing.place + " (" + dates + ") is confirmed — ref " + ref + ".");
    showToast(est.listing.name + " booked — see it under Upcoming.");
  });

  /* ---------- Booking details modal ---------- */
  function findBooking(ref) {
    var all = state.userBookings.concat(bookings);
    for (var i = 0; i < all.length; i++) if (all[i].ref === ref) return all[i];
    return null;
  }
  function openDetailModal(ref) {
    var b = findBooking(ref);
    if (!b) return;
    var status = bookingStatus(b);
    var cat = b.cat || TYPE_TO_CAT[b.type] || "";
    detailContent.innerHTML =
      '<div class="book-hero"><img src="' + b.img + '" alt="' + b.title + '" /></div>' +
      '<h3 id="detailTitle">' + b.title + '</h3>' +
      '<p class="modal-text">' + b.place + ' · ' + b.type + '</p>' +
      '<ul class="detail-rows">' +
        '<li><span>Reference</span><strong>' + b.ref + '</strong></li>' +
        '<li><span>Schedule</span><strong>' + b.dates + '</strong></li>' +
        '<li><span>Inclusions</span><strong>' + b.guests + '</strong></li>' +
        '<li><span>Status</span><strong><span class="status-chip status-' + status + '">' + status + '</span></strong></li>' +
        '<li><span>' + (status === "cancelled" ? "Amount" : "Total") + '</span><strong>' + b.price + '</strong></li>' +
      '</ul>' +
      (status === "upcoming"
        ? '<button type="button" class="btn btn-danger-outline btn-block" data-detail-cancel="' + b.ref + '">Cancel Booking</button>'
        : cat
          ? '<button type="button" class="btn btn-primary btn-block" data-detail-rebook="' + cat + '" data-listing="' + b.title + '">Book This Again</button>'
          : "");
    detailModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeDetailModal() {
    detailModal.hidden = true;
    document.body.style.overflow = "";
  }
  detailContent.addEventListener("click", function (e) {
    var rb = e.target.closest("[data-detail-rebook]");
    if (rb) {
      closeDetailModal();
      openBookModal(rb.getAttribute("data-detail-rebook"), rb.getAttribute("data-listing"));
      return;
    }
    var dc = e.target.closest("[data-detail-cancel]");
    if (dc) {
      closeDetailModal();
      cancelBooking(dc.getAttribute("data-detail-cancel"));
    }
  });

  /* ---------- Modal dismiss ---------- */
  bookModal.addEventListener("click", function (e) {
    if (e.target === bookModal || e.target.closest("[data-close-modal]")) closeBookModal();
  });
  detailModal.addEventListener("click", function (e) {
    if (e.target === detailModal || e.target.closest("[data-close-modal]")) closeDetailModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!bookModal.hidden) closeBookModal();
    if (!detailModal.hidden) closeDetailModal();
  });

  /* ============================================================
     FAVORITES
     ============================================================ */
  var favGrid = document.getElementById("favGrid");
  var favEmpty = document.getElementById("favEmpty");

  function renderFavorites() {
    var shown = 0;
    var html = "";
    favorites.forEach(function (f) {
      if (state.removedFavs.indexOf(f.name) !== -1) return;
      shown++;
      html +=
        '<article class="fav-card">' +
          '<div class="fav-media"><img src="' + f.img + '" alt="' + f.name + '" loading="lazy" /></div>' +
          '<button type="button" class="fav-remove" data-fav="' + f.name + '" aria-label="Remove ' + f.name + ' from favorites">' +
            '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1Z"/></svg>' +
          '</button>' +
          '<div class="fav-body">' +
            '<h3>' + pinSvg() + f.name + '</h3>' +
            '<p>' + f.note + '</p>' +
            '<span class="fav-rating">' + starSvg(false) + f.rating + '</span>' +
          '</div>' +
        '</article>';
    });
    favGrid.innerHTML = html;
    favEmpty.hidden = shown !== 0;
  }

  favGrid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-fav]");
    if (!btn) return;
    var name = btn.getAttribute("data-fav");
    var card = btn.closest(".fav-card");
    card.classList.add("is-removing");
    setTimeout(function () {
      state.removedFavs.push(name);
      saveState();
      renderFavorites();
      showToast(name + " removed from favorites.");
    }, 260);
  });

  /* ============================================================
     REVIEWS
     ============================================================ */
  var reviewList = document.getElementById("reviewList");
  var starInput = document.getElementById("starInput");
  var selectedStars = 0;

  function renderReviews() {
    var all = state.userReviews.concat(reviews);
    var html = "";
    all.forEach(function (r) {
      var stars = "";
      for (var i = 1; i <= 5; i++) stars += starSvg(i > r.stars);
      html +=
        '<article class="review-card">' +
          '<div class="review-head">' +
            '<div><h3>' + r.trip + '</h3><small>' + r.date + '</small></div>' +
            '<span class="review-stars">' + stars + '</span>' +
          '</div>' +
          '<p>' + r.text + '</p>' +
          '<p class="review-foot">' + r.helpful + ' traveler' + (r.helpful === 1 ? "" : "s") + ' found this helpful</p>' +
        '</article>';
    });
    reviewList.innerHTML = html;
  }

  starInput.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-star]");
    if (!btn) return;
    selectedStars = parseInt(btn.getAttribute("data-star"), 10);
    starInput.querySelectorAll("[data-star]").forEach(function (b) {
      b.classList.toggle("is-lit", parseInt(b.getAttribute("data-star"), 10) <= selectedStars);
    });
  });

  document.getElementById("reviewForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!selectedStars) {
      showToast("Please pick a star rating first.");
      return;
    }
    var reviewTrip = document.getElementById("reviewTrip").value;
    state.userReviews.unshift({
      trip: reviewTrip,
      stars: selectedStars,
      date: "Just now",
      text: document.getElementById("reviewText").value.trim(),
      helpful: 0
    });
    saveState();
    track("review", "Posted a " + selectedStars + "-star review", reviewTrip);
    renderReviews();
    this.reset();
    selectedStars = 0;
    starInput.querySelectorAll("[data-star]").forEach(function (b) { b.classList.remove("is-lit"); });
    showToast("Review posted. Thanks for sharing!");
  });

  /* ============================================================
     NOTIFICATIONS
     ============================================================ */
  var notifList = document.getElementById("notifList");
  var notifDrop = document.getElementById("notifDrop");
  var notifDropList = document.getElementById("notifDropList");
  var topbarNotif = document.getElementById("topbarNotif");
  var notifBadges = ["menuNotifBadge", "dropNotifBadge", "topbarNotifBadge"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  var NOTIF_ICONS = {
    booking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>',
    payment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/></svg>',
    promo:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0l-7-7V4.5A1.5 1.5 0 0 1 5.1 3h9.1l7.2 7.2a2 2 0 0 1-.8 3.2Z"/><circle cx="8.5" cy="8" r="1.4"/></svg>',
    review:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 2.5Z"/></svg>',
    announce:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-7-4 16-6-4-3 4v-6Z"/><path d="m11 16 10-12"/></svg>'
  };

  /* admin announcements (ita_announcements — published from the admin
     Notifications panel) are merged into this user's notification feed */
  var ANNOUNCE_KEY = "ita_announcements";
  function relTime(ts) {
    var diff = Date.now() - ts;
    if (diff < 60000) return "Just now";
    if (diff < 3600000) return Math.floor(diff / 60000) + " min ago";
    if (diff < 86400000) return Math.floor(diff / 3600000) + " hours ago";
    if (diff < 7 * 86400000) return Math.floor(diff / 86400000) + " days ago";
    return fmtD(new Date(ts));
  }
  function adminAnnouncements() {
    var list = [];
    try { list = JSON.parse(localStorage.getItem(ANNOUNCE_KEY)) || []; } catch (e) { list = []; }
    if (!Array.isArray(list)) return [];
    return list.map(function (a) {
      var ts = a.ts || 0;
      return {
        kind: "announce",
        title: a.title || "Announcement",
        text: a.text || "",
        time: ts ? relTime(ts) : "",
        unread: ts > state.annRead
      };
    });
  }
  function allNotifications() {
    return adminAnnouncements().concat(notifications);
  }

  function unreadCount() {
    var annUnread = adminAnnouncements().filter(function (n) { return n.unread; }).length;
    var localUnread = state.notifsRead
      ? 0
      : notifications.filter(function (n) { return n.unread; }).length;
    return annUnread + localUnread;
  }
  function paintBadges() {
    var n = unreadCount();
    notifBadges.forEach(function (b) {
      b.hidden = n === 0;
      b.textContent = n;
    });
  }
  function renderNotifications() {
    var html = "";
    allNotifications().forEach(function (n) {
      var unread = n.kind === "announce" ? n.unread : (n.unread && !state.notifsRead);
      html +=
        '<div class="notif-card' + (unread ? " is-unread" : "") + '">' +
          '<span class="notif-icon ' + (n.kind === "promo" ? "promo" : n.kind === "announce" ? "promo" : n.kind === "payment" ? "warn" : "") + '">' + (NOTIF_ICONS[n.kind] || NOTIF_ICONS.booking) + '</span>' +
          '<div class="notif-body">' +
            '<strong>' + n.title + '</strong>' +
            '<p>' + n.text + '</p>' +
            '<time>' + n.time + '</time>' +
          '</div>' +
          '<span class="notif-dot" aria-hidden="true"></span>' +
        '</div>';
    });
    notifList.innerHTML = html;
    notifDropList.innerHTML = html || '<p class="notif-drop-empty">No notifications yet.</p>';
    paintBadges();
  }
  function pushNotification(title, text) {
    notifications.unshift({ kind: "booking", title: title, text: text, time: "Just now", unread: true });
    state.notifsRead = false;
    renderNotifications();
  }

  /* the topbar bell toggles a dropdown; the sidebar/user-menu items
     still open the full Notifications panel */
  function openNotifDrop() {
    closeUserMenu();
    notifDrop.hidden = false;
    topbarNotif.setAttribute("aria-expanded", "true");
  }
  function closeNotifDrop() {
    if (!notifDrop) return;
    notifDrop.hidden = true;
    topbarNotif.setAttribute("aria-expanded", "false");
  }
  topbarNotif.addEventListener("click", function (e) {
    e.stopPropagation();
    if (notifDrop.hidden) openNotifDrop(); else closeNotifDrop();
  });

  function markAllRead() {
    state.notifsRead = true;
    state.annRead = Date.now();
    saveState();
    renderNotifications();
    showToast("All notifications marked as read.");
  }
  document.getElementById("markAllRead").addEventListener("click", markAllRead);
  document.getElementById("dropMarkAllRead").addEventListener("click", markAllRead);
  document.getElementById("notifViewAll").addEventListener("click", function () {
    closeNotifDrop();
    showPanel("notifications");
  });

  /* ============================================================
     PAYMENT METHODS
     ============================================================ */
  var payList = document.getElementById("payList");

  function allPayments() {
    var list = payments.concat(state.extraCards);
    return list.filter(function (p) { return state.removedCards.indexOf(p.label) === -1; });
  }
  function renderPayments() {
    var list = allPayments();
    var html = "";
    list.forEach(function (p) {
      html +=
        '<div class="pay-card ' + p.cls + '">' +
          '<span class="pay-brand">' + p.brand + '</span>' +
          '<div class="pay-info"><strong>' + p.label + '</strong><small>' + p.sub + '</small></div>' +
          (p.primary ? '<span class="pay-default">Default</span>' : "") +
          '<button type="button" class="pay-remove" data-pay="' + p.label + '" aria-label="Remove ' + p.label + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 13h8l1-13"/></svg>' +
          '</button>' +
        '</div>';
    });
    payList.innerHTML = html || '<p class="panel-empty">No saved payment methods.</p>';
  }

  payList.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-pay]");
    if (!btn) return;
    var label = btn.getAttribute("data-pay");
    state.removedCards.push(label);
    saveState();
    renderPayments();
    showToast(label + " removed.");
  });

  var cardNumber = document.getElementById("cardNumber");
  cardNumber.addEventListener("input", function () {
    var v = this.value.replace(/\D/g, "").slice(0, 16);
    this.value = v.replace(/(.{4})/g, "$1 ").trim();
  });
  document.getElementById("cardExpiry").addEventListener("input", function () {
    var v = this.value.replace(/\D/g, "").slice(0, 4);
    this.value = v.length > 2 ? v.slice(0, 2) + "/" + v.slice(2) : v;
  });
  document.getElementById("cardCvv").addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 4);
  });

  document.getElementById("payForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var num = cardNumber.value.replace(/\s/g, "");
    if (num.length < 12) {
      showToast("Please enter a valid card number.");
      return;
    }
    state.extraCards.push({
      brand: "CARD",
      cls: "master",
      label: "Card ···· " + num.slice(-4),
      sub: "Expires " + document.getElementById("cardExpiry").value + " · " + (document.getElementById("cardName").value || session.name),
      primary: false
    });
    saveState();
    track("payment", "Added a payment method", "Card ···· " + num.slice(-4));
    renderPayments();
    this.reset();
    showToast("Card saved to this browser.");
  });

  /* ============================================================
     SETTINGS
     ============================================================ */
  ["prefBooking", "prefPromo", "prefReceipt"].forEach(function (id) {
    var el = document.getElementById(id);
    if (id in state.prefs) el.checked = !!state.prefs[id];
    el.addEventListener("change", function () {
      state.prefs[id] = el.checked;
      saveState();
      showToast("Preference saved.");
    });
  });

  document.getElementById("profileForm").addEventListener("submit", function (e) {
    e.preventDefault();
    session.name = document.getElementById("setName").value.trim() || session.name;
    session.email = document.getElementById("setEmail").value.trim() || session.email;
    session.phone = document.getElementById("setPhone").value.trim();
    session.location = document.getElementById("setLocation").value.trim();
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    paintUser();
    track("profile", "Updated profile", session.email);
    showToast("Profile updated.");
  });

  document.getElementById("passwordForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var pwNew = document.getElementById("pwNew").value;
    var pwConfirm = document.getElementById("pwConfirm").value;
    if (pwNew !== pwConfirm) {
      showToast("New passwords do not match.");
      return;
    }
    /* update demo + locally registered accounts */
    var users = [];
    try { users = JSON.parse(localStorage.getItem("ita_users")) || []; } catch (err) { users = []; }
    var found = false;
    users.forEach(function (u) {
      if (u.email === session.email && u.password === document.getElementById("pwCurrent").value) {
        u.password = pwNew;
        found = true;
      }
    });
    if (found) localStorage.setItem("ita_users", JSON.stringify(users));
    if (!found && !(session.email === "demo@impacttravelasia.com" && document.getElementById("pwCurrent").value === "demo123")) {
      showToast("Current password is incorrect.");
      return;
    }
    this.reset();
    showToast("Password updated for this demo session.");
  });

  document.getElementById("resetDemo").addEventListener("click", function () {
    localStorage.removeItem(STATE_KEY);
    showToast("Demo data reset. Reloading…");
    setTimeout(function () { location.reload(); }, 900);
  });

  /* ============================================================
     HELP & SUPPORT
     ============================================================ */
  document.getElementById("faqList").addEventListener("toggle", function (e) {
    if (e.target.open) {
      this.querySelectorAll("details").forEach(function (d) {
        if (d !== e.target) d.open = false;
      });
    }
  }, true);

  document.getElementById("helpTicketBtn").addEventListener("click", function () {
    showToast("Demo only — support tickets are not connected yet.");
  });

  /* ============================================================
     LOG OUT
     ============================================================ */
  ["logoutBtn", "dropLogoutBtn"].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", function () {
      localStorage.removeItem(SESSION_KEY);
      location.replace("index.php");
    });
  });

  /* ---------- Initial render ---------- */
  renderBookings();
  renderFavorites();
  renderReviews();
  renderNotifications();
  renderPayments();

  /* deep link: open the panel named in the URL hash (e.g. dashboard.php#reviews) */
  var initialPanel = location.hash.replace("#", "");
  if (initialPanel && document.getElementById("panel-" + initialPanel)) {
    showPanel(initialPanel);
  }

  /* deep link from the landing page: dashboard.php?book=<cat>&listing=<name>
     opens the booking modal with that listing pre-selected */
  var qsBook = new URLSearchParams(location.search).get("book");
  if (qsBook && BOOKING_CATEGORIES[qsBook]) {
    showPanel("bookings");
    openBookModal(qsBook, new URLSearchParams(location.search).get("listing") || "");
  }
})();
