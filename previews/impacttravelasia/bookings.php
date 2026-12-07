<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bookings — IMPACT Travel Asia</title>
  <meta name="description" content="Find your next experience with IMPACT Travel Asia — condo stays, tourist attractions, car rentals, motorcycle rentals and restaurant reservations in one place." />

  <!-- apply the saved/system theme before first paint to avoid a flash -->
  <script>
    (function () {
      var t = null;
      try { t = localStorage.getItem("ita_theme"); } catch (e) {}
      if (!t) t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", t);
      document.documentElement.style.colorScheme = t;
    })();
  </script>

  <link rel="icon" type="image/png" href="public/assets/images/brand_compass_logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="public/assets/css/style.css?v=<?php echo @filemtime(__DIR__ . '/public/assets/css/style.css') ?: '1'; ?>" />
  <link rel="stylesheet" href="public/assets/css/bookings.css?v=<?php echo @filemtime(__DIR__ . '/public/assets/css/bookings.css') ?: '1'; ?>" />
</head>
<body>

  <!-- ======================= HEADER / NAV ======================= -->
  <header class="site-header" id="siteHeader">
    <nav class="nav container" aria-label="Main navigation">
      <a href="index.php" class="nav-brand" aria-label="IMPACT Travel Asia home">
        <span class="nav-logo">
          <img src="public/assets/images/brand_compass_logo.png" alt="IMPACT Travel Asia compass logo" width="44" height="44" />
        </span>
        <span class="nav-wordmark">
          <strong>IMPACT</strong>
          <span>TRAVEL&nbsp;ASIA</span>
        </span>
      </a>

      <ul class="nav-links" id="navLinks">
        <li><a href="index.php" class="nav-link">Home</a></li>
        <li><a href="index.php#explore" class="nav-link">Explore</a></li>
        <li><a href="index.php#about" class="nav-link">About</a></li>
        <li><a href="index.php#help" class="nav-link">Help</a></li>
        <li class="nav-drop">
          <a href="bookings.php" class="nav-link nav-drop-toggle is-active" aria-current="page" aria-haspopup="true">
            Bookings
            <svg class="nav-drop-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </a>
          <ul class="nav-drop-menu" aria-label="Booking categories">
            <li><a class="nav-drop-link" href="bookings.php#cat-condo">Condo Booking</a></li>
            <li><a class="nav-drop-link" href="bookings.php#cat-spot">Tourist Spot Booking</a></li>
            <li><a class="nav-drop-link" href="bookings.php#cat-car">Car Rental Booking</a></li>
            <li><a class="nav-drop-link" href="bookings.php#cat-moto">Motorcycle Booking</a></li>
            <li><a class="nav-drop-link" href="bookings.php#cat-resto">Restaurant Booking</a></li>
            <li class="nav-drop-sep" aria-hidden="true"></li>
            <li><a class="nav-drop-link" href="bookings.php">All Bookings</a></li>
          </ul>
        </li>
      </ul>

      <div class="nav-actions">
        <a href="index.php#login" class="btn btn-login">
          <span class="btn-login-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>
          </span>
          Login&nbsp;/&nbsp;Sign&nbsp;Up
        </a>
        <button type="button" class="nav-theme" id="navTheme" data-theme-toggle aria-label="Switch to dark mode">
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6"/></svg>
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.2A8.6 8.6 0 0 1 9.8 3.4a8.6 8.6 0 1 0 10.8 10.8Z"/></svg>
        </button>
        <button type="button" class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>

    <div class="mobile-menu" id="mobileMenu" hidden>
      <a href="index.php" class="mobile-link">Home</a>
      <a href="index.php#explore" class="mobile-link">Explore</a>
      <a href="index.php#about" class="mobile-link">About</a>
      <a href="index.php#help" class="mobile-link">Help</a>
      <span class="mobile-caption">Bookings</span>
      <a href="bookings.php#cat-condo" class="mobile-link">Condo Booking</a>
      <a href="bookings.php#cat-spot" class="mobile-link">Tourist Spot Booking</a>
      <a href="bookings.php#cat-car" class="mobile-link">Car Rental Booking</a>
      <a href="bookings.php#cat-moto" class="mobile-link">Motorcycle Booking</a>
      <a href="bookings.php#cat-resto" class="mobile-link">Restaurant Booking</a>
      <a href="bookings.php" class="mobile-link">All Bookings</a>
    </div>
  </header>

  <main class="bk-page">
    <!-- ======================= HERO ======================= -->
    <section class="bk-hero" aria-labelledby="bkHeroTitle">
      <div class="container bk-hero-grid">
        <div class="bk-hero-copy">
          <nav class="bk-crumbs" aria-label="Breadcrumb">
            <a href="index.php">Home</a>
            <span class="bk-crumb-sep" aria-hidden="true">/</span>
            <span aria-current="page">Bookings</span>
          </nav>
          <span class="bk-eyebrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m15.8 8.2-2 5.6-5.6 2 2-5.6 5.6-2Z"/></svg>
            Explore &amp; Book
          </span>
          <h1 id="bkHeroTitle">Find Your Next <span class="bk-accent-word">Experience</span></h1>
          <p class="bk-lede">
            Everything you need for your next adventure. Discover stays, destinations,
            transportation, and dining in one convenient place.
          </p>
          <ul class="bk-trust" aria-label="Why book with us">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 4.5 4.7v5.6c0 4.7 3.2 9 7.5 10.7 4.3-1.7 7.5-6 7.5-10.7V4.7L12 2Z"/><path d="m8.8 11.8 2.2 2.2 4.2-4.4"/></svg>
              Easy Reservations
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m8.4 12.2 2.4 2.4 4.8-5"/></svg>
              Verified Listings
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.8 22l8.7-11.5H12L13 2Z"/></svg>
              Convenient Booking
            </li>
          </ul>
        </div>

        <div class="bk-hero-media" aria-hidden="true">
          <figure class="bk-hero-main">
            <img src="public/assets/images/01_hero_background_el_nido.jpg" alt="" />
          </figure>
          <figure class="bk-hero-card bk-hero-card-a">
            <img src="public/assets/images/18_condo_resort_villa.jpg" alt="" />
            <figcaption>
              <strong>Azure Sands Resort</strong>
              <span>Boracay Island</span>
            </figcaption>
          </figure>
          <figure class="bk-hero-card bk-hero-card-b">
            <img src="public/assets/images/07_el_nido_destination.jpg" alt="" />
          </figure>
          <span class="bk-hero-chip bk-hero-chip-a">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg>
            4.9 Top Rated
          </span>
          <span class="bk-hero-chip bk-hero-chip-b">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Z"/><circle cx="12" cy="9" r="2.6"/></svg>
            22+ Curated Listings
          </span>
        </div>
      </div>
    </section>

    <!-- ======================= CATEGORY NAVIGATION ======================= -->
    <section class="bk-catnav-intro container" aria-labelledby="bkCatNavTitle">
      <h2 id="bkCatNavTitle">Explore Booking Categories</h2>
      <p>Choose the service that matches your travel plans.</p>
    </section>

    <div class="bk-catnav" id="bkCatNav">
      <div class="container">
        <nav class="bk-catnav-track" id="bkCatNavTrack" aria-label="Booking categories"></nav>
      </div>
    </div>

    <!-- ======================= LISTING SECTIONS ======================= -->
    <div class="container">
      <div id="bookingsRoot" class="bk-root"></div>
      <noscript>
        <p class="bk-noscript">Enable JavaScript to browse all booking categories and listings.</p>
      </noscript>
    </div>

    <!-- ======================= PROMO ======================= -->
    <section class="bk-promo container" aria-labelledby="bkPromoTitle">
      <div class="bk-promo-card reveal">
        <div class="bk-promo-copy">
          <span class="bk-promo-eyebrow">Plan it all in one place</span>
          <h2 id="bkPromoTitle">Your Next Adventure Starts Here</h2>
          <p>
            From relaxing stays to exciting destinations, make every journey
            easier with Impact Travel Asia.
          </p>
          <div class="bk-promo-actions">
            <a href="#bkCatNav" class="bk-btn bk-btn-primary">
              Explore Bookings
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
            <a href="index.php#browse" class="bk-btn bk-btn-ghost">Discover Destinations</a>
          </div>
        </div>
        <div class="bk-promo-media" aria-hidden="true">
          <img class="bk-promo-img" src="public/assets/images/01_hero_background_tropical_coast.jpg" alt="" loading="lazy" />
          <figure class="bk-promo-float">
            <img src="public/assets/images/06_boracay_destination.jpg" alt="" loading="lazy" />
            <figcaption>Boracay Island</figcaption>
          </figure>
        </div>
      </div>
    </section>
  </main>

  <!-- ======================= FOOTER ======================= -->
  <footer class="site-footer" id="help">
    <div class="footer-waves" aria-hidden="true">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path d="M0,70 C120,30 260,20 420,45 C580,70 700,95 880,80 C1060,65 1200,30 1440,55 L1440,110 L0,110 Z" fill="#0a4a58"/>
        <path d="M0,88 C160,55 340,60 520,78 C700,96 900,98 1080,80 C1240,64 1350,70 1440,82 L1440,110 L0,110 Z" fill="#073b50"/>
        <path d="M160,88 L240,40 L320,88 Z" fill="#0d5464" opacity=".55"/>
        <path d="M230,88 L320,30 L410,88 Z" fill="#0a4a58" opacity=".5"/>
        <path d="M1030,90 L1120,35 L1210,90 Z" fill="#0d5464" opacity=".5"/>
        <path d="M1120,90 L1200,50 L1280,90 Z" fill="#0a4a58" opacity=".55"/>
      </svg>
    </div>

    <div class="footer-body">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a href="index.php" class="nav-brand">
            <span class="nav-logo">
              <img src="public/assets/images/brand_compass_logo.png" alt="IMPACT Travel Asia compass logo" width="44" height="44" />
            </span>
            <span class="nav-wordmark">
              <strong>IMPACT</strong>
              <span>TRAVEL&nbsp;ASIA</span>
            </span>
          </a>
          <p class="footer-tagline">Discover. Book. Travel.</p>
        </div>

        <nav class="footer-col" aria-label="Quick links">
          <h4>Quick Links</h4>
          <a href="index.php">Home</a>
          <a href="index.php#explore">Explore</a>
          <a href="bookings.php">All Bookings</a>
          <a href="index.php#help">Help</a>
        </nav>

        <nav class="footer-col" aria-label="Booking categories">
          <h4>Categories</h4>
          <a href="bookings.php#cat-condo">Condo Booking</a>
          <a href="bookings.php#cat-spot">Tourist Spots</a>
          <a href="bookings.php#cat-car">Car Rentals</a>
          <a href="bookings.php#cat-moto">Motorcycles</a>
          <a href="bookings.php#cat-resto">Restaurants</a>
        </nav>

        <div class="footer-col">
          <h4>Contact Us</h4>
          <a href="mailto:hello@impacttravelasia.com">hello@impacttravelasia.com</a>
          <a href="tel:+639123456789">+63 912 345 6789</a>
          <p>Manila, Philippines</p>
        </div>

        <div class="footer-col">
          <h4>Follow Us</h4>
          <div class="social-row">
            <a href="https://www.facebook.com" target="_blank" rel="noopener" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V13h2.7v8h3.2Z"/></svg>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.3c2.6 0 2.9 0 3.9.1 2.6.1 3.8 1.4 3.9 3.9 0 1 0 1.3 0 3.7s0 2.7-.1 3.9c-.1 2.5-1.3 3.8-3.9 3.9-1 .1-1.3.1-3.9.1s-2.9 0-3.9-.1c-2.6-.1-3.8-1.4-3.9-3.9C4 17 4 16.7 4 12s0-2.7.1-3.7c.1-2.5 1.3-3.8 3.9-3.9 1-.1 1.3-.1 3.9-.1Zm0 3.6a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2Zm0 6.8a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Zm5.3-7a1 1 0 1 0 0-1.9 1 1 0 0 0 0 1.9Z"/></svg>
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8l5.2 3.2-5.2 3.2Z"/></svg>
            </a>
            <a href="https://www.tiktok.com" target="_blank" rel="noopener" aria-label="TikTok">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.1 1.7 3.4 3.9 3.5v3c-1.5 0-2.8-.4-3.9-1.2v6.5a5.9 5.9 0 1 1-5.9-5.9c.3 0 .7 0 1 .1v3.1a2.8 2.8 0 1 0 1.9 2.7V3h3Z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <p>&copy; 2026 IMPACT Travel Asia. All rights reserved.</p>
          <div class="footer-legal">
            <a href="index.php">Privacy Policy</a>
            <a href="index.php">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  </footer>

  <!-- ======================= BOOKING SIDE PANEL ======================= -->
  <div class="modal-backdrop auth-backdrop" id="bookModal" hidden>
    <aside class="side-panel" role="dialog" aria-modal="true" aria-labelledby="bookModalTitle">
      <button type="button" class="panel-close" data-close-modal aria-label="Close panel">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
      <div class="book-hero">
        <img id="bookHero" src="public/assets/images/02_condo_booking.jpg" alt="" />
        <svg class="book-hero-wave" viewBox="0 0 450 46" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,28 C80,44 170,6 260,20 C330,30 395,30 450,12 L450,46 L0,46 Z"/>
        </svg>
      </div>
      <div class="panel-body">
        <div class="bp-title">
          <span class="bp-cat-icon" id="bookCatIcon" aria-hidden="true"></span>
          <h3 id="bookModalTitle">New Booking</h3>
        </div>
        <p class="modal-text" id="bookModalHint"></p>
        <form id="bookForm">
          <div class="bp-field">
            <span class="bp-field-label" id="bookListingLabel">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Z"/><circle cx="12" cy="9" r="2.6"/></svg>
              Choose a Listing
            </span>
            <div class="bp-listing">
              <button type="button" class="bp-listing-btn" id="bookListingBtn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="bookListingLabel">
                <img id="bookListingThumb" src="public/assets/images/02_condo_booking.jpg" alt="" />
                <span class="bp-listing-info">
                  <strong id="bookListingName"></strong>
                  <small id="bookListingPlace"></small>
                </span>
                <svg class="bp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <ul class="bp-listing-list" id="bookListingList" role="listbox" hidden></ul>
            </div>
          </div>
          <div class="form-field-row">
            <div class="bp-field">
              <label class="bp-field-label" for="bookStart">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>
                <span id="bookStartLabel">Check-in</span>
              </label>
              <input type="date" id="bookStart" required />
            </div>
            <div class="bp-field" id="bookEndWrap">
              <label class="bp-field-label" for="bookEnd">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>
                <span id="bookEndLabel">Check-out</span>
              </label>
              <input type="date" id="bookEnd" />
            </div>
          </div>
          <div class="bp-field">
            <label class="bp-field-label" for="bookExtra">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M15.5 3.6a3.4 3.4 0 0 1 0 6.8"/></svg>
              <span id="bookExtraLabel">Guests</span>
            </label>
            <div class="bp-select">
              <select id="bookExtra" required></select>
              <svg class="bp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
          <div class="book-total">
            <span class="bp-total-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0l-7-7V4.5A1.5 1.5 0 0 1 5.1 3h9.1l7.2 7.2a2 2 0 0 1-.8 3.2Z"/><circle cx="8.5" cy="8" r="1.4"/></svg>
            </span>
            <span class="book-total-label">Estimated total <small id="bookTotalNote"></small></span>
            <strong id="bookTotal">&#8369;0</strong>
          </div>
          <button type="submit" class="bp-confirm">
            <span class="bp-confirm-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="m9.2 15.4 1.9 1.9 3.7-3.9"/></svg>
            </span>
            Confirm Booking
            <span class="bp-confirm-chev" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>
            </span>
          </button>
          <p class="demo-note">Front-end demo — the booking is saved only in your browser.</p>
        </form>
      </div>
      <div class="bp-decor" aria-hidden="true">
        <svg viewBox="0 0 450 92" preserveAspectRatio="none">
          <path class="bp-w1" d="M0,44 C70,20 160,62 240,42 C320,24 390,58 450,34 L450,92 L0,92 Z"/>
          <path class="bp-w2" d="M0,64 C90,50 170,76 250,62 C330,50 400,70 450,58 L450,92 L0,92 Z"/>
          <g class="bp-city">
            <rect x="26" y="30" width="16" height="62"/><rect x="50" y="48" width="11" height="44"/>
            <rect x="68" y="20" width="13" height="72"/><rect x="88" y="54" width="18" height="38"/>
            <rect x="112" y="40" width="10" height="52"/>
            <rect x="368" y="36" width="14" height="56"/><rect x="390" y="52" width="18" height="40"/>
            <rect x="414" y="26" width="12" height="66"/>
          </g>
          <path class="bp-palm" d="M150 92 C152 74 154 60 150 46 M150 46 C142 40 134 40 128 46 M150 46 C146 36 138 32 130 34 M150 46 C154 36 162 32 170 34 M150 46 C158 40 166 40 172 46"/>
          <path class="bp-palm" d="M330 92 C332 76 334 64 330 50 M330 50 C323 45 316 45 311 50 M330 50 C327 42 320 38 313 40 M330 50 C334 42 341 38 348 40 M330 50 C337 45 344 45 349 50"/>
        </svg>
      </div>
    </aside>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="public/assets/js/theme.js"></script>
  <script src="public/assets/js/booking-data.js?v=<?php echo @filemtime(__DIR__ . '/public/assets/js/booking-data.js') ?: '1'; ?>"></script>
  <script src="public/assets/js/bookings.js?v=<?php echo @filemtime(__DIR__ . '/public/assets/js/bookings.js') ?: '1'; ?>"></script>
</body>
</html>
