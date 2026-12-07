<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>System Preview — IMPACT Travel Asia</title>
  <meta name="description" content="A guided walkthrough of IMPACT Travel Asia — guest pages, the customer dashboard, and the admin console." />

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
  <link rel="stylesheet" href="public/assets/css/preview.css?v=<?php echo @filemtime(__DIR__ . '/public/assets/css/preview.css') ?: '1'; ?>" />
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
        <li><a href="preview.php" class="nav-link is-active">System Preview</a></li>
        <li class="nav-drop">
          <a href="bookings.php" class="nav-link nav-drop-toggle" aria-haspopup="true">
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
      <a href="preview.php" class="mobile-link">System Preview</a>
      <span class="mobile-caption">Bookings</span>
      <a href="bookings.php#cat-condo" class="mobile-link">Condo Booking</a>
      <a href="bookings.php#cat-spot" class="mobile-link">Tourist Spot Booking</a>
      <a href="bookings.php#cat-car" class="mobile-link">Car Rental Booking</a>
      <a href="bookings.php#cat-moto" class="mobile-link">Motorcycle Booking</a>
      <a href="bookings.php#cat-resto" class="mobile-link">Restaurant Booking</a>
      <a href="bookings.php" class="mobile-link">All Bookings</a>
    </div>
  </header>

  <main>
    <!-- ======================= HERO ======================= -->
    <section class="pv-hero">
      <div class="container">
        <nav class="pv-crumbs" aria-label="Breadcrumb">
          <a href="index.php">Home</a>
          <span class="crumb-sep" aria-hidden="true">/</span>
          <span aria-current="page">System Preview</span>
        </nav>
        <span class="pv-badge">Client Walkthrough</span>
        <h1>System Preview</h1>
        <p class="pv-lede">
          A guided tour of the whole platform — what a guest sees on the landing page,
          the customer booking journey, and the admin console behind it all.
        </p>
      </div>
    </section>

    <!-- ======================= HOW THE PLATFORM FLOWS ======================= -->
    <section class="pv-section" aria-labelledby="flowTitle">
      <div class="container">
        <h2 id="flowTitle">How the platform flows</h2>
        <p class="pv-sub">
          Four stages cover the entire system. Use the demo accounts below to walk through
          each one end to end.
        </p>

        <div class="pv-steps">
          <div class="pv-step reveal">
            <h3>Browse &amp; Explore</h3>
            <p>Guests explore destinations and booking categories — no account needed.</p>
          </div>
          <div class="pv-step reveal">
            <h3>Book</h3>
            <p>Customers sign in, pick a listing, choose dates &amp; guests, and confirm.</p>
          </div>
          <div class="pv-step reveal">
            <h3>Manage Trips</h3>
            <p>The dashboard lists every booking with its live status, plus favorites and reviews.</p>
          </div>
          <div class="pv-step reveal">
            <h3>Administer</h3>
            <p>Staff track users, monitor activity, manage bookings, reviews and listings.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================= DEMO ACCOUNTS ======================= -->
    <section class="pv-section" aria-labelledby="accountsTitle">
      <div class="container">
        <h2 id="accountsTitle">Demo accounts</h2>
        <p class="pv-sub">
          Two built-in accounts unlock each side of the platform. Hit <strong>Log in</strong>
          to jump straight in — no typing required.
        </p>

        <div class="pv-accounts-card reveal">
          <div class="pv-table-wrap">
            <table class="pv-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Email</th>
                  <th>Password</th>
                  <th>What it shows</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span class="pv-role"><span class="pv-role-dot"></span>Customer</span></td>
                  <td><code>demo@impacttravelasia.com</code></td>
                  <td><code>demo123</code></td>
                  <td>Book trips, manage bookings, favorites, reviews &amp; payments.</td>
                  <td><button type="button" class="btn btn-primary btn-sm" data-login="user" data-next="dashboard.php">Log in</button></td>
                </tr>
                <tr>
                  <td><span class="pv-role"><span class="pv-role-dot pv-dot-admin"></span>Admin</span></td>
                  <td><code>admin@impacttravelasia.com</code></td>
                  <td><code>admin123</code></td>
                  <td>Full console: users, activity log, bookings, reviews, listings.</td>
                  <td><button type="button" class="btn btn-primary btn-sm" data-login="admin" data-next="admin.php">Log in</button></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="pv-accounts-note">
            Prefer a fresh account? Open the <a href="index.php#login">login panel</a> on the
            homepage and use the <strong>Sign Up</strong> tab — new sign-ups get the customer role.
          </p>
        </div>
      </div>
    </section>

    <!-- ======================= STAGE 1 — GUEST ======================= -->
    <section class="pv-section" aria-labelledby="stage1Title">
      <div class="container">
        <span class="pv-stage-tag">Stage 1</span>
        <h2 id="stage1Title">Guest experience — no login required</h2>
        <p class="pv-sub">Everything a first-time visitor can explore before signing up.</p>

        <div class="pv-grid">
          <a href="index.php" class="pv-card reveal">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/></svg></span>
            <span class="pv-card-body"><strong>Homepage</strong><small>Hero, unified search bar and booking categories.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="index.php#explore" class="pv-card reveal">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/></svg></span>
            <span class="pv-card-body"><strong>Booking Categories</strong><small>Condo stays, tourist spots, car &amp; motorcycle rentals.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="index.php#about" class="pv-card reveal">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.3-2.8 3.8"/><path d="M12 17.2h.01"/></svg></span>
            <span class="pv-card-body"><strong>Why Choose Us</strong><small>Value props: easy booking, secure payments, 24/7 support.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="index.php#testimonials" class="pv-card reveal">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 2.5Z"/></svg></span>
            <span class="pv-card-body"><strong>Testimonials</strong><small>Traveler reviews with star ratings.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="index.php#login" class="pv-card reveal">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5h3.5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H15"/><path d="m10 8 4 4-4 4M14 12H3"/></svg></span>
            <span class="pv-card-body"><strong>Login / Sign Up Panel</strong><small>Slide-in auth panel with demo autofill buttons.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
        </div>
      </div>
    </section>

    <!-- ======================= STAGE 2 & 3 — CUSTOMER ======================= -->
    <section class="pv-section" aria-labelledby="stage2Title">
      <div class="container">
        <span class="pv-stage-tag">Stage 2 &amp; 3</span>
        <h2 id="stage2Title">Customer journey — book &amp; manage</h2>
        <p class="pv-sub">
          These cards sign you in as <strong>demo@impacttravelasia.com</strong> automatically,
          then open that screen.
        </p>

        <div class="pv-grid">
          <a href="index.php#login" class="pv-card reveal">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5h3.5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H15"/><path d="m10 8 4 4-4 4M14 12H3"/></svg></span>
            <span class="pv-card-body"><strong>1. Sign in</strong><small>Use the demo account — or register a new one.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="dashboard.php#bookings" class="pv-card reveal" data-login="user">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg></span>
            <span class="pv-card-body"><strong>2. My Bookings</strong><small>Upcoming, completed and cancelled trips with statuses.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="dashboard.php#bookings" class="pv-card reveal" data-login="user">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/><circle cx="12" cy="12" r="9.5"/></svg></span>
            <span class="pv-card-body"><strong>3. New Booking</strong><small>Pick a category → listing, dates &amp; guests → live total.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="dashboard.php#favorites" class="pv-card reveal" data-login="user">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1Z"/></svg></span>
            <span class="pv-card-body"><strong>Favorites</strong><small>Saved destinations for quick rebooking.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="dashboard.php#reviews" class="pv-card reveal" data-login="user">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 2.5Z"/></svg></span>
            <span class="pv-card-body"><strong>Reviews</strong><small>Past reviews and the write-a-review form.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="dashboard.php#notifications" class="pv-card reveal" data-login="user">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8.5a6 6 0 1 0-12 0c0 6.5-2.5 7.5-2.5 7.5h17S18 15 18 8.5"/><path d="M13.9 20a2 2 0 0 1-3.8 0"/></svg></span>
            <span class="pv-card-body"><strong>Notifications</strong><small>Booking updates, promos and reminders.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="dashboard.php#payments" class="pv-card reveal" data-login="user">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/></svg></span>
            <span class="pv-card-body"><strong>Payment Methods</strong><small>Saved cards &amp; wallets, add-a-card form.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="dashboard.php#settings" class="pv-card reveal" data-login="user">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a1.7 1.7 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.06a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.06a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/></svg></span>
            <span class="pv-card-body"><strong>Settings</strong><small>Profile, notification preferences, password change.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="dashboard.php#help" class="pv-card reveal" data-login="user">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.3-2.8 3.8"/><path d="M12 17.2h.01"/></svg></span>
            <span class="pv-card-body"><strong>Help &amp; Support</strong><small>FAQs, contact channels and ticket button.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
        </div>
      </div>
    </section>

    <!-- ======================= STAGE 4 — ADMIN ======================= -->
    <section class="pv-section" aria-labelledby="stage4Title">
      <div class="container">
        <span class="pv-stage-tag">Stage 4</span>
        <h2 id="stage4Title">Admin console — run the platform</h2>
        <p class="pv-sub">
          These cards sign you in as <strong>admin@impacttravelasia.com</strong> automatically.
        </p>

        <div class="pv-grid">
          <a href="admin.php#overview" class="pv-card reveal" data-login="admin">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/></svg></span>
            <span class="pv-card-body"><strong>Overview</strong><small>KPIs, bookings-by-category chart, live activity feed.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="admin.php#users" class="pv-card reveal" data-login="admin">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
            <span class="pv-card-body"><strong>User Tracking</strong><small>Every registered user — status, activity, spend, actions.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="admin.php#activity" class="pv-card reveal" data-login="admin">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></span>
            <span class="pv-card-body"><strong>Activity Log</strong><small>Logins, signups, bookings, reviews and payments — live.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="admin.php#bookings" class="pv-card reveal" data-login="admin">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg></span>
            <span class="pv-card-body"><strong>All Bookings</strong><small>Every customer booking across the platform.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="admin.php#reviews" class="pv-card reveal" data-login="admin">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 2.5Z"/></svg></span>
            <span class="pv-card-body"><strong>Review Moderation</strong><small>Approve or hide reviews posted by users.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="admin.php#listings" class="pv-card reveal" data-login="admin">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg></span>
            <span class="pv-card-body"><strong>Listings</strong><small>Add condos, tours, vehicles &amp; bikes users can book.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
          <a href="admin.php#settings" class="pv-card reveal" data-login="admin">
            <span class="pv-card-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a1.7 1.7 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.06a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.06a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/></svg></span>
            <span class="pv-card-body"><strong>Settings &amp; Reset</strong><small>Admin profile, demo credentials, reset demo data.</small></span>
            <span class="pv-card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
          </a>
        </div>
      </div>
    </section>

    <!-- ======================= PREVIEW NOTE ======================= -->
    <section class="pv-section" aria-label="Preview note">
      <div class="container">
        <div class="pv-note reveal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 8h.01M11 12h1v4h1"/></svg>
          <p>
            <strong>Preview note.</strong> This is a front-end demo — sign-ins, bookings, reviews,
            users and activity all live in the browser's localStorage, so every action is safe to
            try. To restore a clean demo state, sign in as admin and use
            <strong>Settings → Reset All Demo Data</strong> (<code>admin.php#settings</code>),
            or clear the site data in the browser.
          </p>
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
          <a href="index.php#about">About</a>
          <a href="preview.php">System Preview</a>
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
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.3c2.6 0 2.9 0 3.9.1 2.6.1 3.8 1.4 3.9 3.9 0 1 0 1.3 0 3.7s0 2.7-.1 3.9c-.1 2.5-1.3 3.8-3.9 3.9-1 .1-1.3.1-3.9.1s-2.9 0-3.9-.1c-2.6-.1-3.8-1.4-3.9-3.9C4 17 4 16.7 4 12s0-2.7.1-3.7c.1-2.5 1.3-3.8 3.9-3.9 1-.1 1.3-.1 3.9-.1Zm0 3.6a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2Zm0 6.8a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0-5.4Zm5.3-7a1 1 0 1 0 0-1.9 1 1 0 0 0 0 1.9Z"/></svg>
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

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="public/assets/js/theme.js"></script>
  <script>
  (function () {
    "use strict";

    var header    = document.getElementById("siteHeader");
    var navToggle = document.getElementById("navToggle");
    var mobileMenu = document.getElementById("mobileMenu");
    var toastEl   = document.getElementById("toast");
    var toastTimer = null;

    function showToast(message) {
      toastEl.textContent = message;
      toastEl.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.classList.remove("is-visible");
      }, 3200);
    }

    /* sticky header state */
    function onScrollHeader() {
      header.classList.toggle("is-scrolled", window.scrollY > 30);
    }
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();

    /* mobile menu */
    function closeMobileMenu() {
      mobileMenu.hidden = true;
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
    navToggle.addEventListener("click", function () {
      var isOpen = !mobileMenu.hidden;
      if (isOpen) { closeMobileMenu(); return; }
      mobileMenu.hidden = false;
      navToggle.classList.add("is-open");
      navToggle.setAttribute("aria-expanded", "true");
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

    /* scroll reveal */
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 0.06 + "s";
      revealObserver.observe(el);
    });

    /* ---------- One-click demo sign-ins ----------
       Writes the same ita_session localStorage key that main.js creates,
       then sends the visitor to the requested screen. Login activity is
       tracked so it also shows up in the admin activity log. */
    var DEMO_ACCOUNTS = {
      user:  { name: "Alex Traveler", email: "demo@impacttravelasia.com",  role: "user"  },
      admin: { name: "System Admin",  email: "admin@impacttravelasia.com", role: "admin" }
    };

    function trackLogin(user) {
      try {
        var log = JSON.parse(localStorage.getItem("ita_activity")) || [];
        log.unshift({
          kind: "login",
          name: user.name,
          email: user.email,
          title: "Logged in",
          text: "",
          ts: Date.now()
        });
        if (log.length > 300) log.length = 300;
        localStorage.setItem("ita_activity", JSON.stringify(log));
      } catch (e) { /* ignore */ }
    }

    document.querySelectorAll("[data-login]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        var account = DEMO_ACCOUNTS[el.getAttribute("data-login")];
        if (!account) return;
        var next = el.getAttribute("data-next") || el.getAttribute("href") ||
                   (account.role === "admin" ? "admin.php" : "dashboard.php");
        localStorage.setItem("ita_session", JSON.stringify(account));
        trackLogin(account);
        showToast("Signed in as " + account.email + " — opening preview…");
        setTimeout(function () { window.location.href = next; }, 450);
      });
    });
  })();
  </script>
</body>
</html>
