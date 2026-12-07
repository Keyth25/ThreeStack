/* ============================================================
   IMPACT TRAVEL ASIA — Shared booking catalog
   Single source of truth for the booking categories, listings
   and listing-card markup rendered by the landing page
   (main.js) and the All Bookings page (bookings.js).
   ============================================================ */
(function () {
  "use strict";

  var ITA = window.ITA = window.ITA || {};

  ITA.SESSION_KEY         = "ita_session";
  ITA.PENDING_BOOKING_KEY = "ita_pending_booking";

  ITA.getSession = function () {
    try { return JSON.parse(localStorage.getItem(ITA.SESSION_KEY)); } catch (e) { return null; }
  };

  /* swap the generic "Login / Sign Up" nav button for a dashboard link
     while a session exists — used by the public pages (main.js,
     bookings.js) so a signed-in visitor never looks logged out */
  ITA.paintAuthLink = function () {
    var sess = ITA.getSession();
    if (!sess || !sess.email) return;
    var btn = document.querySelector(".btn-login");
    if (!btn) return;
    var isAdmin = sess.role === "admin";
    btn.innerHTML =
      '<span class="btn-login-ico" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
      '</span>' + (isAdmin ? "Admin&nbsp;Dashboard" : "My&nbsp;Dashboard");
    if (btn.tagName === "A") {
      btn.href = isAdmin ? "admin.php" : "dashboard.php";
    } else {
      btn.removeAttribute("data-open-modal");
      btn.addEventListener("click", function () {
        window.location.href = isAdmin ? "admin.php" : "dashboard.php";
      });
    }
  };

  /* bookable listings per category — the same set the customer dashboard
     offers, so guests browse exactly what they can book after logging in */
  ITA.BOOKING_CATEGORIES = {
    "Condo Booking": {
      type: "Condo Stay",
      img: "public/assets/images/02_condo_booking.jpg",
      hint: "Stay in comfort — pick a condo, choose your dates, and you're set.",
      mode: "flat",
      rateSuffix: "/night",
      startLabel: "Check-in", endLabel: "Check-out",
      extra: { label: "Guests", one: "guest", many: "guests", value: 2, min: 1, max: 8 },
      blurb: "Fully furnished unit with Wi-Fi, air conditioning, a kitchenette and self check-in.",
      amenities: [
        { icon: "wifi", label: "Free Wi-Fi" },
        { icon: "snow", label: "Air conditioning" },
        { icon: "cook", label: "Kitchenette" },
        { icon: "key",  label: "Self check-in" }
      ],
      listings: [
        { name: "Azure Sands Resort Condo", place: "Boracay Island", rate: 4600, img: "public/assets/images/18_condo_resort_villa.jpg" },
        { name: "Marina Bay Residences",    place: "Cebu City",      rate: 3100, img: "public/assets/images/19_condo_apartment.jpg" },
        { name: "Cloud 9 Beachfront Loft",  place: "Siargao Island", rate: 2800, img: "public/assets/images/20_condo_beachfront.jpg" },
        { name: "Pineview Suites",          place: "Baguio City",    rate: 2400, img: "public/assets/images/21_condo_pineview.jpg" }
      ]
    },
    "Tourist Spot Booking": {
      type: "Tourist Spot",
      img: "public/assets/images/03_tourist_spot_booking.jpg",
      hint: "Explore more — reserve tours and attraction passes.",
      mode: "person",
      rateSuffix: "/person",
      startLabel: "Tour date", endLabel: null,
      extra: { label: "Travelers", one: "traveler", many: "travelers", value: 2, min: 1, max: 15 },
      blurb: "Whole-day guided trip with entrance fees, lunch and hotel pickup included.",
      amenities: [
        { icon: "flag",   label: "Guided trip" },
        { icon: "ticket", label: "Entrance fees" },
        { icon: "food",   label: "Lunch included" },
        { icon: "car",    label: "Hotel pickup" }
      ],
      listings: [
        { name: "Island Hopping — Tour A",      place: "El Nido, Palawan", rate: 1600 },
        { name: "Boracay Sunset Paraw Sailing", place: "Boracay Island",   rate: 1200 },
        { name: "Siargao Land Tour",            place: "Siargao Island",   rate: 1400 },
        { name: "Baguio City Tour — Full Day",  place: "Baguio City",      rate: 950 }
      ]
    },
    "Car Rental Booking": {
      type: "Car Rental",
      img: "public/assets/images/04_car_rental.jpg",
      hint: "Drive your journey — choose from sedans, SUVs, and vans.",
      mode: "unit",
      rateSuffix: "/day",
      startLabel: "Pick-up date", endLabel: "Return date",
      extra: { label: "Vehicles", one: "vehicle", many: "vehicles", value: 1, min: 1, max: 3 },
      blurb: "Well-maintained unit with insurance, unlimited mileage and 24/7 roadside assistance.",
      amenities: [
        { icon: "shield",  label: "Full insurance" },
        { icon: "road",    label: "Unlimited mileage" },
        { icon: "headset", label: "24/7 roadside" }
      ],
      listings: [
        { name: "Toyota Vios — Self Drive",    place: "Cebu City",      rate: 2200, img: "public/assets/images/22_car_vios.jpg" },
        { name: "Toyota Innova — With Driver", place: "Manila",         rate: 3500, img: "public/assets/images/23_car_innova.jpg" },
        { name: "Suzuki Ertiga — Self Drive",  place: "Boracay Island", rate: 2500, img: "public/assets/images/24_car_ertiga.jpg" },
        { name: "Nissan Navara 4x4",           place: "Davao City",     rate: 3800, img: "public/assets/images/25_car_navara.jpg" }
      ]
    },
    "Motorcycle Booking": {
      type: "Motorcycle Rental",
      img: "public/assets/images/05_motorcycle_booking.jpg",
      hint: "Ride freely — scooters and motorbikes for open-road exploring.",
      mode: "unit",
      rateSuffix: "/day",
      startLabel: "Pick-up date", endLabel: "Return date",
      extra: { label: "Bikes", one: "bike", many: "bikes", value: 1, min: 1, max: 4 },
      blurb: "Helmets and a full tank included — valid driver's license required at pickup.",
      amenities: [
        { icon: "helmet", label: "2 helmets" },
        { icon: "fuel",   label: "Full tank" },
        { icon: "id",     label: "License required" }
      ],
      listings: [
        { name: "Honda Click 125i",          place: "Siargao Island", rate: 600, img: "public/assets/images/26_moto_click.jpg" },
        { name: "Yamaha NMAX 155",           place: "Cebu City",      rate: 750, img: "public/assets/images/27_moto_nmax.jpg" },
        { name: "Vespa Sprint 150",          place: "Boracay Island", rate: 900, img: "public/assets/images/28_moto_vespa.jpg" },
        { name: "Honda XR150L — Dual Sport", place: "Baguio City",    rate: 850, img: "public/assets/images/29_moto_xr.jpg" }
      ]
    },
    "Restaurant Booking": {
      type: "Restaurant",
      img: "public/assets/images/11_restaurant_booking.jpg",
      hint: "Reserve a table — from beachfront cafés to curated fine dining.",
      mode: "person",
      rateSuffix: "/guest",
      startLabel: "Reservation date", endLabel: null,
      dateNote: "Reserved seating",
      extra: { label: "Guests", one: "guest", many: "guests", value: 2, min: 1, max: 10 },
      blurb: "Guaranteed table with priority seating, a welcome drink and flexible cancellation.",
      amenities: [
        { icon: "food",   label: "Curated menu" },
        { icon: "ticket", label: "Reserved table" },
        { icon: "shield", label: "Verified restaurant" },
        { icon: "headset", label: "Concierge support" }
      ],
      listings: [
        { name: "Sea Breeze Restaurant", place: "Manila",          rate: 1250, img: "public/assets/images/12_restaurant_sea_breeze.jpg" },
        { name: "Sky Garden Dining",     place: "Boracay Island",  rate: 980,  img: "public/assets/images/13_restaurant_sky_garden.jpg" },
        { name: "Harbor View Resto",     place: "El Nido, Palawan", rate: 780, img: "public/assets/images/14_restaurant_harbor_view.jpg" },
        { name: "Garden Café",           place: "Baguio City",     rate: 560,  img: "public/assets/images/15_restaurant_garden_cafe.jpg" },
        { name: "Sunset Grill & Tavern", place: "Cebu City",       rate: 890,  img: "public/assets/images/16_restaurant_sunset_grill.jpg" },
        { name: "The Coral Table",       place: "Siargao Island",  rate: 1450, img: "public/assets/images/17_restaurant_coral_table.jpg" }
      ]
    }
  };

  /* listings published by the admin (ita_listings) show up here too,
     merged into their matching category. Listings the admin toggled
     offline (active:false on customs, offListings for the built-in
     catalog) are hidden — the admin Listings panel owns availability. */
  try {
    var adminFlags = JSON.parse(localStorage.getItem("ita_admin_state")) || {};
    var offListings = Array.isArray(adminFlags.offListings) ? adminFlags.offListings : [];
    if (offListings.length) {
      Object.keys(ITA.BOOKING_CATEGORIES).forEach(function (catName) {
        var cat0 = ITA.BOOKING_CATEGORIES[catName];
        cat0.listings = cat0.listings.filter(function (l) {
          return offListings.indexOf(catName + "::" + l.name) === -1;
        });
      });
    }
    var adminListings = JSON.parse(localStorage.getItem("ita_listings")) || [];
    if (Array.isArray(adminListings)) {
      adminListings.forEach(function (l) {
        var cat = ITA.BOOKING_CATEGORIES[l.cat];
        if (cat && l.name && l.rate > 0 && l.active !== false) {
          cat.listings.push({ name: l.name, place: l.place || "Philippines", rate: l.rate });
        }
      });
    }
  } catch (e) { /* corrupted */ }

  /* nicer per-listing thumbnails when the place matches a destination photo */
  ITA.PLACE_IMGS = {
    "Boracay Island":   "public/assets/images/06_boracay_destination.jpg",
    "El Nido, Palawan": "public/assets/images/07_el_nido_destination.jpg",
    "Siargao Island":   "public/assets/images/08_siargao_destination.jpg",
    "Baguio City":      "public/assets/images/09_baguio_destination.jpg"
  };

  /* category order, tab labels, card badges and section copy shared by
     the explore tabs (main.js) and the per-category sections (bookings.js) */
  ITA.CATEGORY_META = [
    { key: "condo", label: "Condo Stays",            navLabel: "Condo Stays",            cat: "Condo Booking",        badge: "Condo",
      icon: "building", desc: "Find your perfect stay and enjoy comfortable accommodations." },
    { key: "spot",  label: "Tourist Spots",          navLabel: "Tourist Attractions",    cat: "Tourist Spot Booking", badge: "Tourist Spot",
      icon: "mountain", desc: "Discover beautiful destinations, tours, and unforgettable experiences." },
    { key: "car",   label: "Cars",                   navLabel: "Car Rentals",            cat: "Car Rental Booking",   badge: "Car",
      icon: "car",      desc: "Choose from available vehicles for convenient travel." },
    { key: "moto",  label: "Motorcycles",            navLabel: "Motorcycle Rentals",     cat: "Motorcycle Booking",   badge: "Motorcycle",
      icon: "moto",     desc: "Explore destinations with convenient motorcycle rentals." },
    { key: "resto", label: "Restaurants",            navLabel: "Restaurant Reservations", cat: "Restaurant Booking",  badge: "Restaurant",
      icon: "utensils", desc: "Discover restaurants and reserve your dining experience." }
  ];

  ITA.listingImg = function (cat, listing) {
    return listing.img || ITA.PLACE_IMGS[listing.place] || cat.img;
  };

  ITA.peso = function (n) { return "₱" + n.toLocaleString("en-US"); };

  ITA.escAttr = function (s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  };

  /* stable pseudo-rating (4.5–4.9) so admin-added listings get one too */
  ITA.listingRating = function (name) {
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return (4.5 + (h % 5) / 10).toFixed(1);
  };

  /* stable pseudo review-count (38–329) paired with the pseudo-rating */
  ITA.listingReviews = function (name) {
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 37 + name.charCodeAt(i)) >>> 0;
    return 38 + (h % 292);
  };

  ITA.STAR_SVG  = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg>';
  ITA.HEART_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1Z"/></svg>';
  ITA.PIN_SVG   = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Z"/><circle cx="12" cy="9" r="2.6"/></svg>';
  ITA.LOCK_SVG  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="9.5" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg>';

  /* one explore-card — shared by the landing-page grid and bookings.php */
  ITA.listingCardHtml = function (catName, listing, index, badge) {
    var cat = ITA.BOOKING_CATEGORIES[catName];
    var name = ITA.escAttr(listing.name);
    return '<article class="explore-card" data-cat="' + ITA.escAttr(catName) + '" data-listing-index="' + index + '" tabindex="0" role="button" aria-label="View ' + name + '">' +
      '<span class="explore-media">' +
        '<img src="' + ITA.listingImg(cat, listing) + '" alt="' + name + '" loading="lazy" />' +
        '<span class="explore-cat">' + badge + '</span>' +
      '</span>' +
      '<span class="explore-body">' +
        '<span class="explore-row">' +
          '<strong>' + name + '</strong>' +
          '<button type="button" class="explore-fav" data-explore-fav aria-label="Save ' + name + ' to favorites" aria-pressed="false">' + ITA.HEART_SVG + '</button>' +
        '</span>' +
        '<span class="explore-row explore-meta">' +
          '<span class="explore-rate">' + ITA.peso(listing.rate) + ' <small>' + cat.rateSuffix + '</small></span>' +
          '<span class="explore-rating">' + ITA.STAR_SVG + ITA.listingRating(listing.name) + '</span>' +
        '</span>' +
      '</span>' +
    '</article>';
  };
})();
