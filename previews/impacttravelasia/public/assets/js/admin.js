/* ============================================================
   IMPACT TRAVEL ASIA — Super Admin Dashboard
   Central monitoring hub wired to the platform's real data
   stores (localStorage keys shared with the user side):

     ita_users         registered accounts (main.js)
     ita_activity      tracked events — logins, signups, bookings,
                       cancels, reviews, payments, admin actions
     ita_dash_state    user-dashboard state: userBookings,
                       cancelledRefs, userReviews, cards, prefs
     ita_listings      admin-published listings
     ita_admin_state   suspensions, hidden reviews, booking
                       status overrides, deactivated listings
     ita_maintenance   maintenance requests & assignments
     ita_announcements announcements pushed to user dashboards

   No sample stats: every figure below is computed from those
   records. Seeded demo records are merged underneath exactly
   like the customer-facing pages do.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Session guard ---------- */
  var SESSION_KEY = "ita_session";
  var session = null;
  try { session = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { /* corrupted */ }
  if (!session || session.role !== "admin") {
    location.replace("index.php");
    return;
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

  /* ---------- Storage keys ---------- */
  var USERS_KEY     = "ita_users";          /* accounts registered on this device */
  var ACTIVITY_KEY  = "ita_activity";       /* tracked user + admin actions */
  var DASH_STATE_KEY= "ita_dash_state";     /* user-dashboard persisted state */
  var ADMIN_STATE_KEY = "ita_admin_state";  /* admin-side flags & overrides */
  var LISTINGS_KEY  = "ita_listings";       /* admin-published listings */
  var MAINT_KEY     = "ita_maintenance";    /* maintenance requests */
  var ANNOUNCE_KEY  = "ita_announcements";  /* announcements pushed to users */

  var adminState;
  try { adminState = JSON.parse(localStorage.getItem(ADMIN_STATE_KEY)) || {}; } catch (e) { adminState = {}; }
  if (typeof adminState.overrides !== "object" || !adminState.overrides) adminState.overrides = {};
  if (typeof adminState.bookingStatus !== "object" || !adminState.bookingStatus) adminState.bookingStatus = {};
  if (!Array.isArray(adminState.deleted))        adminState.deleted = [];
  if (!Array.isArray(adminState.hiddenReviews))  adminState.hiddenReviews = [];
  if (!Array.isArray(adminState.offListings))    adminState.offListings = [];
  function saveAdminState() { localStorage.setItem(ADMIN_STATE_KEY, JSON.stringify(adminState)); }

  /* admin actions are tracked too — visible in the activity log */
  function track(title, text, kind) {
    var log = [];
    try { log = JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || []; } catch (e) { log = []; }
    log.unshift({
      kind: kind || "admin",
      name: session.name || "System Admin",
      email: session.email,
      title: title,
      text: text || "",
      ts: Date.now()
    });
    if (log.length > 300) log.length = 300;
    try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(log)); } catch (e) { /* full */ }
  }

  /* ---------- Helpers ---------- */
  var DAY = 86400000, MIN = 60000;
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function initials(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "U";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }
  function peso(n) { return "₱" + n.toLocaleString("en-US"); }
  function priceNum(p) { return typeof p === "number" ? p : parseFloat(String(p).replace(/[^\d.]/g, "")) || 0; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmtDate(ts) {
    var d = new Date(ts);
    return MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }
  function fmtDateTime(ts) {
    var d = new Date(ts);
    var h = d.getHours(), m = d.getMinutes();
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return fmtDate(ts) + " · " + h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }
  function timeAgo(ts) {
    var diff = Date.now() - ts;
    if (diff < MIN) return "Just now";
    if (diff < 60 * MIN) {
      var m = Math.floor(diff / MIN);
      return m + (m === 1 ? " min ago" : " mins ago");
    }
    if (diff < DAY) {
      var h = Math.floor(diff / (60 * MIN));
      return h + (h === 1 ? " hour ago" : " hours ago");
    }
    if (diff < 7 * DAY) {
      var d = Math.floor(diff / DAY);
      return d + (d === 1 ? " day ago" : " days ago");
    }
    return fmtDate(ts);
  }
  function joinedLabel(ts) {
    return (Date.now() - ts < 14 * DAY) ? timeAgo(ts) : fmtDate(ts);
  }
  function avatarIdx(email) {
    var h = 0;
    for (var i = 0; i < email.length; i++) h = (h + email.charCodeAt(i)) % 997;
    return h % 6;
  }
  function startOfDay(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); }

  /* ---------- Admin identity ---------- */
  function paintAdmin() {
    var ini = initials(session.name);
    document.getElementById("adminName").textContent = session.name || "System Admin";
    document.getElementById("adminEmail").textContent = session.email;
    document.getElementById("adminAvatar").textContent = ini;
    document.getElementById("topbarAvatar").textContent = ini;
    document.getElementById("adminSetName").value = session.name || "";
    document.getElementById("adminSetEmail").value = session.email || "";
  }
  paintAdmin();

  /* ---------- Panel navigation ---------- */
  var menuItems = Array.prototype.slice.call(document.querySelectorAll(".dash-menu .menu-item"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".dash-panel"));
  var panelTitle = document.getElementById("panelTitle");
  var panelSub = document.getElementById("panelSub");
  var sidebar = document.getElementById("dashSidebar");
  var scrim = document.getElementById("dashScrim");
  var burger = document.getElementById("dashBurger");
  var activePanel = "dashboard";

  var PANEL_RENDERERS = {
    dashboard:    function () { renderDashboard(); },
    bookings:     function () { renderAdminBookings(); },
    users:        function () { renderUsers(); },
    listings:     function () { renderListings(); },
    transactions: function () { renderTransactions(); },
    reports:      function () { renderReports(); },
    notifications:function () { renderAnnouncements(); },
    maintenance:  function () { renderMaintenance(); },
    activity:     function () { renderActivity(); },
    reviews:      function () { renderAdminReviews(); }
  };

  function renderPanel(name) {
    if (PANEL_RENDERERS[name]) PANEL_RENDERERS[name]();
    renderBadges();
  }

  function showPanel(name) {
    activePanel = name;
    menuItems.forEach(function (item) {
      item.classList.toggle("is-active", item.getAttribute("data-panel") === name);
    });
    panels.forEach(function (panel) {
      var active = panel.id === "panel-" + name;
      panel.classList.toggle("is-active", active);
      if (active) {
        panelTitle.innerHTML = panel.getAttribute("data-title");
        panelSub.textContent = panel.getAttribute("data-sub");
      }
    });
    /* re-render on open so tracked events and admin changes are always fresh */
    renderPanel(name);
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  menuItems.forEach(function (item) {
    item.addEventListener("click", function () {
      showPanel(item.getAttribute("data-panel"));
    });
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
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeSidebar(); closeUserModal(); }
  });

  /* ============================================================
     SEED DATA — demo platform records.
     Live data (local accounts, bookings, activity) is merged on top.
     `ts` = when the booking was placed; `status` = lifecycle state.
     ============================================================ */
  var IMG = "public/assets/images/";
  var now = Date.now();

  var seedUsers = [
    { name: "Alex Traveler",  email: "demo@impacttravelasia.com",  location: "Manila, Philippines",
      joined: Date.parse("2025-03-12"), online: true,  baseStatus: "active",    demo: true },
    { name: "Maria Santos",   email: "maria.santos@example.ph",    location: "Cebu City",
      joined: Date.parse("2025-04-02"), online: true,  baseStatus: "active",    lastActive: "12 mins ago" },
    { name: "John Reyes",     email: "john.reyes@example.ph",      location: "Davao City",
      joined: Date.parse("2025-05-18"), online: false, baseStatus: "active",    lastActive: "3 hours ago" },
    { name: "Anna Cruz",      email: "anna.cruz@example.ph",       location: "Makati",
      joined: Date.parse("2025-06-30"), online: false, baseStatus: "active",    lastActive: "Yesterday" },
    { name: "Miguel Torres",  email: "miguel.torres@example.ph",   location: "Iloilo City",
      joined: Date.parse("2025-08-14"), online: false, baseStatus: "suspended", lastActive: "Nov 20, 2026" },
    { name: "Sofia Lim",      email: "sofia.lim@example.ph",       location: "Boracay Island",
      joined: now - 1 * DAY,            online: true,  baseStatus: "active",    lastActive: "Online now" },
    { name: "Jenna Yu",       email: "jenna.yu@example.ph",        location: "Siargao Island",
      joined: now - 3 * DAY,            online: false, baseStatus: "active",    lastActive: "5 hours ago" },
    { name: "Paolo Mendoza",  email: "paolo.mendoza@example.ph",   location: "Baguio City",
      joined: now - 6 * DAY,            online: false, baseStatus: "active",    lastActive: "2 days ago" }
  ];

  /* mirrors the bookings a signed-in demo user sees on dashboard.php,
     plus bookings belonging to the other seeded users */
  var seedBookings = [
    { ref: "ITA-2026-8841", title: "Azure Sands Resort Condo",   type: "Condo Stay",        place: "Boracay Island",
      dates: "Dec 18 – 22, 2026 · 4 nights", guests: "2 guests",        price: "₱18,500", status: "upcoming",
      img: IMG + "02_condo_booking.jpg",      user: "Alex Traveler", email: "demo@impacttravelasia.com",
      ts: Date.parse("2026-11-20T10:15:00") },
    { ref: "ITA-2027-0117", title: "Island Hopping — Tour A",    type: "Tourist Spot",      place: "El Nido, Palawan",
      dates: "Jan 9, 2027 · Whole day",      guests: "2 guests",        price: "₱3,200",  status: "upcoming",
      img: IMG + "03_tourist_spot_booking.jpg", user: "Alex Traveler", email: "demo@impacttravelasia.com",
      ts: Date.parse("2026-12-02T14:30:00") },
    { ref: "ITA-2026-7302", title: "Toyota Vios — Self Drive",   type: "Car Rental",        place: "Cebu City",
      dates: "Nov 14 – 16, 2026 · 3 days",   guests: "Unlimited mileage", price: "₱6,600", status: "completed",
      img: IMG + "04_car_rental.jpg",        user: "Alex Traveler", email: "demo@impacttravelasia.com",
      ts: Date.parse("2026-11-05T09:00:00") },
    { ref: "ITA-2026-6119", title: "Honda Click 125i",           type: "Motorcycle Rental", place: "Siargao Island",
      dates: "Oct 3 – 6, 2026 · 4 days",     guests: "Helmets included", price: "₱2,400",  status: "completed",
      img: IMG + "05_motorcycle_booking.jpg", user: "Alex Traveler", email: "demo@impacttravelasia.com",
      ts: Date.parse("2026-09-28T11:45:00") },
    { ref: "ITA-2026-5044", title: "Pineview Suites — Weekend Stay", type: "Condo Stay",    place: "Baguio City",
      dates: "Sep 12 – 13, 2026 · 2 nights", guests: "2 guests",        price: "₱4,800",  status: "cancelled",
      img: IMG + "09_baguio_destination.jpg", user: "Alex Traveler", email: "demo@impacttravelasia.com",
      ts: Date.parse("2026-08-30T18:20:00") },
    { ref: "ITA-2026-9012", title: "Marina Bay Residences",      type: "Condo Stay",        place: "Cebu City",
      dates: "Dec 27 – 30, 2026 · 3 nights", guests: "4 guests",        price: "₱9,300",  status: "upcoming",
      img: IMG + "02_condo_booking.jpg",      user: "Maria Santos", email: "maria.santos@example.ph",
      ts: Date.parse("2026-12-04T16:05:00") },
    { ref: "ITA-2026-8870", title: "Boracay Sunset Paraw Sailing", type: "Tourist Spot",    place: "Boracay Island",
      dates: "Dec 21, 2026 · Whole day",     guests: "3 travelers",     price: "₱3,600",  status: "upcoming",
      img: IMG + "03_tourist_spot_booking.jpg", user: "Sofia Lim", email: "sofia.lim@example.ph",
      ts: now - 42 * MIN },
    { ref: "ITA-2026-7209", title: "Toyota Innova — With Driver", type: "Car Rental",       place: "Manila",
      dates: "Nov 28 – 30, 2026 · 3 days",   guests: "1 vehicle",       price: "₱10,500", status: "completed",
      img: IMG + "04_car_rental.jpg",        user: "John Reyes", email: "john.reyes@example.ph",
      ts: Date.parse("2026-11-15T13:10:00") },
    { ref: "ITA-2026-6890", title: "Yamaha NMAX 155",            type: "Motorcycle Rental", place: "Cebu City",
      dates: "Nov 5 – 8, 2026 · 4 days",     guests: "1 bike",          price: "₱3,000",  status: "completed",
      img: IMG + "05_motorcycle_booking.jpg", user: "Anna Cruz", email: "anna.cruz@example.ph",
      ts: Date.parse("2026-10-28T15:40:00") },
    { ref: "ITA-2026-5421", title: "Cloud 9 Beachfront Loft",    type: "Condo Stay",        place: "Siargao Island",
      dates: "Oct 20 – 23, 2026 · 3 nights", guests: "2 guests",        price: "₱8,400",  status: "cancelled",
      img: IMG + "02_condo_booking.jpg",      user: "Miguel Torres", email: "miguel.torres@example.ph",
      ts: Date.parse("2026-10-10T08:25:00") },
    { ref: "ITA-2026-9330", title: "Baguio City Tour — Full Day", type: "Tourist Spot",     place: "Baguio City",
      dates: "Dec 12, 2026 · Whole day",     guests: "2 travelers",     price: "₱1,900",  status: "upcoming",
      img: IMG + "03_tourist_spot_booking.jpg", user: "Paolo Mendoza", email: "paolo.mendoza@example.ph",
      ts: Date.parse("2026-11-30T12:00:00") },
    { ref: "ITA-2026-6777", title: "Nissan Navara 4x4",          type: "Car Rental",        place: "Davao City",
      dates: "Nov 2 – 5, 2026 · 4 days",     guests: "1 vehicle",       price: "₱15,200", status: "completed",
      img: IMG + "04_car_rental.jpg",        user: "Jenna Yu", email: "jenna.yu@example.ph",
      ts: Date.parse("2026-10-26T17:35:00") }
  ];

  var seedReviews = [
    { id: "r1", user: "Alex Traveler", email: "demo@impacttravelasia.com",
      trip: "Toyota Vios Rental — Cebu", stars: 5, date: "Nov 17, 2026",
      text: "Pickup was fast and the car was spotless. Driving around Cebu was the best part of the trip!", helpful: 4 },
    { id: "r2", user: "Alex Traveler", email: "demo@impacttravelasia.com",
      trip: "Honda Click 125i — Siargao", stars: 4, date: "Oct 7, 2026",
      text: "Great scooter for the island roads. Helmets were included — wish the drop-off point was closer to General Luna though.", helpful: 2 },
    { id: "r3", user: "Maria Santos", email: "maria.santos@example.ph",
      trip: "Azure Sands Resort Condo — Boracay", stars: 5, date: "Dec 2, 2026",
      text: "Stunning view of White Beach from the balcony. Booking through IMPACT was effortless.", helpful: 11 },
    { id: "r4", user: "John Reyes", email: "john.reyes@example.ph",
      trip: "El Nido Island Hopping — Tour A", stars: 5, date: "Nov 26, 2026",
      text: "The lagoons were unreal. Our guide knew exactly when to hit each stop to avoid the crowds.", helpful: 8 },
    { id: "r5", user: "Miguel Torres", email: "miguel.torres@example.ph",
      trip: "Toyota Innova — With Driver", stars: 1, date: "Oct 30, 2026",
      text: "Driver arrived an hour late and the A/C barely worked. Very disappointing.", helpful: 1 },
    { id: "r6", user: "Anna Cruz", email: "anna.cruz@example.ph",
      trip: "Baguio City Tour — Full Day", stars: 4, date: "Oct 15, 2026",
      text: "Well-paced tour and a friendly driver. Would have liked more time at the strawberry farm.", helpful: 3 }
  ];

  /* seeded platform activity — local events recorded on this device are merged on top */
  var seedActivity = [
    { kind: "login",   name: "Maria Santos",  email: "maria.santos@example.ph",  title: "Logged in", text: "", ts: now - 12 * MIN },
    { kind: "booking", name: "Sofia Lim",     email: "sofia.lim@example.ph",     title: "Booked Boracay Sunset Paraw Sailing", text: "Boracay Island · Dec 21, 2026 · ₱3,600 · ref ITA-2026-8870", ts: now - 42 * MIN },
    { kind: "login",   name: "Alex Traveler", email: "demo@impacttravelasia.com", title: "Logged in", text: "", ts: now - 2 * 60 * MIN },
    { kind: "review",  name: "Maria Santos",  email: "maria.santos@example.ph",  title: "Posted a 5-star review", text: "Azure Sands Resort Condo — Boracay", ts: now - 5 * 60 * MIN },
    { kind: "signup",  name: "Paolo Mendoza", email: "paolo.mendoza@example.ph", title: "Created an account", text: "", ts: now - 6 * DAY },
    { kind: "booking", name: "John Reyes",    email: "john.reyes@example.ph",    title: "Booked Toyota Innova — With Driver", text: "Manila · Nov 28 – 30, 2026 · ₱10,500 · ref ITA-2026-7209", ts: now - 7 * DAY },
    { kind: "payment", name: "Anna Cruz",     email: "anna.cruz@example.ph",     title: "Added a payment method", text: "GCash Wallet", ts: now - 9 * DAY },
    { kind: "cancel",  name: "Miguel Torres", email: "miguel.torres@example.ph", title: "Cancelled booking ITA-2026-5421", text: "Cloud 9 Beachfront Loft — Siargao Island", ts: now - 12 * DAY },
    { kind: "signup",  name: "Jenna Yu",      email: "jenna.yu@example.ph",      title: "Created an account", text: "", ts: now - 3 * DAY },
    { kind: "booking", name: "Jenna Yu",      email: "jenna.yu@example.ph",      title: "Booked Nissan Navara 4x4", text: "Davao City · Nov 2 – 5, 2026 · ₱15,200 · ref ITA-2026-6777", ts: now - 2 * DAY }
  ];

  /* ============================================================
     DATA ASSEMBLY — merge localStorage on top of the seed data
     ============================================================ */
  function getLocalUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch (e) { return []; }
  }
  function getLocalActivity() {
    try { return JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || []; } catch (e) { return []; }
  }
  function getDashState() {
    try { return JSON.parse(localStorage.getItem(DASH_STATE_KEY)) || {}; } catch (e) { return {}; }
  }
  function getListings() {
    var l = [];
    try { l = JSON.parse(localStorage.getItem(LISTINGS_KEY)) || []; } catch (e) { l = []; }
    return Array.isArray(l) ? l : [];
  }
  function getMaintenance() {
    try { var m = JSON.parse(localStorage.getItem(MAINT_KEY)) || []; return Array.isArray(m) ? m : []; }
    catch (e) { return []; }
  }
  function saveMaintenance(list) {
    try { localStorage.setItem(MAINT_KEY, JSON.stringify(list)); } catch (e) { /* full */ }
  }
  function getAnnouncements() {
    try { var a = JSON.parse(localStorage.getItem(ANNOUNCE_KEY)) || []; return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  }
  function saveAnnouncements(list) {
    try { localStorage.setItem(ANNOUNCE_KEY, JSON.stringify(list)); } catch (e) { /* full */ }
  }

  function findUser(list, email) {
    for (var i = 0; i < list.length; i++) if (list[i].email === email) return list[i];
    return null;
  }

  /* every known user: seeds + accounts registered on this device */
  function allUsers() {
    var list = seedUsers.slice();
    getLocalUsers().forEach(function (u) {
      if (!findUser(list, u.email)) {
        list.push({
          name: u.name, email: u.email, location: "Registered on this device",
          joined: u.joined || now, online: false, baseStatus: "active", local: true
        });
      }
    });
    return list;
  }
  function visibleUsers() {
    return allUsers().filter(function (u) {
      return adminState.deleted.indexOf(u.email) === -1;
    });
  }

  /* ---------- Booking normalization ----------
     Bookings made by the signed-in user live in ita_dash_state.userBookings.
     New ones carry ts + user/email; older ones are attributed by matching
     the booking's ref against "ref <REF>" in tracked booking events.      */
  var TYPE_TO_CAT = {
    "Condo Stay":        "Condo Booking",
    "Tourist Spot":      "Tourist Spot Booking",
    "Car Rental":        "Car Rental Booking",
    "Motorcycle Rental": "Motorcycle Booking",
    "Restaurant":        "Restaurant Booking"
  };
  var CAT_LABEL = {
    "Condo Booking":        "Condo Stay",
    "Tourist Spot Booking": "Tourist Spot",
    "Car Rental Booking":   "Car Rental",
    "Motorcycle Booking":   "Motorcycle",
    "Restaurant Booking":   "Restaurant"
  };

  /* booking refs written into booking activity text as "ref ITA-..." */
  function bookerFromActivity(ref) {
    var events = getLocalActivity();
    for (var i = 0; i < events.length; i++) {
      var ev = events[i];
      if (ev.kind === "booking" && ev.text && ev.text.indexOf(ref) !== -1) {
        return { name: ev.name, email: ev.email };
      }
    }
    return null;
  }

  /* creation time of a booking: explicit ts, else the service start date
     parsed out of the "Dec 18 – 22, 2026" schedule string minus a lead time */
  function bookingTs(b) {
    if (b.ts) return b.ts;
    var m = /([A-Z][a-z]{2})\s+(\d{1,2})(?:[^0-9,]+\d{1,2})?,\s*(\d{4})/.exec(b.dates || "");
    if (m) {
      var mi = MONTHS.indexOf(m[1]);
      if (mi !== -1) return new Date(+m[3], mi, +m[2]).getTime() - 5 * DAY;
    }
    var y = /ITA-(\d{4})-/.exec(b.ref || "");
    return y ? Date.parse(y[1] + " Jan 1") : now;
  }

  /* effective lifecycle status — admin overrides first, then the record's
     own status. userBookings cancelled on the user side arrive here through
     cancelledRefs (applied when assembling allBookings). */
  function effStatus(b) {
    if (b.userCancelled) return "cancelled";
    return adminState.bookingStatus[b.ref] || b.status;
  }

  function allBookings() {
    var dash = getDashState();
    var cancelled = Array.isArray(dash.cancelledRefs) ? dash.cancelledRefs : [];
    var local = Array.isArray(dash.userBookings) ? dash.userBookings : [];
    var merged = local.map(function (b) {
      var copy = {};
      for (var k in b) copy[k] = b[k];
      if (!copy.user || !copy.email) {
        var booker = bookerFromActivity(copy.ref);
        copy.user  = copy.user  || (booker && booker.name)  || session.name || "Local User";
        copy.email = copy.email || (booker && booker.email) || "";
      }
      if (cancelled.indexOf(copy.ref) !== -1) {
        copy.status = "cancelled";
        copy.userCancelled = true;
      }
      copy.ts = bookingTs(copy);
      copy.cat = copy.cat || TYPE_TO_CAT[copy.type] || "";
      return copy;
    });
    var seeds = seedBookings.map(function (b) {
      var copy = {};
      for (var k in b) copy[k] = b[k];
      copy.cat = copy.cat || TYPE_TO_CAT[copy.type] || "";
      return copy;
    });
    return merged.concat(seeds);
  }

  /* one transaction per booking — payment status derived from the
     booking lifecycle: confirmed/completed = paid, upcoming = pending,
     cancelled/rejected = refunded. Never double-counted (keyed by ref). */
  function txStatus(b) {
    var s = effStatus(b);
    if (s === "cancelled" || s === "rejected") return "refunded";
    if (s === "upcoming") return "pending";
    return "paid";
  }
  function allTransactions() {
    return allBookings().map(function (b) {
      return {
        ref: b.ref, user: b.user, email: b.email, title: b.title,
        cat: b.cat, type: b.type, place: b.place, dates: b.dates,
        amount: priceNum(b.price), status: txStatus(b), ts: bookingTs(b)
      };
    }).sort(function (a, b) { return b.ts - a.ts; });
  }

  function allReviews() {
    var dash = getDashState();
    var local = Array.isArray(dash.userReviews) ? dash.userReviews : [];
    var merged = local.map(function (r, i) {
      return {
        id: "local-" + i,
        user: "Alex Traveler", email: "demo@impacttravelasia.com",
        trip: r.trip, stars: r.stars, date: r.date, text: r.text, helpful: r.helpful
      };
    });
    return merged.concat(seedReviews);
  }

  function allActivity() {
    return getLocalActivity().concat(seedActivity)
      .sort(function (a, b) { return b.ts - a.ts; });
  }

  /* map: email -> timestamp of that user's most recent tracked action */
  function latestActivityMap() {
    var map = {};
    allActivity().forEach(function (ev) {
      if (ev.email && (!map[ev.email] || ev.ts > map[ev.email])) map[ev.email] = ev.ts;
    });
    return map;
  }

  function userStatus(u) {
    if (adminState.overrides[u.email]) return adminState.overrides[u.email];
    if (u.baseStatus === "suspended") return "suspended";
    if (now - u.joined < 14 * DAY) return "new";
    return "active";
  }
  function isOnline(u, latest) {
    if (latest[u.email] && now - latest[u.email] < 15 * MIN) return true;
    return !!u.online;
  }
  function userBookings(email) {
    return allBookings().filter(function (b) { return b.email === email; });
  }
  function userSpent(email) {
    var spent = 0;
    userBookings(email).forEach(function (b) {
      if (txStatus(b) !== "refunded") spent += priceNum(b.price);
    });
    return spent;
  }

  /* ============================================================
     DATE RANGE — shared by the dashboard + reports panels
     ============================================================ */
  function boundsFor(key, from, to) {
    var today = startOfDay(new Date());
    switch (key) {
      case "today":     return { s: today, e: today + DAY, label: "Today — " + fmtDate(today) };
      case "7d":        return { s: today - 6 * DAY,  e: today + DAY, label: "Last 7 days" };
      case "30d":       return { s: today - 29 * DAY, e: today + DAY, label: "Last 30 days" };
      case "month": {
        var d = new Date();
        var s = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
        return { s: s, e: today + DAY, label: "This month — " + MONTHS[d.getMonth()] + " " + d.getFullYear() };
      }
      case "lastmonth": {
        var d2 = new Date();
        var s2 = new Date(d2.getFullYear(), d2.getMonth() - 1, 1).getTime();
        var e2 = new Date(d2.getFullYear(), d2.getMonth(), 1).getTime();
        var pd = new Date(s2);
        return { s: s2, e: e2, label: "Last month — " + MONTHS[pd.getMonth()] + " " + pd.getFullYear() };
      }
      case "custom": {
        if (!from || !to) return null;
        var fs = new Date(from + "T00:00:00").getTime();
        var te = new Date(to + "T00:00:00").getTime() + DAY;
        if (isNaN(fs) || isNaN(te) || te <= fs) return null;
        return { s: fs, e: te, label: fmtDate(fs) + " – " + fmtDate(te - DAY) };
      }
      default: return { s: -Infinity, e: Infinity, label: "All time" };
    }
  }

  /* one controller per filter bar (dashboard + reports have their own) */
  function makeRangeFilter(prefix, defaultKey, onChange) {
    var tabs   = document.getElementById(prefix + "Tabs");
    var inputs = document.getElementById(prefix + "Inputs");
    var fromEl = document.getElementById(prefix + "From");
    var toEl   = document.getElementById(prefix + "To");
    var label  = document.getElementById(prefix + "Label");
    var state = { key: defaultKey, from: "", to: "" };

    function bounds() {
      var b = boundsFor(state.key, state.from, state.to);
      return b || { s: -Infinity, e: Infinity, label: "All time" };
    }
    function test(ts) { var b = bounds(); return ts >= b.s && ts < b.e; }

    function paintLabel() {
      if (state.key === "custom") {
        var b = boundsFor("custom", state.from, state.to);
        label.textContent = b ? b.label : "Pick a start and end date";
      } else {
        label.textContent = bounds().label;
      }
    }
    function refresh() { paintLabel(); onChange(); }
    tabs.addEventListener("click", function (e) {
      var tab = e.target.closest(".filter-tab");
      if (!tab) return;
      state.key = tab.getAttribute("data-range");
      tabs.querySelectorAll(".filter-tab").forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
      });
      inputs.hidden = state.key !== "custom";
      if (state.key === "custom") {
        if (!state.from) state.from = fromEl.value = new Date().toISOString().slice(0, 10);
        if (!state.to)   state.to   = toEl.value   = new Date().toISOString().slice(0, 10);
      }
      if (state.key !== "custom" || (fromEl.value && toEl.value)) refresh();
      else paintLabel();
    });
    document.getElementById(prefix + "Apply").addEventListener("click", function () {
      state.from = fromEl.value;
      state.to = toEl.value;
      refresh();
    });
    paintLabel();
    return { test: test, bounds: bounds, state: state };
  }

  /* ============================================================
     SHARED SVG BITS
     ============================================================ */
  function pinSvg() {
    return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
  }
  function calSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>';
  }
  function userSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  }
  function starSvg(off) {
    return '<svg viewBox="0 0 24 24" fill="currentColor" class="' + (off ? "star-off" : "") + '"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg>';
  }
  var KIND_ICONS = {
    login:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H15"/><path d="m10 8-4 4 4 4M6 12h14"/></svg>',
    signup:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>',
    booking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>',
    cancel:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>',
    review:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 2.5Z"/></svg>',
    payment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/></svg>',
    profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    admin:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4.5 4.7v5.6c0 4.7 3.2 9 7.5 10.7 4.3-1.7 7.5-6 7.5-10.7V4.7L12 2Z"/></svg>',
    maintenance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4.5 4.5 0 0 0-6 5.7L3 17.7V21h3.3l5.7-5.7a4.5 4.5 0 0 0 5.7-6l-3.2 3.2-2.5-.6-.6-2.5 3.3-3.1Z"/></svg>',
    announce: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-7-4 16-6-4-3 4v-6Z"/><path d="m11 16 10-12"/></svg>',
    listing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>'
  };

  function feedItem(ev) {
    return '<div class="feed-item">' +
      '<span class="feed-icon k-' + esc(ev.kind) + '">' + (KIND_ICONS[ev.kind] || KIND_ICONS.profile) + '</span>' +
      '<div class="feed-body">' +
        '<strong>' + esc(ev.name) + '</strong> <span class="feed-title">' + esc(ev.title) + '</span>' +
        (ev.text ? '<p>' + esc(ev.text) + '</p>' : '') +
        '<time>' + timeAgo(ev.ts) + '</time>' +
      '</div>' +
    '</div>';
  }

  function statusChip(status) {
    var label = status === "upcoming" ? "pending" : status;
    return '<span class="status-chip status-' + esc(status) + '"><i class="status-dot" aria-hidden="true"></i>' + label + '</span>';
  }

  /* ============================================================
     DASHBOARD — KPIs, trends, categories, recent activity,
     recent bookings, top services. Driven by the date filter.
     ============================================================ */
  var range = makeRangeFilter("range", "all", function () {
    renderDashboard();
  });
  var trendGrain = "day";
  var firstPaint = true;   /* draw-in chart animations run on first render only */
  var lastBuckets = [];    /* last trend buckets — read back by the hover tooltip */

  function rangeBookings() {
    return allBookings().filter(function (b) { return range.test(bookingTs(b)); });
  }

  /* ---------- KPI deltas: current window vs the previous one ----------
     A bounded range (today, 7d, 30d, custom…) is compared against the
     equal-length period right before it. "All time" has no prior period,
     so it compares the last 30 days vs the 30 days before. */
  function kpiWindows() {
    var b = range.bounds();
    if (b.s === -Infinity) {
      return { cs: now - 30 * DAY, ce: Infinity, ps: now - 60 * DAY, pe: now - 30 * DAY, label: "vs the prior 30 days" };
    }
    var len = b.e - b.s;
    return { cs: b.s, ce: b.e, ps: b.s - len, pe: b.s, label: "vs the previous period" };
  }
  function windowStats(s, e) {
    var st = { n: 0, active: 0, rev: 0, users: 0 };
    allBookings().forEach(function (b) {
      var t = bookingTs(b);
      if (t < s || t >= e) return;
      st.n++;
      var x = effStatus(b);
      if (x === "upcoming" || x === "confirmed") st.active++;
      if (txStatus(b) !== "refunded") st.rev += priceNum(b.price);
    });
    visibleUsers().forEach(function (u) {
      if (u.joined >= s && u.joined < e) st.users++;
    });
    return st;
  }
  var ARROW_UP   = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  var ARROW_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7 7 17M15 17H7V9"/></svg>';
  var ARROW_FLAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12h14"/></svg>';
  function deltaHtml(cur, prev, title) {
    var d = prev === 0 ? (cur > 0 ? 100 : 0) : Math.round((cur - prev) / prev * 100);
    var cls = d > 0 ? "up" : d < 0 ? "down" : "flat";
    var icn = d > 0 ? ARROW_UP : d < 0 ? ARROW_DOWN : ARROW_FLAT;
    var sign = d > 0 ? "+" : d < 0 ? "-" : "";
    return '<span class="an-delta ' + cls + '" title="' + esc(title) + '">' + icn + '<b>' + sign + Math.abs(d) + '%</b></span>';
  }

  /* ---------- count-up for the KPI numbers (first paint only) ---------- */
  function paintNum(id, val, isPeso) {
    var el = document.getElementById(id);
    var fmt = function (v) { return isPeso ? peso(v) : v.toLocaleString("en-US"); };
    if (!firstPaint || !val) { el.textContent = fmt(val); return; }
    var t0 = null;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 750);
      el.textContent = fmt(Math.round(val * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- smooth wave geometry (monotone cubic, Fritsch–Carlson) ----------
     Passes through every point but never overshoots between them, so
     spiky daily data becomes clean rolling waves instead of wiggles. */
  function smoothPath(pts) {
    var n = pts.length;
    if (!n) return "";
    if (n === 1) return "M" + pts[0][0].toFixed(1) + "," + pts[0][1].toFixed(1);
    var dx = [], m = [], t = [], i;
    for (i = 0; i < n - 1; i++) {
      dx.push(pts[i + 1][0] - pts[i][0]);
      m.push((pts[i + 1][1] - pts[i][1]) / dx[i]);
    }
    t.push(m[0]);
    for (i = 1; i < m.length; i++) t.push((m[i - 1] + m[i]) / 2);
    t.push(m[m.length - 1]);
    for (i = 0; i < m.length; i++) {
      if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; }
      else {
        var a = t[i] / m[i], b = t[i + 1] / m[i], h = a * a + b * b;
        if (h > 9) { var k = 3 / Math.sqrt(h); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; }
      }
    }
    var d = "M" + pts[0][0].toFixed(1) + "," + pts[0][1].toFixed(1);
    for (i = 0; i < n - 1; i++) {
      var h3 = dx[i] / 3;
      d += "C" + (pts[i][0] + h3).toFixed(1) + "," + (pts[i][1] + h3 * t[i]).toFixed(1) +
           " " + (pts[i + 1][0] - h3).toFixed(1) + "," + (pts[i + 1][1] - h3 * t[i + 1]).toFixed(1) +
           " " + pts[i + 1][0].toFixed(1) + "," + pts[i + 1][1].toFixed(1);
    }
    return d;
  }

  /* gentle 3-point smoothing — merges isolated spikes into flowing waves */
  function smoothVals(vals) {
    return vals.map(function (v, i) {
      var a = i ? vals[i - 1] : v, b = i < vals.length - 1 ? vals[i + 1] : v;
      return (a + v + v + b) / 4;
    });
  }

  /* ---------- KPI wave sparklines: real per-day series, last 14 days ---------- */
  function dailySeries(metric) {
    var today = startOfDay(new Date());
    var bs = allBookings(), us = visibleUsers(), out = [];
    for (var i = 13; i >= 0; i--) {
      var s = today - i * DAY, e = s + DAY, v = 0, j;
      if (metric === "users") {
        for (j = 0; j < us.length; j++) if (us[j].joined >= s && us[j].joined < e) v++;
      } else {
        for (j = 0; j < bs.length; j++) {
          var t = bookingTs(bs[j]);
          if (t < s || t >= e) continue;
          var st = effStatus(bs[j]);
          if (metric === "bookings") v++;
          else if (metric === "active" && (st === "upcoming" || st === "confirmed")) v++;
          else if (metric === "revenue" && txStatus(bs[j]) !== "refunded") v += priceNum(bs[j].price);
        }
      }
      out.push(v);
    }
    return out;
  }
  function paintSpark(id, vals, color) {
    var W = 110, H = 42, pad = 8, max = 1;
    vals = smoothVals(vals);
    vals.forEach(function (v) { if (v > max) max = v; });
    var pts = vals.map(function (v, i) {
      return [pad + i * (W - pad * 2) / (vals.length - 1), H - pad - (v / max) * (H - pad * 2 - 3)];
    });
    var line = smoothPath(pts);
    var last = pts[pts.length - 1];
    var gid = id + "-fill";
    document.getElementById(id).innerHTML =
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="' + color + '" stop-opacity=".34"/>' +
        '<stop offset="1" stop-color="' + color + '" stop-opacity=".03"/></linearGradient></defs>' +
      '<path d="' + line + ' L' + last[0].toFixed(1) + ' ' + H + ' L' + pts[0][0].toFixed(1) + ' ' + H + ' Z" fill="url(#' + gid + ')"/>' +
      '<path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="1.5" stroke-linecap="round"/>';
  }

  /* ---------- activity timeline row ---------- */
  function tlItem(ev) {
    return '<div class="tl-item">' +
      '<span class="tl-node k-' + esc(ev.kind) + '" aria-hidden="true">' + (KIND_ICONS[ev.kind] || KIND_ICONS.profile) + '</span>' +
      '<div class="tl-body">' +
        '<div class="tl-line"><strong>' + esc(ev.name) + '</strong> ' + esc(ev.title) + '</div>' +
        (ev.text ? '<div class="tl-sub">' + esc(ev.text) + '</div>' : '') +
        '<time>' + timeAgo(ev.ts) + '</time>' +
      '</div>' +
    '</div>';
  }

  /* ---------- thumbnails for the top-services ranking ---------- */
  var SERVICE_IMG = {
    "Azure Sands": "18_condo_resort_villa.jpg", "Marina Bay": "19_condo_apartment.jpg",
    "Cloud 9": "20_condo_beachfront.jpg", "Pineview": "21_condo_pineview.jpg",
    "Toyota Vios": "22_car_vios.jpg", "Toyota Innova": "23_car_innova.jpg",
    "Suzuki Ertiga": "24_car_ertiga.jpg", "Nissan Navara": "25_car_navara.jpg",
    "Honda Click": "26_moto_click.jpg", "Yamaha NMAX": "27_moto_nmax.jpg",
    "Vespa": "28_moto_vespa.jpg", "Honda XR": "29_moto_xr.jpg",
    "Sea Breeze": "12_restaurant_sea_breeze.jpg", "Sky Garden": "13_restaurant_sky_garden.jpg",
    "Harbor View": "14_restaurant_harbor_view.jpg", "Garden Caf": "15_restaurant_garden_cafe.jpg",
    "Sunset Grill": "16_restaurant_sunset_grill.jpg", "Coral Table": "17_restaurant_coral_table.jpg"
  };
  var PLACE_IMG2 = {
    "Boracay": "06_boracay_destination.jpg", "El Nido": "07_el_nido_destination.jpg",
    "Siargao": "08_siargao_destination.jpg", "Baguio": "09_baguio_destination.jpg"
  };
  var CAT_IMG = {
    "Condo Booking": "02_condo_booking.jpg", "Tourist Spot Booking": "03_tourist_spot_booking.jpg",
    "Car Rental Booking": "04_car_rental.jpg", "Motorcycle Booking": "05_motorcycle_booking.jpg",
    "Restaurant Booking": "11_restaurant_booking.jpg"
  };
  function serviceThumb(b) {
    var keys = Object.keys(SERVICE_IMG), i;
    for (i = 0; i < keys.length; i++) if (b.title.indexOf(keys[i]) !== -1) return IMG + SERVICE_IMG[keys[i]];
    keys = Object.keys(PLACE_IMG2);
    for (i = 0; i < keys.length; i++) if ((b.place || "").indexOf(keys[i]) !== -1) return IMG + PLACE_IMG2[keys[i]];
    return b.img || IMG + (CAT_IMG[b.cat || TYPE_TO_CAT[b.type]] || "02_condo_booking.jpg");
  }

  function renderDashboard() {
    var users = visibleUsers();
    var bookings = rangeBookings();
    var bounds = range.bounds();

    var active = 0, revenue = 0;
    bookings.forEach(function (b) {
      var s = effStatus(b);
      if (s === "upcoming" || s === "confirmed") active++;
      if (txStatus(b) !== "refunded") revenue += priceNum(b.price);
    });
    /* user count reflects registrations inside the range too */
    var userCount = bounds.s === -Infinity
      ? users.length
      : users.filter(function (u) { return range.test(u.joined); }).length;

    paintNum("statBookings", bookings.length);
    paintNum("statActive", active);
    paintNum("statUsers", userCount);
    paintNum("statRevenue", revenue, true);

    /* trend deltas + wave sparklines on the KPI cards */
    var w = kpiWindows();
    var cur = windowStats(w.cs, w.ce), prev = windowStats(w.ps, w.pe);
    document.getElementById("deltaBookings").innerHTML = deltaHtml(cur.n, prev.n, w.label);
    document.getElementById("deltaActive").innerHTML  = deltaHtml(cur.active, prev.active, w.label);
    document.getElementById("deltaUsers").innerHTML   = deltaHtml(cur.users, prev.users, w.label);
    document.getElementById("deltaRevenue").innerHTML = deltaHtml(cur.rev, prev.rev, w.label);

    paintSpark("sparkBookings", dailySeries("bookings"), "#10B981");
    paintSpark("sparkActive",   dailySeries("active"),   "#3B82F6");
    paintSpark("sparkUsers",    dailySeries("users"),    "#8B5CF6");
    paintSpark("sparkRevenue",  dailySeries("revenue"),  "#0EA97B");

    renderTrendChart();
    renderCategoryChart(bookings);
    renderRecentBookings(bookings);
    renderTopServices(bookings);

    /* live activity timeline — top 5 inside the range */
    var feed = allActivity().filter(function (ev) { return range.test(ev.ts); })
      .slice(0, 5).map(tlItem).join("");
    document.getElementById("overviewFeed").innerHTML = feed;
    document.getElementById("overviewFeedEmpty").hidden = feed !== "";

    /* newest users by join date */
    var newest = users.slice().sort(function (a, b) { return b.joined - a.joined; }).slice(0, 5);
    document.getElementById("newestUsers").innerHTML = newest.map(function (u) {
      return '<button type="button" class="an-user" data-view-user="' + esc(u.email) + '">' +
        '<span class="uavatar a' + avatarIdx(u.email) + '">' + initials(u.name) + '</span>' +
        '<span class="an-user-meta"><strong>' + esc(u.name) + '</strong><small>' + esc(u.email) + '</small></span>' +
        '<span class="an-user-time">' + joinedLabel(u.joined) + '</span>' +
      '</button>';
    }).join("");

    firstPaint = false;
  }

  /* ---------- bookings-over-time wave chart ----------
     Buckets driven by the granularity tabs; the bookings series is a
     smooth filled wave and cancellations draw as a faint second line. */
  var VW = 760, VH = 252, PL = 36, PR = 14, PT = 12, PB = 30;

  /* round the y-axis top up to a clean 4-division scale (5, 10, 20, 40…) */
  function niceTop(v) {
    var step = Math.max(1, Math.ceil(v / 4));
    var pow = Math.pow(10, Math.floor(Math.log(step) / Math.LN10));
    var n = step / pow;
    var nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
    return nice * pow * 4;
  }

  function buildTrendBuckets() {
    var today = startOfDay(new Date());
    var buckets = [], i, d;
    if (trendGrain === "day") {
      for (i = 13; i >= 0; i--) {
        d = new Date(today - i * DAY);
        buckets.push({ label: MONTHS[d.getMonth()] + " " + d.getDate(), s: d.getTime(), e: d.getTime() + DAY, count: 0, cancel: 0 });
      }
    } else if (trendGrain === "week") {
      var weekStart = today - (new Date().getDay()) * DAY;
      for (i = 7; i >= 0; i--) {
        var s = weekStart - i * 7 * DAY;
        buckets.push({ label: MONTHS[new Date(s).getMonth()] + " " + new Date(s).getDate(), s: s, e: s + 7 * DAY, count: 0, cancel: 0 });
      }
    } else if (trendGrain === "month") {
      var dt = new Date();
      for (i = 11; i >= 0; i--) {
        var ms = new Date(dt.getFullYear(), dt.getMonth() - i, 1).getTime();
        var me = new Date(dt.getFullYear(), dt.getMonth() - i + 1, 1).getTime();
        buckets.push({ label: MONTHS[new Date(ms).getMonth()] + " '" + String(new Date(ms).getFullYear()).slice(2), s: ms, e: me, count: 0, cancel: 0 });
      }
    } else {
      var min = Infinity;
      allBookings().forEach(function (b) { var t = bookingTs(b); if (t < min) min = t; });
      var y0 = min === Infinity ? new Date().getFullYear() : new Date(min).getFullYear();
      for (var y = y0; y <= new Date().getFullYear(); y++) {
        buckets.push({ label: String(y), s: new Date(y, 0, 1).getTime(), e: new Date(y + 1, 0, 1).getTime(), count: 0, cancel: 0 });
      }
    }
    allBookings().forEach(function (b) {
      var t = bookingTs(b), st = effStatus(b);
      for (var j = 0; j < buckets.length; j++) {
        var bk = buckets[j];
        if (t >= bk.s && t < bk.e) {
          bk.count++;
          if (st === "cancelled" || st === "rejected") bk.cancel++;
          break;
        }
      }
    });
    return buckets;
  }

  function renderTrendChart() {
    var buckets = buildTrendBuckets();
    lastBuckets = buckets;
    var n = buckets.length;
    var maxV = 0;
    buckets.forEach(function (b) { if (b.count > maxV) maxV = b.count; });
    maxV = niceTop(maxV);
    var plotW = VW - PL - PR, plotH = VH - PT - PB;
    var X = function (i) { return PL + (n === 1 ? plotW / 2 : i * plotW / (n - 1)); };
    var Y = function (v) { return PT + plotH - (v / maxV) * plotH; };

    var svg = '<svg class="an-svg' + (firstPaint ? " anim" : "") + '" viewBox="0 0 ' + VW + ' ' + VH + '" role="img" aria-label="Bookings trend chart">' +
      '<defs><linearGradient id="anAreaFill" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#10B981" stop-opacity=".26"/>' +
        '<stop offset="1" stop-color="#10B981" stop-opacity=".02"/></linearGradient></defs>';

    for (var i = 0; i <= 4; i++) {
      var gy = Y(maxV * i / 4);
      svg += '<line class="grid" x1="' + PL + '" y1="' + gy.toFixed(1) + '" x2="' + (VW - PR) + '" y2="' + gy.toFixed(1) + '"/>' +
             '<text class="ylab" x="' + (PL - 9) + '" y="' + (gy + 3.5).toFixed(1) + '" text-anchor="end">' + Math.round(maxV * i / 4) + '</text>';
    }

    var pts  = buckets.map(function (b, i) { return [X(i), Y(b.count)]; });
    var cpts = buckets.map(function (b, i) { return [X(i), Y(b.cancel)]; });
    var line = smoothPath(pts);
    var area = line + " L" + X(n - 1).toFixed(1) + " " + (PT + plotH) + " L" + X(0).toFixed(1) + " " + (PT + plotH) + " Z";

    svg += '<path class="area" d="' + area + '" fill="url(#anAreaFill)"/>';
    svg += '<path class="cline" d="' + smoothPath(cpts) + '"/>';
    svg += '<path class="line" d="' + line + '" pathLength="100"/>';

    buckets.forEach(function (b, i) {
      svg += '<circle class="pt" cx="' + X(i).toFixed(1) + '" cy="' + Y(b.count).toFixed(1) + '" r="3.4"/>';
    });
    buckets.forEach(function (b, i) {
      svg += '<text class="xlab" x="' + X(i).toFixed(1) + '" y="' + (VH - 8) + '" text-anchor="middle">' + esc(b.label) + '</text>';
    });
    /* invisible hover strips — one per bucket, driving the tooltip */
    var hw = plotW / n;
    buckets.forEach(function (b, i) {
      svg += '<rect class="hit" data-i="' + i + '" data-x="' + X(i).toFixed(1) + '" data-y="' + Y(b.count).toFixed(1) + '"' +
             ' x="' + (X(i) - hw / 2).toFixed(1) + '" y="' + PT + '" width="' + hw.toFixed(1) + '" height="' + plotH + '"/>';
    });
    svg += '</svg><div class="an-tip" id="trendTip" hidden></div>';
    document.getElementById("trendChart").innerHTML = svg;
  }

  document.getElementById("trendTabs").addEventListener("click", function (e) {
    var tab = e.target.closest(".an-tab");
    if (!tab) return;
    trendGrain = tab.getAttribute("data-grain");
    this.querySelectorAll(".an-tab").forEach(function (t) {
      t.classList.toggle("is-active", t === tab);
    });
    renderTrendChart();
  });

  /* tooltip + point highlight while hovering the trend chart */
  var trendChartEl = document.getElementById("trendChart");
  trendChartEl.addEventListener("mousemove", function (e) {
    var tip = document.getElementById("trendTip");
    if (!tip) return;
    var hit = e.target && e.target.closest ? e.target.closest(".hit") : null;
    if (!hit) { tip.hidden = true; return; }
    var i = +hit.getAttribute("data-i");
    var bk = lastBuckets[i];
    if (!bk) { tip.hidden = true; return; }
    var rect = trendChartEl.getBoundingClientRect();
    var px = (+hit.getAttribute("data-x")) / VW * rect.width;
    var py = (+hit.getAttribute("data-y")) / VH * rect.height;
    tip.innerHTML = '<b>' + esc(bk.label) + '</b>' +
      '<span><i class="tdot" style="background:#34D399"></i>' + bk.count + ' Booking' + (bk.count === 1 ? "" : "s") + '</span>' +
      (bk.cancel ? '<span><i class="tdot" style="background:#F0B429"></i>' + bk.cancel + ' cancelled</span>' : '');
    tip.style.left = Math.max(60, Math.min(rect.width - 60, px)) + "px";
    tip.style.top = Math.max(0, py) + "px";
    tip.hidden = false;
    var dots = trendChartEl.querySelectorAll(".pt");
    for (var j = 0; j < dots.length; j++) dots[j].classList.toggle("hl", j === i);
  });
  trendChartEl.addEventListener("mouseleave", function () {
    var tip = document.getElementById("trendTip");
    if (tip) tip.hidden = true;
  });

  /* ---------- category donut — share of bookings across the 5 categories */
  var CAT_DONUT = [
    { label: "Condo Stays",   cat: "Condo Booking",        color: "#10B981" },
    { label: "Tourist Spots", cat: "Tourist Spot Booking", color: "#3B82F6" },
    { label: "Cars",          cat: "Car Rental Booking",   color: "#6366F1" },
    { label: "Motorcycles",   cat: "Motorcycle Booking",   color: "#F59E0B" },
    { label: "Restaurants",   cat: "Restaurant Booking",   color: "#14B8A6" }
  ];

  function renderCategoryChart(bookings) {
    var total = 0;
    CAT_DONUT.forEach(function (c) {
      c.count = 0;
      bookings.forEach(function (b) {
        if ((b.cat || TYPE_TO_CAT[b.type]) === c.cat) c.count++;
      });
      total += c.count;
    });

    var R = 62, C = 2 * Math.PI * R, off = 0, segs = "";
    CAT_DONUT.forEach(function (c) {
      c.pct = total ? Math.round(c.count / total * 100) : 0;
      if (!c.count) return;
      var frac = c.count / total;
      var len = Math.max(frac * C - 2, 1);
      segs += '<circle class="seg" cx="90" cy="90" r="' + R + '" stroke="' + c.color + '"' +
        ' stroke-dasharray="' + len.toFixed(1) + ' ' + (C - len).toFixed(1) + '"' +
        ' stroke-dashoffset="' + (-off).toFixed(1) + '"' +
        ' data-cat="' + esc(c.cat) + '"' +
        ' data-tip="' + esc(c.label + ' — ' + c.count + ' booking' + (c.count === 1 ? '' : 's') + ' (' + c.pct + '%)') + '"/>';
      off += frac * C;
    });
    if (!segs) segs = '<circle class="seg-empty" cx="90" cy="90" r="' + R + '"/>';

    document.getElementById("categoryDonut").innerHTML =
      '<svg class="an-donut-svg' + (firstPaint ? " anim" : "") + '" viewBox="0 0 180 180" role="img" aria-label="Bookings by category">' +
        '<g transform="rotate(-90 90 90)">' + segs + '</g></svg>' +
      '<div class="an-donut-c"><strong>' + total + '</strong><span>Total Bookings</span></div>' +
      '<div class="an-tip" id="donutTip" hidden></div>';

    document.getElementById("categoryLegend").innerHTML = CAT_DONUT.map(function (c) {
      return '<li><button type="button" class="an-lg-row" data-cat="' + esc(c.cat) + '" title="Show ' + esc(c.label) + ' bookings">' +
        '<i class="lg-dot" style="background:' + c.color + '"></i>' +
        '<span class="lg-name">' + c.label + '</span><b>' + c.pct + '%</b></button></li>';
    }).join("");
  }

  var STATUS_LABELS = { upcoming: "PENDING", confirmed: "CONFIRMED", completed: "COMPLETED", cancelled: "CANCELLED", rejected: "REJECTED" };
  var REF_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5h12a1 1 0 0 1 1 1v17l-3-2-3 2-3-2-3 2-3-2v-17a1 1 0 0 1 1-1Z"/><path d="M9 8h6M9 12h6"/></svg>';

  function renderRecentBookings(bookings) {
    var rows = bookings.slice().sort(function (a, b) { return bookingTs(b) - bookingTs(a); }).slice(0, 5);
    var html = "";
    rows.forEach(function (b) {
      var s = effStatus(b);
      var lbl = STATUS_LABELS[s] || s.toUpperCase();
      html +=
        '<tr>' +
          '<td><span class="an-ref">' + REF_ICON + esc(b.ref) + '</span></td>' +
          '<td><span class="an-cust">' + esc(b.user) + '</span></td>' +
          '<td class="an-svc">' + esc(b.title) + '</td>' +
          '<td>' + esc(CAT_LABEL[b.cat] || b.type) + '</td>' +
          '<td class="an-amt">' + esc(b.price) + '</td>' +
          '<td><button type="button" class="an-status st-' + esc(s) + '" data-goto-status="' + esc(s) + '" title="View ' + lbl.toLowerCase() + ' bookings">' + lbl + '</button></td>' +
        '</tr>';
    });
    document.getElementById("recentBookingBody").innerHTML = html;
    document.getElementById("recentBookingEmpty").hidden = rows.length !== 0;
  }

  /* highest-performing listings: ranked by booking count, then revenue */
  function renderTopServices(bookings) {
    var rank = {};
    bookings.forEach(function (b) {
      var key = b.title;
      if (!rank[key]) rank[key] = { name: b.title, cat: b.cat || TYPE_TO_CAT[b.type] || "", count: 0, rev: 0, img: serviceThumb(b) };
      rank[key].count++;
      if (txStatus(b) !== "refunded") rank[key].rev += priceNum(b.price);
    });
    var top = Object.keys(rank).map(function (k) { return rank[k]; })
      .sort(function (a, b) { return b.count - a.count || b.rev - a.rev; })
      .slice(0, 5);
    document.getElementById("topServices").innerHTML = top.map(function (t, i) {
      return '<div class="an-top-row">' +
        '<span class="an-top-rank">' + (i + 1) + '</span>' +
        '<span class="an-top-thumb"><img src="' + esc(t.img) + '" alt="" loading="lazy" /></span>' +
        '<span class="an-top-meta"><strong>' + esc(t.name) + '</strong>' +
          '<small>' + esc(CAT_LABEL[t.cat] || "Service") + ' · ' + t.count + ' booking' + (t.count === 1 ? "" : "s") + '</small></span>' +
        '<span class="an-top-rev">' + peso(t.rev) + '</span>' +
      '</div>';
    }).join("");
    document.getElementById("topServicesEmpty").hidden = top.length !== 0;
  }

  document.getElementById("seeAllActivity").addEventListener("click", function () { showPanel("activity"); });
  document.getElementById("seeAllUsers").addEventListener("click", function () { showPanel("users"); });
  document.getElementById("seeAllBookings").addEventListener("click", function () { showPanel("bookings"); });
  document.getElementById("seeAllTop").addEventListener("click", function () { showPanel("reports"); });
  document.getElementById("newestUsers").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-view-user]");
    if (btn) openUserModal(btn.getAttribute("data-view-user"));
  });
  /* status pill in the table → bookings panel pre-filtered to that status */
  document.getElementById("recentBookingBody").addEventListener("click", function (e) {
    var chip = e.target.closest("[data-goto-status]");
    if (!chip) return;
    bookingFilter = chip.getAttribute("data-goto-status");
    setBookingFilterTabs();
    showPanel("bookings");
  });

  /* donut slice or legend row → bookings panel filtered to that category */
  function gotoCategory(cat) {
    bookingCatFilter = cat;
    setBookingCatTabs();
    showPanel("bookings");
  }
  var categoryDonut = document.getElementById("categoryDonut");
  categoryDonut.addEventListener("mousemove", function (e) {
    var tip = document.getElementById("donutTip");
    if (!tip) return;
    var seg = e.target && e.target.closest ? e.target.closest(".seg") : null;
    if (!seg) { tip.hidden = true; return; }
    var r = categoryDonut.getBoundingClientRect();
    tip.textContent = seg.getAttribute("data-tip");
    tip.style.left = Math.max(50, Math.min(r.width - 50, e.clientX - r.left)) + "px";
    tip.style.top = Math.max(0, e.clientY - r.top - 8) + "px";
    tip.hidden = false;
  });
  categoryDonut.addEventListener("mouseleave", function () {
    var tip = document.getElementById("donutTip");
    if (tip) tip.hidden = true;
  });
  categoryDonut.addEventListener("click", function (e) {
    var seg = e.target.closest(".seg");
    if (seg) gotoCategory(seg.getAttribute("data-cat"));
  });
  document.getElementById("categoryLegend").addEventListener("click", function (e) {
    var row = e.target.closest(".an-lg-row");
    if (row) gotoCategory(row.getAttribute("data-cat"));
  });

  /* ============================================================
     USER TRACKING
     ============================================================ */
  var userTableBody = document.getElementById("userTableBody");
  var userEmpty = document.getElementById("userEmpty");
  var userCount = document.getElementById("userCount");
  var userSearch = document.getElementById("userSearch");
  var userFilter = "all";
  var userQuery = "";

  function renderUsers() {
    var latest = latestActivityMap();
    var users = visibleUsers();
    var shown = 0;
    var html = "";

    users.forEach(function (u) {
      var status = userStatus(u);
      var matchFilter =
        userFilter === "all" ||
        (userFilter === "active" && status === "active") ||
        (userFilter === "new" && status === "new") ||
        (userFilter === "suspended" && status === "suspended");
      var q = userQuery.toLowerCase();
      var matchQuery = !q ||
        u.name.toLowerCase().indexOf(q) !== -1 ||
        u.email.toLowerCase().indexOf(q) !== -1;
      if (!matchFilter || !matchQuery) return;
      shown++;

      var online = isOnline(u, latest);
      var lastLabel = online ? "Online now"
        : latest[u.email] ? timeAgo(latest[u.email])
        : (u.lastActive || "—");
      var count = userBookings(u.email).length;
      var spent = userSpent(u.email);

      var actionBtn = status === "suspended"
        ? '<button type="button" class="row-btn" data-activate="' + esc(u.email) + '">Activate</button>'
        : '<button type="button" class="row-btn warn" data-suspend="' + esc(u.email) + '">Suspend</button>';

      html +=
        '<tr>' +
          '<td><div class="utable-user">' +
            '<span class="uavatar a' + avatarIdx(u.email) + '">' + initials(u.name) + '</span>' +
            '<span class="utable-user-meta"><strong>' + esc(u.name) + '</strong><small>' + esc(u.email) + '</small></span>' +
          '</div></td>' +
          '<td><span class="u-status ' + status + '">' + status + '</span></td>' +
          '<td>' + joinedLabel(u.joined) + '</td>' +
          '<td><span class="u-last' + (online ? " is-online" : "") + '">' + lastLabel + '</span></td>' +
          '<td class="u-num">' + count + '</td>' +
          '<td class="u-num">' + peso(spent) + '</td>' +
          '<td><div class="u-actions">' +
            '<button type="button" class="row-btn" data-view="' + esc(u.email) + '">View</button>' +
            actionBtn +
            '<button type="button" class="row-btn danger" data-remove="' + esc(u.email) + '">Remove</button>' +
          '</div></td>' +
        '</tr>';
    });

    userTableBody.innerHTML = html;
    userEmpty.hidden = shown !== 0;
    userCount.textContent = shown + " of " + users.length + " user" + (users.length === 1 ? "" : "s") + " shown";
  }

  userSearch.addEventListener("input", function () {
    userQuery = this.value.trim();
    renderUsers();
  });
  document.getElementById("userFilters").addEventListener("click", function (e) {
    var tab = e.target.closest(".filter-tab");
    if (!tab) return;
    userFilter = tab.getAttribute("data-filter");
    this.querySelectorAll(".filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t === tab);
    });
    renderUsers();
  });

  function suspendUser(email) {
    var u = findUser(allUsers(), email);
    if (!u) return;
    adminState.overrides[email] = "suspended";
    saveAdminState();
    track("Suspended user " + u.name, email);
    renderUsers();
    renderBadges();
    showToast(u.name + " suspended — they can no longer book.");
  }
  function activateUser(email) {
    var u = findUser(allUsers(), email);
    if (!u) return;
    adminState.overrides[email] = "active";
    saveAdminState();
    track("Reactivated user " + u.name, email);
    renderUsers();
    renderBadges();
    showToast(u.name + " is active again.");
  }
  function removeUser(email) {
    var u = findUser(allUsers(), email);
    if (!u) return;
    adminState.deleted.push(email);
    /* a locally-registered account is removed from the demo user store too */
    if (u.local) {
      var locals = getLocalUsers().filter(function (x) { return x.email !== email; });
      localStorage.setItem(USERS_KEY, JSON.stringify(locals));
    }
    saveAdminState();
    track("Removed user " + u.name, email);
    renderUsers();
    renderBadges();
    showToast(u.name + " removed from the platform.");
  }

  userTableBody.addEventListener("click", function (e) {
    var view = e.target.closest("[data-view]");
    var susp = e.target.closest("[data-suspend]");
    var act  = e.target.closest("[data-activate]");
    var rem  = e.target.closest("[data-remove]");
    if (view) { openUserModal(view.getAttribute("data-view")); return; }
    if (susp) { suspendUser(susp.getAttribute("data-suspend")); return; }
    if (act)  { activateUser(act.getAttribute("data-activate")); return; }
    if (rem)  { removeUser(rem.getAttribute("data-remove")); return; }
  });

  /* ---------- User detail modal ---------- */
  var userModal = document.getElementById("userModal");
  var userDetailContent = document.getElementById("userDetailContent");

  function openUserModal(email) {
    var u = findUser(allUsers(), email);
    if (!u) return;
    var latest = latestActivityMap();
    var status = userStatus(u);
    var online = isOnline(u, latest);
    var bookings = userBookings(email);
    var reviews = allReviews().filter(function (r) { return r.email === email; });
    var events = allActivity().filter(function (ev) { return ev.email === email; }).slice(0, 6);
    var lastLabel = online ? "Online now" : latest[email] ? timeAgo(latest[email]) : (u.lastActive || "—");

    userDetailContent.innerHTML =
      '<div class="udetail-head">' +
        '<span class="uavatar a' + avatarIdx(u.email) + '">' + initials(u.name) + '</span>' +
        '<div>' +
          '<h3 id="userModalName">' + esc(u.name) + '</h3>' +
          '<p>' + esc(u.email) + (u.local ? " · registered on this device" : "") + '</p>' +
          '<span class="u-status ' + status + '">' + status + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="udetail-stats">' +
        '<div class="udetail-stat"><strong>' + bookings.length + '</strong><small>Bookings</small></div>' +
        '<div class="udetail-stat"><strong>' + peso(userSpent(email)) + '</strong><small>Total Spent</small></div>' +
        '<div class="udetail-stat"><strong>' + reviews.length + '</strong><small>Reviews</small></div>' +
      '</div>' +
      '<ul class="detail-rows">' +
        '<li><span>Location</span><strong>' + esc(u.location) + '</strong></li>' +
        '<li><span>Joined</span><strong>' + fmtDate(u.joined) + '</strong></li>' +
        '<li><span>Last active</span><strong>' + lastLabel + '</strong></li>' +
      '</ul>' +
      '<div class="udetail-section"><h4>Recent activity</h4>' +
        (events.length
          ? '<div class="feed">' + events.map(feedItem).join("") + '</div>'
          : '<p class="udetail-empty">No tracked activity for this user yet.</p>') +
      '</div>' +
      '<div class="udetail-actions">' +
        (status === "suspended"
          ? '<button type="button" class="btn btn-primary" data-modal-activate="' + esc(u.email) + '">Activate User</button>'
          : '<button type="button" class="btn btn-danger-outline" data-modal-suspend="' + esc(u.email) + '">Suspend User</button>') +
      '</div>';

    userModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeUserModal() {
    userModal.hidden = true;
    document.body.style.overflow = "";
  }
  userModal.addEventListener("click", function (e) {
    if (e.target === userModal || e.target.closest("[data-close-modal]")) { closeUserModal(); return; }
    var susp = e.target.closest("[data-modal-suspend]");
    var act  = e.target.closest("[data-modal-activate]");
    if (susp) { closeUserModal(); suspendUser(susp.getAttribute("data-modal-suspend")); }
    if (act)  { closeUserModal(); activateUser(act.getAttribute("data-modal-activate")); }
  });

  /* ============================================================
     ACTIVITY LOG — every tracked event across the platform
     ============================================================ */
  var activityFeed = document.getElementById("activityFeed");
  var activityEmpty = document.getElementById("activityEmpty");
  var activityKind = "all";

  function renderActivity() {
    var events = allActivity().filter(function (ev) {
      return activityKind === "all" || ev.kind === activityKind;
    });
    activityFeed.innerHTML = events.slice(0, 80).map(feedItem).join("");
    activityEmpty.hidden = events.length !== 0;
  }

  document.getElementById("activityFilters").addEventListener("click", function (e) {
    var tab = e.target.closest(".filter-tab");
    if (!tab) return;
    activityKind = tab.getAttribute("data-kind");
    this.querySelectorAll(".filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t === tab);
    });
    renderActivity();
  });

  document.getElementById("clearActivity").addEventListener("click", function () {
    localStorage.removeItem(ACTIVITY_KEY);
    renderActivity();
    renderBadges();
    showToast("Local activity log cleared (seeded demo events remain).");
  });

  /* ============================================================
     ALL BOOKINGS — every category, with confirm/reject actions
     ============================================================ */
  var adminBookingList = document.getElementById("adminBookingList");
  var adminBookingEmpty = document.getElementById("adminBookingEmpty");
  var adminBookingCount = document.getElementById("adminBookingCount");
  var bookingSearch = document.getElementById("bookingSearch");
  var bookingFilter = "all";
  var bookingCatFilter = "all";
  var bookingQuery = "";

  function setBookingFilterTabs() {
    document.querySelectorAll("#adminBookingFilters .filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t.getAttribute("data-filter") === bookingFilter);
    });
  }
  function setBookingCatTabs() {
    document.querySelectorAll("#adminBookingCatFilters .filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t.getAttribute("data-cat") === bookingCatFilter);
    });
  }

  function renderAdminBookings() {
    var list = allBookings().slice()
      .sort(function (a, b) { return bookingTs(b) - bookingTs(a); });
    var q = bookingQuery.toLowerCase();
    var shown = 0;
    var html = "";
    list.forEach(function (b) {
      var s = effStatus(b);
      var cat = b.cat || TYPE_TO_CAT[b.type] || "";
      if (bookingFilter !== "all" && s !== bookingFilter) return;
      if (bookingCatFilter !== "all" && cat !== bookingCatFilter) return;
      if (q &&
          b.ref.toLowerCase().indexOf(q) === -1 &&
          (b.user  || "").toLowerCase().indexOf(q) === -1 &&
          (b.email || "").toLowerCase().indexOf(q) === -1 &&
          b.title.toLowerCase().indexOf(q) === -1 &&
          b.place.toLowerCase().indexOf(q) === -1) return;
      shown++;

      var actions = "";
      if (s === "upcoming") {
        actions =
          '<button type="button" class="chip-btn" data-confirm="' + esc(b.ref) + '">Confirm</button>' +
          '<button type="button" class="chip-btn chip-btn-danger" data-reject="' + esc(b.ref) + '">Reject</button>';
      } else if (s === "confirmed") {
        actions = '<button type="button" class="chip-btn chip-btn-danger" data-reject="' + esc(b.ref) + '">Reject</button>';
      } else if (s === "rejected") {
        actions = '<button type="button" class="chip-btn" data-restore="' + esc(b.ref) + '">Restore</button>';
      }

      html +=
        '<article class="booking-card">' +
          '<div class="booking-thumb"><img src="' + esc(b.img) + '" alt="' + esc(b.title) + '" loading="lazy" /></div>' +
          '<div class="booking-info">' +
            '<h3>' + esc(b.title) + '</h3>' +
            '<div class="booking-meta">' +
              '<span><button type="button" class="link-btn" data-view-user="' + esc(b.email) + '">' + userSvg() + esc(b.user) + '</button></span>' +
              '<span>' + pinSvg() + esc(b.place) + ' · ' + esc(CAT_LABEL[cat] || b.type) + '</span>' +
              '<span>' + calSvg() + esc(b.dates) + '</span>' +
              '<span>' + calSvg() + 'Booked ' + timeAgo(bookingTs(b)) + '</span>' +
            '</div>' +
            '<p class="booking-ref">' + esc(b.ref) + '</p>' +
          '</div>' +
          '<div class="booking-side">' +
            '<span class="booking-price">' + b.price + '</span>' +
            statusChip(s) +
            '<div class="booking-actions">' + actions + '</div>' +
          '</div>' +
        '</article>';
    });
    adminBookingList.innerHTML = html;
    adminBookingEmpty.hidden = shown !== 0;
    adminBookingCount.textContent = shown + " of " + list.length + " booking" + (list.length === 1 ? "" : "s") + " shown";
  }

  function setBookingStatus(ref, status, verb) {
    var b = null;
    allBookings().forEach(function (x) { if (x.ref === ref) b = x; });
    if (!b) return;
    if (status) adminState.bookingStatus[ref] = status;
    else delete adminState.bookingStatus[ref];
    saveAdminState();
    track(verb + " booking " + ref, b.title + " · " + b.user + " · " + b.price);
    renderAdminBookings();
    renderBadges();
    showToast(b.ref + " " + verb.toLowerCase() + ".");
  }

  adminBookingList.addEventListener("click", function (e) {
    var conf = e.target.closest("[data-confirm]");
    var rej  = e.target.closest("[data-reject]");
    var rest = e.target.closest("[data-restore]");
    var usr  = e.target.closest("[data-view-user]");
    if (conf) { setBookingStatus(conf.getAttribute("data-confirm"), "confirmed", "Confirmed"); return; }
    if (rej)  { setBookingStatus(rej.getAttribute("data-reject"), "rejected", "Rejected"); return; }
    if (rest) { setBookingStatus(rest.getAttribute("data-restore"), null, "Restored"); return; }
    if (usr)  { openUserModal(usr.getAttribute("data-view-user")); return; }
  });

  document.getElementById("adminBookingFilters").addEventListener("click", function (e) {
    var tab = e.target.closest(".filter-tab");
    if (!tab) return;
    bookingFilter = tab.getAttribute("data-filter");
    setBookingFilterTabs();
    renderAdminBookings();
  });
  document.getElementById("adminBookingCatFilters").addEventListener("click", function (e) {
    var tab = e.target.closest(".filter-tab");
    if (!tab) return;
    bookingCatFilter = tab.getAttribute("data-cat");
    this.querySelectorAll(".filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t === tab);
    });
    renderAdminBookings();
  });
  bookingSearch.addEventListener("input", function () {
    bookingQuery = this.value.trim();
    renderAdminBookings();
  });

  /* ============================================================
     TRANSACTIONS — payment ledger derived from booking records
     ============================================================ */
  var txFilter = "all";

  function renderTransactions() {
    var txs = allTransactions();
    var collected = 0, pending = 0, refunded = 0;
    txs.forEach(function (t) {
      if (t.status === "paid") collected += t.amount;
      else if (t.status === "pending") pending += t.amount;
      else refunded += t.amount;
    });
    document.getElementById("txCollected").textContent = peso(collected);
    document.getElementById("txPending").textContent = peso(pending);
    document.getElementById("txRefunded").textContent = peso(refunded);

    /* revenue (paid + pending — money not refunded) per category */
    var cats = [
      { label: "Condo Stays",   cat: "Condo Booking",        cls: "" },
      { label: "Tourist Spots", cat: "Tourist Spot Booking", cls: "c2" },
      { label: "Cars",          cat: "Car Rental Booking",   cls: "c3" },
      { label: "Motorcycles",   cat: "Motorcycle Booking",   cls: "c4" },
      { label: "Restaurants",   cat: "Restaurant Booking",   cls: "c5" }
    ];
    var max = 1;
    cats.forEach(function (c) {
      c.rev = 0;
      txs.forEach(function (t) {
        if (t.cat === c.cat && t.status !== "refunded") c.rev += t.amount;
      });
      if (c.rev > max) max = c.rev;
    });
    document.getElementById("txCategoryChart").innerHTML = cats.map(function (c) {
      return '<div class="bar-row">' +
        '<span class="bar-label">' + c.label + '</span>' +
        '<span class="bar-track"><span class="bar-fill ' + c.cls + '" style="width:' + Math.round(c.rev / max * 100) + '%"></span></span>' +
        '<span class="bar-value">' + peso(c.rev) + '</span>' +
      '</div>';
    }).join("");

    /* real payment-related events from the activity log */
    var events = allActivity().filter(function (ev) {
      return ev.kind === "payment" || ev.kind === "booking";
    }).slice(0, 8);
    document.getElementById("txEventFeed").innerHTML = events.map(feedItem).join("");
    document.getElementById("txEventEmpty").hidden = events.length !== 0;

    var shown = 0, html = "";
    txs.forEach(function (t) {
      if (txFilter !== "all" && t.status !== txFilter) return;
      shown++;
      html +=
        '<tr>' +
          '<td><span class="booking-ref">' + esc(t.ref) + '</span></td>' +
          '<td><span class="utable-user-meta"><strong>' + esc(t.user) + '</strong><small>' + esc(t.email) + '</small></span></td>' +
          '<td>' + esc(t.title) + '</td>' +
          '<td>' + esc(CAT_LABEL[t.cat] || t.type) + '</td>' +
          '<td class="u-num">' + peso(t.amount) + '</td>' +
          '<td><span class="status-chip status-' + t.status + '"><i class="status-dot"></i>' + t.status + '</span></td>' +
          '<td>' + fmtDate(t.ts) + '</td>' +
        '</tr>';
    });
    document.getElementById("txTableBody").innerHTML = html;
    document.getElementById("txEmpty").hidden = shown !== 0;
    document.getElementById("txCount").textContent = shown + " of " + txs.length;
  }

  document.getElementById("txFilters").addEventListener("click", function (e) {
    var tab = e.target.closest(".filter-tab");
    if (!tab) return;
    txFilter = tab.getAttribute("data-filter");
    this.querySelectorAll(".filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t === tab);
    });
    renderTransactions();
  });

  /* ============================================================
     REPORTS — aggregates for the selected date range
     ============================================================ */
  var report = makeRangeFilter("reportRange", "30d", function () {
    renderReports();
  });

  function renderReports() {
    var bookings = allBookings().filter(function (b) { return report.test(bookingTs(b)); });
    var users = allUsers().filter(function (u) { return report.test(u.joined); });
    var revenue = 0, paid = 0, count = 0;
    var statusCounts = {};
    bookings.forEach(function (b) {
      var s = effStatus(b);
      statusCounts[s] = (statusCounts[s] || 0) + 1;
      if (txStatus(b) !== "refunded") { revenue += priceNum(b.price); count++; }
      if (txStatus(b) === "paid") paid += priceNum(b.price);
    });
    document.getElementById("repBookings").textContent = bookings.length;
    document.getElementById("repRevenue").textContent = peso(revenue);
    document.getElementById("repAvg").textContent = peso(count ? Math.round(revenue / count) : 0);
    document.getElementById("repUsers").textContent = users.length;

    var cats = [
      { label: "Condo Stays",   cat: "Condo Booking" },
      { label: "Tourist Spots", cat: "Tourist Spot Booking" },
      { label: "Cars",          cat: "Car Rental Booking" },
      { label: "Motorcycles",   cat: "Motorcycle Booking" },
      { label: "Restaurants",   cat: "Restaurant Booking" }
    ];
    var html = "";
    cats.forEach(function (c) {
      c.count = 0; c.rev = 0;
      bookings.forEach(function (b) {
        if ((b.cat || TYPE_TO_CAT[b.type]) === c.cat) {
          c.count++;
          if (txStatus(b) !== "refunded") c.rev += priceNum(b.price);
        }
      });
      var share = revenue ? Math.round(c.rev / revenue * 100) : 0;
      html +=
        '<tr>' +
          '<td>' + c.label + '</td>' +
          '<td class="u-num">' + c.count + '</td>' +
          '<td class="u-num">' + peso(c.rev) + '</td>' +
          '<td><div class="share-cell"><span class="bar-track"><span class="bar-fill" style="width:' + share + '%"></span></span>' + share + '%</div></td>' +
        '</tr>';
    });
    document.getElementById("reportCatBody").innerHTML = html;

    var statuses = [
      { label: "Pending",   key: "upcoming",  cls: "" },
      { label: "Confirmed", key: "confirmed", cls: "c2" },
      { label: "Completed", key: "completed", cls: "c3" },
      { label: "Cancelled", key: "cancelled", cls: "c4" },
      { label: "Rejected",  key: "rejected",  cls: "c5" }
    ];
    var smax = 1;
    statuses.forEach(function (s) {
      s.n = statusCounts[s.key] || 0;
      if (s.n > smax) smax = s.n;
    });
    document.getElementById("reportStatusChart").innerHTML = statuses.map(function (s) {
      return '<div class="bar-row">' +
        '<span class="bar-label">' + s.label + '</span>' +
        '<span class="bar-track"><span class="bar-fill ' + s.cls + '" style="width:' + Math.round(s.n / smax * 100) + '%"></span></span>' +
        '<span class="bar-value">' + s.n + '</span>' +
      '</div>';
    }).join("");

    var kinds = [
      { label: "Logins",    key: "login",   cls: "" },
      { label: "Signups",   key: "signup",  cls: "c2" },
      { label: "Bookings",  key: "booking", cls: "c3" },
      { label: "Cancels",   key: "cancel",  cls: "c4" },
      { label: "Payments",  key: "payment", cls: "c5" },
      { label: "Reviews",   key: "review",  cls: "" }
    ];
    var kmax = 1;
    var events = allActivity().filter(function (ev) { return report.test(ev.ts); });
    kinds.forEach(function (k) {
      k.n = events.filter(function (ev) { return ev.kind === k.key; }).length;
      if (k.n > kmax) kmax = k.n;
    });
    document.getElementById("reportActivityChart").innerHTML = kinds.map(function (k) {
      return '<div class="bar-row">' +
        '<span class="bar-label">' + k.label + '</span>' +
        '<span class="bar-track"><span class="bar-fill ' + k.cls + '" style="width:' + Math.round(k.n / kmax * 100) + '%"></span></span>' +
        '<span class="bar-value">' + k.n + '</span>' +
      '</div>';
    }).join("");
  }

  document.getElementById("reportExport").addEventListener("click", function () {
    var rows = [["Reference", "Booked On", "Customer", "Email", "Service", "Category", "Schedule", "Amount (PHP)", "Status"]];
    allBookings().filter(function (b) { return report.test(bookingTs(b)); })
      .sort(function (a, b) { return bookingTs(b) - bookingTs(a); })
      .forEach(function (b) {
        rows.push([
          b.ref, fmtDateTime(bookingTs(b)), b.user, b.email, b.title,
          CAT_LABEL[b.cat] || b.type, b.dates, String(priceNum(b.price)), effStatus(b)
        ]);
      });
    var csv = rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\r\n");
    var blob = new Blob([csv], { type: "text/csv" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ita-report-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    showToast("Report exported — " + (rows.length - 1) + " bookings in range.");
  });

  /* ============================================================
     NOTIFICATIONS — announcements pushed to every user dashboard
     ============================================================ */
  var announceList = document.getElementById("announceList");

  function renderAnnouncements() {
    var list = getAnnouncements();
    var html = "";
    list.forEach(function (a) {
      html +=
        '<div class="announce-row">' +
          '<span class="feed-icon k-announce">' + KIND_ICONS.announce + '</span>' +
          '<div class="announce-meta">' +
            '<strong>' + esc(a.title) + '</strong>' +
            '<p>' + esc(a.text) + '</p>' +
            '<small>' + fmtDateTime(a.ts) + ' · by ' + esc(a.by || "System Admin") + '</small>' +
          '</div>' +
          '<button type="button" class="row-btn danger" data-del-announce="' + esc(a.id) + '">Remove</button>' +
        '</div>';
    });
    announceList.innerHTML = html;
    document.getElementById("announceEmpty").hidden = list.length !== 0;
    document.getElementById("announceTotal").textContent = list.length + " published";
  }

  document.getElementById("announceForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var title = document.getElementById("announceTitle").value.trim();
    var text  = document.getElementById("announceText").value.trim();
    if (!title || !text) return;
    var list = getAnnouncements();
    list.unshift({ id: "a" + Date.now(), title: title, text: text, ts: Date.now(), by: session.name || "System Admin" });
    saveAnnouncements(list);
    track("Published announcement — " + title, text.slice(0, 90), "announce");
    this.reset();
    renderAnnouncements();
    renderBadges();
    showToast("Announcement published to all users.");
  });

  announceList.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-del-announce]");
    if (!btn) return;
    var id = btn.getAttribute("data-del-announce");
    var gone = null;
    var list = getAnnouncements().filter(function (a) {
      if (a.id === id) { gone = a; return false; }
      return true;
    });
    if (!gone) return;
    saveAnnouncements(list);
    track("Removed announcement — " + gone.title, "", "announce");
    renderAnnouncements();
    renderBadges();
    showToast("Announcement removed.");
  });

  /* ============================================================
     MAINTENANCE — requests & assignments (ita_maintenance)
     ============================================================ */
  var maintList = document.getElementById("maintList");
  var maintFilter = "all";
  var MAINT_STATUS = { open: "Open", progress: "In Progress", done: "Resolved" };
  var MAINT_NEXT = { open: "progress", progress: "done" };

  function renderMaintenance() {
    var list = getMaintenance().slice().sort(function (a, b) { return b.ts - a.ts; });
    var shown = 0, html = "";
    list.forEach(function (m) {
      if (maintFilter !== "all" && m.status !== maintFilter) return;
      shown++;
      var next = MAINT_NEXT[m.status];
      html +=
        '<div class="maint-card status-' + esc(m.status) + '">' +
          '<div class="maint-head">' +
            '<span class="maint-prio p-' + esc(m.priority) + '">' + esc(m.priority) + '</span>' +
            '<strong>' + esc(m.title) + '</strong>' +
            '<span class="status-chip status-' + esc(m.status) + '"><i class="status-dot"></i>' + MAINT_STATUS[m.status] + '</span>' +
          '</div>' +
          '<div class="maint-meta">' +
            '<span>' + esc(CAT_LABEL[m.cat] || m.cat) + '</span>' +
            '<span>Assigned to <strong>' + esc(m.assignee) + '</strong></span>' +
            '<span>' + timeAgo(m.ts) + '</span>' +
          '</div>' +
          (m.notes ? '<p class="maint-notes">' + esc(m.notes) + '</p>' : "") +
          '<div class="maint-actions">' +
            (next ? '<button type="button" class="row-btn" data-maint-adv="' + esc(m.id) + '">' +
              (next === "progress" ? "Start Work" : "Mark Resolved") + '</button>' : "") +
            (m.status === "done" ? '<button type="button" class="row-btn" data-maint-reopen="' + esc(m.id) + '">Reopen</button>' : "") +
            '<button type="button" class="row-btn danger" data-maint-del="' + esc(m.id) + '">Delete</button>' +
          '</div>' +
        '</div>';
    });
    maintList.innerHTML = html;
    var open = list.filter(function (m) { return m.status === "open"; }).length;
    document.getElementById("maintTotal").textContent = shown + " shown · " + open + " open";
    document.getElementById("maintEmpty").hidden = shown !== 0;
  }

  document.getElementById("maintForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var title = document.getElementById("maintTitle").value.trim();
    var assignee = document.getElementById("maintAssignee").value.trim();
    if (!title || !assignee) return;
    var list = getMaintenance();
    list.unshift({
      id: "m" + Date.now(),
      title: title,
      cat: document.getElementById("maintCat").value,
      priority: document.getElementById("maintPriority").value,
      assignee: assignee,
      notes: document.getElementById("maintNotes").value.trim(),
      status: "open",
      ts: Date.now(),
      by: session.name || "System Admin"
    });
    saveMaintenance(list);
    track("Created maintenance request — " + title, "Assigned to " + assignee, "maintenance");
    this.reset();
    renderMaintenance();
    renderBadges();
    showToast("Maintenance request created and assigned.");
  });

  maintList.addEventListener("click", function (e) {
    var adv    = e.target.closest("[data-maint-adv]");
    var reopen = e.target.closest("[data-maint-reopen]");
    var del    = e.target.closest("[data-maint-del]");
    if (!adv && !reopen && !del) return;
    var id = (adv || reopen || del).getAttribute("data-maint-adv") ||
             (adv || reopen || del).getAttribute("data-maint-reopen") ||
             (adv || reopen || del).getAttribute("data-maint-del");
    var list = getMaintenance();
    var m = null;
    list.forEach(function (x) { if (x.id === id) m = x; });
    if (!m) return;
    if (del) {
      saveMaintenance(list.filter(function (x) { return x.id !== id; }));
      track("Deleted maintenance request — " + m.title, "", "maintenance");
      showToast("Request deleted.");
    } else if (reopen) {
      m.status = "open";
      saveMaintenance(list);
      track("Reopened maintenance request — " + m.title, "", "maintenance");
      showToast("Request reopened.");
    } else {
      m.status = MAINT_NEXT[m.status];
      saveMaintenance(list);
      track((m.status === "done" ? "Resolved" : "Started work on") + " — " + m.title, "Assigned to " + m.assignee, "maintenance");
      showToast(m.status === "done" ? "Request resolved." : "Work started.");
    }
    renderMaintenance();
    renderBadges();
  });

  document.getElementById("maintFilters").addEventListener("click", function (e) {
    var tab = e.target.closest(".filter-tab");
    if (!tab) return;
    maintFilter = tab.getAttribute("data-filter");
    this.querySelectorAll(".filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t === tab);
    });
    renderMaintenance();
  });

  /* ============================================================
     REVIEW MODERATION
     ============================================================ */
  var adminReviewList = document.getElementById("adminReviewList");

  function renderAdminReviews() {
    var list = allReviews();
    var html = "";
    list.forEach(function (r) {
      var hidden = adminState.hiddenReviews.indexOf(r.id) !== -1;
      var stars = "";
      for (var i = 1; i <= 5; i++) stars += starSvg(i > r.stars);
      html +=
        '<article class="review-card' + (hidden ? " is-hidden" : "") + '">' +
          '<div class="review-head">' +
            '<div><h3>' + esc(r.trip) + (hidden ? '<span class="review-hidden-tag">Hidden</span>' : "") + '</h3>' +
            '<small>' + esc(r.user) + ' · ' + esc(r.date) + '</small></div>' +
            '<span class="review-stars">' + stars + '</span>' +
          '</div>' +
          '<p>' + esc(r.text) + '</p>' +
          '<div class="review-actions">' +
            '<button type="button" class="row-btn ' + (hidden ? "" : "warn") + '" data-review-toggle="' + esc(r.id) + '">' +
              (hidden ? "Show review" : "Hide review") +
            '</button>' +
            '<button type="button" class="row-btn" data-review-user="' + esc(r.email) + '">View user</button>' +
          '</div>' +
        '</article>';
    });
    adminReviewList.innerHTML = html;
    document.getElementById("adminReviewEmpty").hidden = list.length !== 0;
  }

  adminReviewList.addEventListener("click", function (e) {
    var toggle = e.target.closest("[data-review-toggle]");
    var userBtn = e.target.closest("[data-review-user]");
    if (toggle) {
      var id = toggle.getAttribute("data-review-toggle");
      var idx = adminState.hiddenReviews.indexOf(id);
      if (idx === -1) {
        adminState.hiddenReviews.push(id);
        showToast("Review hidden from public listings.");
      } else {
        adminState.hiddenReviews.splice(idx, 1);
        showToast("Review is visible again.");
      }
      saveAdminState();
      renderAdminReviews();
      return;
    }
    if (userBtn) openUserModal(userBtn.getAttribute("data-review-user"));
  });

  /* ============================================================
     LISTINGS — every category with live availability control.
     Custom listings come from ita_listings; defaults are the
     platform catalog. Toggling a listing off removes it from the
     booking categories users can book (booking-data.js merge).
     ============================================================ */
  var LISTING_CATS = {
    "Condo Booking": {
      label: "Condo Stay", suffix: "/night",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-4h6v4M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01"/></svg>',
      defaults: [
        { name: "Azure Sands Resort Condo", place: "Boracay Island", rate: 4600 },
        { name: "Marina Bay Residences",    place: "Cebu City",      rate: 3100 },
        { name: "Cloud 9 Beachfront Loft",  place: "Siargao Island", rate: 2800 },
        { name: "Pineview Suites",          place: "Baguio City",    rate: 2400 }
      ]
    },
    "Tourist Spot Booking": {
      label: "Tourist Spot", suffix: "/person",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Z"/><circle cx="12" cy="9" r="2.5"/></svg>',
      defaults: [
        { name: "Island Hopping — Tour A",      place: "El Nido, Palawan", rate: 1600 },
        { name: "Boracay Sunset Paraw Sailing", place: "Boracay Island",   rate: 1200 },
        { name: "Siargao Land Tour",            place: "Siargao Island",   rate: 1400 },
        { name: "Baguio City Tour — Full Day",  place: "Baguio City",      rate: 950 }
      ]
    },
    "Car Rental Booking": {
      label: "Vehicle", suffix: "/day",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11 6.4 6.6A2 2 0 0 1 8.3 5.2h7.4a2 2 0 0 1 1.9 1.4L19 11"/><rect x="3" y="11" width="18" height="6" rx="2"/><path d="M7 20v-3M17 20v-3"/></svg>',
      defaults: [
        { name: "Toyota Vios — Self Drive",    place: "Cebu City",      rate: 2200 },
        { name: "Toyota Innova — With Driver", place: "Manila",         rate: 3500 },
        { name: "Suzuki Ertiga — Self Drive",  place: "Boracay Island", rate: 2500 },
        { name: "Nissan Navara 4x4",           place: "Davao City",     rate: 3800 }
      ]
    },
    "Motorcycle Booking": {
      label: "Motorcycle", suffix: "/day",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M15 6h-2.5L9 11.5 12.5 14M5.5 17 9 9.5h4l3.4 5.2"/></svg>',
      defaults: [
        { name: "Honda Click 125i",          place: "Siargao Island", rate: 600 },
        { name: "Yamaha NMAX 155",           place: "Cebu City",      rate: 750 },
        { name: "Vespa Sprint 150",          place: "Boracay Island", rate: 900 },
        { name: "Honda XR150L — Dual Sport", place: "Baguio City",    rate: 850 }
      ]
    },
    "Restaurant Booking": {
      label: "Restaurant", suffix: "/guest",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
      defaults: [
        { name: "Sea Breeze Restaurant", place: "Manila",           rate: 1250 },
        { name: "Sky Garden Dining",     place: "Boracay Island",   rate: 980  },
        { name: "Harbor View Resto",     place: "El Nido, Palawan", rate: 780  },
        { name: "Garden Café",           place: "Baguio City",      rate: 560  },
        { name: "Sunset Grill & Tavern", place: "Cebu City",        rate: 890  },
        { name: "The Coral Table",       place: "Siargao Island",   rate: 1450 }
      ]
    }
  };

  var listingList  = document.getElementById("listingList");
  var listingEmpty = document.getElementById("listingEmpty");
  var listingTotal = document.getElementById("listingTotal");
  var listingCat   = document.getElementById("listingCat");
  var listingRateSuffix = document.getElementById("listingRateSuffix");
  var listingFilter = "all";

  function listingKey(cat, name) { return cat + "::" + name; }
  function defaultOff(cat, name) {
    return adminState.offListings.indexOf(listingKey(cat, name)) !== -1;
  }

  /* custom listings first, then the built-in catalog — all with a
     live Active toggle that controls what users can book */
  function renderListings() {
    var custom = getListings();
    var shown = 0, activeN = 0, customN = 0;
    var html = "";

    custom.forEach(function (l) {
      if (listingFilter !== "all" && l.cat !== listingFilter) return;
      var c = LISTING_CATS[l.cat];
      if (!c) return;
      shown++; customN++;
      var on = l.active !== false;
      if (on) activeN++;
      html += listingRow(l.name, l.place, l.rate, c, true, l.id, on);
    });
    Object.keys(LISTING_CATS).forEach(function (catName) {
      if (listingFilter !== "all" && catName !== listingFilter) return;
      var c = LISTING_CATS[catName];
      c.defaults.forEach(function (l) {
        shown++;
        var on = !defaultOff(catName, l.name);
        if (on) activeN++;
        html += listingRow(l.name, l.place, l.rate, c, false, listingKey(catName, l.name), on);
      });
    });

    listingList.innerHTML = html;
    listingEmpty.hidden = shown !== 0;
    listingTotal.textContent =
      activeN + " active of " + shown + " listings" + (customN ? " · " + customN + " custom" : "");
  }

  function listingRow(name, place, rate, c, custom, id, on) {
    return '<div class="listing-row' + (on ? "" : " is-off") + '">' +
      '<span class="listing-ico">' + c.icon + '</span>' +
      '<div class="listing-meta">' +
        '<strong>' + esc(name) + '</strong>' +
        '<small>' + esc(place) + ' · ' + peso(rate) + c.suffix + '</small>' +
      '</div>' +
      '<span class="listing-tag' + (custom ? " is-custom" : "") + '">' +
        (custom ? "Custom" : c.label) + '</span>' +
      '<label class="avail-toggle" title="' + (on ? "Active — click to take offline" : "Offline — click to activate") + '">' +
        '<input type="checkbox" data-toggle-listing="' + esc(id) + '"' + (on ? " checked" : "") + ' />' +
        '<span class="avail-pill">' + (on ? "Active" : "Offline") + '</span>' +
      '</label>' +
      (custom
        ? '<button type="button" class="row-btn danger" data-del-listing="' + esc(id) + '">Remove</button>'
        : "") +
    '</div>';
  }

  function paintRateSuffix() {
    var c = LISTING_CATS[listingCat.value];
    listingRateSuffix.textContent = c ? "per " + c.suffix.slice(1) : "";
  }
  listingCat.addEventListener("change", paintRateSuffix);
  paintRateSuffix();

  document.getElementById("listingFilters").addEventListener("click", function (e) {
    var tab = e.target.closest(".filter-tab");
    if (!tab) return;
    listingFilter = tab.getAttribute("data-filter");
    this.querySelectorAll(".filter-tab").forEach(function (t) {
      t.classList.toggle("is-active", t === tab);
    });
    renderListings();
  });

  listingList.addEventListener("change", function (e) {
    var toggle = e.target.closest("[data-toggle-listing]");
    if (!toggle) return;
    var id = toggle.getAttribute("data-toggle-listing");
    var on = toggle.checked;

    /* custom listing? flag lives on the record itself */
    var items = getListings();
    var hit = null;
    items.forEach(function (l) { if (l.id === id) hit = l; });
    if (hit) {
      hit.active = on;
      localStorage.setItem(LISTINGS_KEY, JSON.stringify(items));
    } else {
      /* built-in listing — toggled via adminState.offListings, which the
         catalog merge (booking-data.js) honors on every page */
      var ix = adminState.offListings.indexOf(id);
      if (!on && ix === -1) adminState.offListings.push(id);
      if (on && ix !== -1) adminState.offListings.splice(ix, 1);
      saveAdminState();
    }
    var name = hit ? hit.name : id.split("::")[1];
    track((on ? "Activated" : "Deactivated") + " listing " + name, on ? "Visible to users" : "Hidden from booking", "listing");
    renderListings();
    renderBadges();
    showToast(name + (on ? " is live — users can book it." : " taken offline."));
  });

  listingList.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-del-listing]");
    if (!btn) return;
    var id = btn.getAttribute("data-del-listing");
    var removed = null;
    var items = getListings().filter(function (l) {
      if (l.id === id) { removed = l; return false; }
      return true;
    });
    if (!removed) return;
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(items));
    track("Removed listing " + removed.name, removed.place, "listing");
    renderListings();
    renderBadges();
    showToast(removed.name + " removed from listings.");
  });

  document.getElementById("listingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var cat   = listingCat.value;
    var name  = document.getElementById("listingName").value.trim();
    var place = document.getElementById("listingPlace").value.trim();
    var rate  = parseInt(document.getElementById("listingRate").value, 10);
    var c = LISTING_CATS[cat];
    if (!c || !name || !place || !(rate > 0)) return;

    var items = getListings();
    var dupe = items.some(function (l) {
      return l.cat === cat && l.name.toLowerCase() === name.toLowerCase();
    }) || c.defaults.some(function (l) {
      return l.name.toLowerCase() === name.toLowerCase();
    });
    if (dupe) {
      showToast("“" + name + "” already exists in " + c.label + " listings.");
      return;
    }

    items.push({ id: "l" + Date.now(), cat: cat, name: name, place: place, rate: rate, active: true, ts: Date.now() });
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(items));
    track("Added listing " + name, c.label + " · " + place + " · " + peso(rate) + c.suffix, "listing");
    this.reset();
    paintRateSuffix();
    renderListings();
    renderBadges();
    showToast(name + " is now live under " + c.label + ".");
  });

  /* ============================================================
     SETTINGS
     ============================================================ */
  document.getElementById("adminProfileForm").addEventListener("submit", function (e) {
    e.preventDefault();
    session.name = document.getElementById("adminSetName").value.trim() || session.name;
    session.email = document.getElementById("adminSetEmail").value.trim() || session.email;
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    paintAdmin();
    showToast("Admin profile updated.");
  });

  document.getElementById("resetAdminState").addEventListener("click", function () {
    localStorage.removeItem(ADMIN_STATE_KEY);
    showToast("Admin changes reset. Reloading…");
    setTimeout(function () { location.reload(); }, 900);
  });

  document.getElementById("resetAllData").addEventListener("click", function () {
    [USERS_KEY, ACTIVITY_KEY, DASH_STATE_KEY, ADMIN_STATE_KEY, LISTINGS_KEY, MAINT_KEY, ANNOUNCE_KEY].forEach(function (k) {
      localStorage.removeItem(k);
    });
    showToast("All demo data cleared. Reloading…");
    setTimeout(function () { location.reload(); }, 900);
  });

  /* ---------- Sidebar badges ---------- */
  function renderBadges() {
    var users = visibleUsers();
    document.getElementById("menuUserBadge").textContent = users.length;

    var pending = allBookings().filter(function (b) { return effStatus(b) === "upcoming"; }).length;
    var bBadge = document.getElementById("menuBookingBadge");
    bBadge.textContent = pending;
    bBadge.hidden = pending === 0;

    var recent = allActivity().filter(function (ev) { return now - ev.ts < DAY; }).length;
    var actBadge = document.getElementById("menuActivityBadge");
    actBadge.textContent = recent;
    actBadge.hidden = recent === 0;

    var custom = getListings().length;
    var lBadge = document.getElementById("menuListingBadge");
    lBadge.textContent = custom;
    lBadge.hidden = custom === 0;

    var open = getMaintenance().filter(function (m) { return m.status === "open"; }).length;
    var mBadge = document.getElementById("menuMaintBadge");
    mBadge.textContent = open;
    mBadge.hidden = open === 0;

    var ann = getAnnouncements().length;
    var aBadge = document.getElementById("menuAnnounceBadge");
    aBadge.textContent = ann;
    aBadge.hidden = ann === 0;
  }

  /* ---------- Refresh + live updates ----------
     Re-renders when another tab writes platform data (a user booking,
     signing up, etc.) and on a 30s heartbeat so "online now" and
     time-ago labels stay honest. */
  document.getElementById("topbarRefresh").addEventListener("click", function () {
    now = Date.now();
    renderPanel(activePanel);
    showToast("Dashboard data refreshed.");
  });
  window.addEventListener("storage", function (e) {
    if (e.key && e.key.indexOf("ita_") === 0) {
      now = Date.now();
      renderPanel(activePanel);
    }
  });
  setInterval(function () {
    now = Date.now();
    renderPanel(activePanel);
  }, 30000);

  /* ============================================================
     LOG OUT
     ============================================================ */
  document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem(SESSION_KEY);
    location.replace("index.php");
  });

  /* ---------- Initial render ---------- */
  renderBadges();
  var initialPanel = location.hash.replace("#", "");
  if (initialPanel && document.getElementById("panel-" + initialPanel)) {
    showPanel(initialPanel);
  } else {
    renderDashboard();
  }
})();
