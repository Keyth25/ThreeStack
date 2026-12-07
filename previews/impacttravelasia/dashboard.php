<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Dashboard — IMPACT Travel Asia</title>
  <meta name="description" content="IMPACT Travel Asia user dashboard — bookings, favorites, reviews, notifications, payments and settings." />

  <!-- front-end auth guard: bounce to the landing page when not signed in,
       and send admins to their own dashboard -->
  <script>
    var __itaSession = null;
    try { __itaSession = JSON.parse(localStorage.getItem("ita_session")); } catch (e) {}
    if (!__itaSession || !__itaSession.email) {
      location.replace("index.php");
    } else if (__itaSession.role === "admin") {
      location.replace("admin.php");
    }
  </script>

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
  <link rel="stylesheet" href="public/assets/css/dashboard.css?v=<?php echo @filemtime(__DIR__ . '/public/assets/css/dashboard.css') ?: '1'; ?>" />
</head>
<body>

  <div class="dash" id="dash">

    <!-- ======================= SIDEBAR ======================= -->
    <aside class="dash-sidebar" id="dashSidebar" aria-label="User menu">
      <a href="index.php" class="dash-brand" aria-label="Back to IMPACT Travel Asia home">
        <span class="brand-logo">
          <img src="public/assets/images/brand_compass_logo.png" alt="" width="42" height="42" />
        </span>
        <span class="brand-wordmark">
          <strong>IMPACT</strong>
          <span>TRAVEL&nbsp;ASIA</span>
        </span>
      </a>

      <div class="dash-user">
        <span class="dash-avatar" id="userAvatar" aria-hidden="true">AT</span>
        <span class="user-menu-meta">
          <strong id="userName">Alex Traveler</strong>
          <small id="userEmail">demo@impacttravelasia.com</small>
        </span>
      </div>

      <nav class="dash-menu" aria-label="Dashboard modules">
        <button type="button" class="menu-item is-active" data-panel="bookings">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>
          <span>My Bookings</span>
        </button>
        <button type="button" class="menu-item" data-panel="favorites">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1Z"/></svg>
          <span>Favorites</span>
        </button>
        <button type="button" class="menu-item" data-panel="reviews">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 2.5Z"/></svg>
          <span>Reviews</span>
        </button>
        <button type="button" class="menu-item" data-panel="notifications" id="menuNotifItem">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8.5a6 6 0 1 0-12 0c0 6.5-2.5 7.5-2.5 7.5h17S18 15 18 8.5"/><path d="M13.9 20a2 2 0 0 1-3.8 0"/></svg>
          <span>Notifications</span>
          <em class="dash-badge" id="menuNotifBadge">2</em>
        </button>
        <button type="button" class="menu-item" data-panel="payments">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/></svg>
          <span>Payment Methods</span>
        </button>
        <button type="button" class="menu-item" data-panel="settings">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.06a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.06a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/></svg>
          <span>Settings</span>
        </button>
        <button type="button" class="menu-item" data-panel="help">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.3-2.8 3.8"/><path d="M12 17.2h.01"/></svg>
          <span>Help &amp; Support</span>
        </button>
      </nav>

      <button type="button" class="menu-item menu-logout" id="logoutBtn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H15"/><path d="m10 8-4 4 4 4M6 12h14"/></svg>
        <span>Log Out</span>
      </button>
    </aside>
    <div class="dash-scrim" id="dashScrim" hidden></div>

    <!-- ======================= MAIN ======================= -->
    <div class="dash-main">

    <!-- ======================= TOP NAV ======================= -->
    <header class="site-nav">
      <button type="button" class="dash-burger" id="dashBurger" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>

      <div class="nav-title">
        <span class="nav-title-text" id="navTitle">My Bookings</span>
        <small class="nav-title-sub" id="navSub">Track, manage and book your trips.</small>
      </div>

      <nav class="nav-tabs" aria-label="Dashboard sections">
        <button type="button" class="nav-tab is-active" data-panel="bookings">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>
          <span>My Bookings</span>
        </button>
        <a href="index.php#explore" class="nav-tab">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.8-4.8"/></svg>
          <span>Explore</span>
        </a>
      </nav>

      <div class="nav-actions">
        <div class="nav-notif">
          <button type="button" class="topbar-icon" id="topbarNotif" aria-label="Notifications" aria-haspopup="dialog" aria-expanded="false" aria-controls="notifDrop">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8.5a6 6 0 1 0-12 0c0 6.5-2.5 7.5-2.5 7.5h17S18 15 18 8.5"/><path d="M13.9 20a2 2 0 0 1-3.8 0"/></svg>
            <em class="topbar-badge" id="topbarNotifBadge">2</em>
          </button>

          <div class="notif-drop" id="notifDrop" role="dialog" aria-label="Notifications" hidden>
            <div class="notif-drop-head">
              <strong>Notifications</strong>
              <button type="button" class="notif-drop-read" id="dropMarkAllRead">Mark all as read</button>
            </div>
            <div class="notif-drop-list" id="notifDropList"></div>
            <button type="button" class="notif-drop-all" id="notifViewAll">
              View all notifications
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            </button>
          </div>
        </div>
        <button type="button" class="topbar-icon theme-toggle" id="themeToggle" data-theme-toggle aria-label="Switch to dark mode">
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6"/></svg>
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.2A8.6 8.6 0 0 1 9.8 3.4a8.6 8.6 0 1 0 10.8 10.8Z"/></svg>
        </button>
        <a href="index.php" class="topbar-icon topbar-home" aria-label="Back to website">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/></svg>
        </a>

        <div class="nav-user">
          <button type="button" class="nav-user-btn" id="navUserBtn" aria-haspopup="true" aria-expanded="false" aria-controls="userMenu" aria-label="Account menu">
            <span class="dash-avatar dash-avatar-sm" id="topbarAvatar" aria-hidden="true">AT</span>
            <svg class="nav-user-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>

          <div class="user-menu" id="userMenu" role="menu" hidden>
            <div class="user-menu-head">
              <span class="dash-avatar" id="dropAvatar" aria-hidden="true">AT</span>
              <span class="user-menu-meta">
                <strong id="dropName">Alex Traveler</strong>
                <small id="dropEmail">demo@impacttravelasia.com</small>
              </span>
            </div>
            <button type="button" class="menu-item is-active" data-panel="bookings" role="menuitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>
              <span>My Bookings</span>
            </button>
            <button type="button" class="menu-item" data-panel="favorites" role="menuitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1Z"/></svg>
              <span>Favorites</span>
            </button>
            <button type="button" class="menu-item" data-panel="reviews" role="menuitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 2.5Z"/></svg>
              <span>Reviews</span>
            </button>
            <button type="button" class="menu-item" data-panel="notifications" role="menuitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8.5a6 6 0 1 0-12 0c0 6.5-2.5 7.5-2.5 7.5h17S18 15 18 8.5"/><path d="M13.9 20a2 2 0 0 1-3.8 0"/></svg>
              <span>Notifications</span>
              <em class="dash-badge" id="dropNotifBadge">2</em>
            </button>
            <button type="button" class="menu-item" data-panel="payments" role="menuitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/></svg>
              <span>Payment Methods</span>
            </button>
            <button type="button" class="menu-item" data-panel="settings" role="menuitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.06a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.06a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/></svg>
              <span>Settings</span>
            </button>
            <button type="button" class="menu-item" data-panel="help" role="menuitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.3-2.8 3.8"/><path d="M12 17.2h.01"/></svg>
              <span>Help &amp; Support</span>
            </button>
            <button type="button" class="menu-item menu-logout" id="dropLogoutBtn" role="menuitem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H15"/><path d="m10 8-4 4 4 4M6 12h14"/></svg>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- ======================= HERO ======================= -->
    <section class="dash-hero">
      <div class="dash-hero-inner">
        <h1 id="heroTitle">Welcome back, <span id="heroName">Traveler</span></h1>
        <p id="heroSub">Ready for your next adventure? Here's a quick look at your trips.</p>

        <div class="stat-row" id="statRow">
          <button type="button" class="stat-card" data-goto-filter="upcoming">
            <span class="stat-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>
            </span>
            <span class="stat-text">
              <strong class="stat-num" id="statUpcoming">2</strong>
              <span class="stat-label">Upcoming</span>
            </span>
            <span class="stat-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            </span>
          </button>

          <button type="button" class="stat-card" data-goto-filter="completed">
            <span class="stat-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="m8 12.4 2.7 2.7L16.3 9"/></svg>
            </span>
            <span class="stat-text">
              <strong class="stat-num" id="statCompleted">2</strong>
              <span class="stat-label">Completed</span>
            </span>
            <span class="stat-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            </span>
          </button>

          <button type="button" class="stat-card" data-goto-filter="cancelled">
            <span class="stat-icon stat-icon-danger" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="m9 9 6 6m0-6-6 6"/></svg>
            </span>
            <span class="stat-text">
              <strong class="stat-num" id="statCancelled">1</strong>
              <span class="stat-label">Cancelled</span>
            </span>
            <span class="stat-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            </span>
          </button>

          <div class="stat-card stat-card-accent">
            <span class="stat-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7H5a2 2 0 0 1-2-2 2 2 0 0 1 2-2h13v4"/><path d="M3 5v13a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2"/><circle cx="16.5" cy="14.5" r="1.3" fill="currentColor" stroke="none"/></svg>
            </span>
            <span class="stat-text">
              <strong class="stat-num" id="statSpend">&#8369;30,700</strong>
              <span class="stat-label">Total Spent</span>
            </span>
            <svg class="stat-bars" viewBox="0 0 64 44" aria-hidden="true">
              <rect x="2"  y="26" width="9" height="18" rx="3"/>
              <rect x="15" y="18" width="9" height="26" rx="3"/>
              <rect x="28" y="30" width="9" height="14" rx="3"/>
              <rect x="41" y="10" width="9" height="34" rx="3"/>
              <rect x="54" y="22" width="9" height="22" rx="3"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================= MAIN ======================= -->
    <main class="dash-content">

        <!-- ============ MY BOOKINGS ============ -->
        <section class="dash-panel is-active" id="panel-bookings" data-title="My Bookings" data-sub="Track, manage and book your trips." data-hero="Welcome back, {name}" data-hero-sub="Ready for your next adventure? Here's a quick look at your trips.">
          <div class="book-toolbar">
            <div class="filter-tabs" id="bookingFilters" role="tablist" aria-label="Filter bookings">
              <button type="button" class="filter-tab is-active" data-filter="all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>
                All
              </button>
              <button type="button" class="filter-tab" data-filter="upcoming">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>
                Upcoming
              </button>
              <button type="button" class="filter-tab" data-filter="completed">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m8 12.4 2.7 2.7L16.3 9"/></svg>
                Completed
              </button>
              <button type="button" class="filter-tab" data-filter="cancelled">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m9 9 6 6m0-6-6 6"/></svg>
                Cancelled
              </button>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="newBookingBtn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.5 2.5 11 13"/><path d="M21.5 2.5 14.8 21.5l-3.8-8.5-8.5-3.8 19-6.7Z"/></svg>
              New Booking
            </button>
          </div>

          <div class="book-layout">
            <div class="book-main">
              <div class="booking-list" id="bookingList"></div>
              <p class="panel-empty" id="bookingEmpty" hidden>No bookings in this category yet.</p>
              <nav class="booking-pages" id="bookingPages" aria-label="Booking pages"></nav>
            </div>

            <!-- ============ QUICK BOOK — category cards beside the list ============ -->
            <aside class="book-again" id="bookAgain" aria-label="Start a new booking">
              <div class="book-again-head">
                <h2>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.5 2.5 11 13"/><path d="M21.5 2.5 14.8 21.5l-3.8-8.5-8.5-3.8 19-6.7Z"/></svg>
                  What Would You Like to Book?
                </h2>
                <p>Pick a category below to browse its listings and start a new booking.</p>
              </div>
              <div class="book-grid" id="bookGrid">
                <a href="bookings.php#cat-condo" class="category-card" data-booking="Condo Booking" data-icon="condo">
                  <img src="public/assets/images/02_condo_booking.jpg" alt="Condo Booking — Stay in comfort" loading="lazy" />
                  <span class="card-label" aria-hidden="true">
                    <strong>Condo Booking</strong>
                    <small>Book Now &#8594;</small>
                  </span>
                </a>
                <a href="bookings.php#cat-spot" class="category-card" data-booking="Tourist Spot Booking" data-icon="spot">
                  <img src="public/assets/images/03_tourist_spot_booking.jpg" alt="Tourist Spot Booking — Explore more" loading="lazy" />
                  <span class="card-label" aria-hidden="true">
                    <strong>Tourist Spot</strong>
                    <small>Book Now &#8594;</small>
                  </span>
                </a>
                <a href="bookings.php#cat-car" class="category-card" data-booking="Car Rental Booking" data-icon="car">
                  <img src="public/assets/images/04_car_rental.jpg" alt="Car Rental Booking — Drive your journey" loading="lazy" />
                  <span class="card-label" aria-hidden="true">
                    <strong>Car Rental</strong>
                    <small>Book Now &#8594;</small>
                  </span>
                </a>
                <a href="bookings.php#cat-moto" class="category-card" data-booking="Motorcycle Booking" data-icon="moto">
                  <img src="public/assets/images/05_motorcycle_booking.jpg" alt="Motorcycle Booking — Ride freely" loading="lazy" />
                  <span class="card-label" aria-hidden="true">
                    <strong>Motorcycle</strong>
                    <small>Book Now &#8594;</small>
                  </span>
                </a>
                <a href="bookings.php#cat-resto" class="category-card" data-booking="Restaurant Booking" data-icon="resto">
                  <img src="public/assets/images/11_restaurant_booking.jpg" alt="Restaurant Booking — Reserve a table" loading="lazy" />
                  <span class="card-label" aria-hidden="true">
                    <strong>Restaurant</strong>
                    <small>Book Now &#8594;</small>
                  </span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        <!-- ============ FAVORITES ============ -->
        <section class="dash-panel" id="panel-favorites" data-title="Favorites" data-sub="Places and stays you saved for later." data-hero="Your Favorites" data-hero-sub="All the places and stays you saved for later, in one spot.">
          <div class="fav-grid" id="favGrid"></div>
          <p class="panel-empty" id="favEmpty" hidden>No favorites yet. <a href="index.php#explore">Explore listings</a> and tap the heart to save them here.</p>
          <div class="panel-cta">
            <a href="index.php#explore" class="btn btn-outline">Explore More Listings</a>
          </div>
        </section>

        <!-- ============ REVIEWS ============ -->
        <section class="dash-panel" id="panel-reviews" data-title="Reviews" data-sub="Share your experience with other travelers." data-hero="Your Reviews" data-hero-sub="Share your experience and help other travelers pick their next trip.">
          <div class="review-layout">
            <div class="review-list" id="reviewList"></div>

            <form class="card review-form" id="reviewForm">
              <h3>Write a Review</h3>
              <label class="form-field">
                <span>Trip</span>
                <select id="reviewTrip" required>
                  <option value="Azure Sands Resort Condo — Boracay">Azure Sands Resort Condo — Boracay</option>
                  <option value="El Nido Island Hopping — Tour A">El Nido Island Hopping — Tour A</option>
                  <option value="Toyota Vios Rental — Cebu">Toyota Vios Rental — Cebu</option>
                  <option value="Honda Click 125i — Siargao">Honda Click 125i — Siargao</option>
                </select>
              </label>
              <div class="form-field">
                <span>Rating</span>
                <div class="star-input" id="starInput" role="radiogroup" aria-label="Your rating">
                  <button type="button" data-star="1" aria-label="1 star"><svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg></button>
                  <button type="button" data-star="2" aria-label="2 stars"><svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg></button>
                  <button type="button" data-star="3" aria-label="3 stars"><svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg></button>
                  <button type="button" data-star="4" aria-label="4 stars"><svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg></button>
                  <button type="button" data-star="5" aria-label="5 stars"><svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg></button>
                </div>
              </div>
              <label class="form-field">
                <span>Your review</span>
                <textarea id="reviewText" rows="4" placeholder="How was your trip?" required></textarea>
              </label>
              <button type="submit" class="btn btn-primary btn-block">Post Review</button>
            </form>
          </div>
        </section>

        <!-- ============ NOTIFICATIONS ============ -->
        <section class="dash-panel" id="panel-notifications" data-title="Notifications" data-sub="Booking updates, promos and reminders." data-hero="Notifications" data-hero-sub="Booking updates, promos and reminders — all in one feed.">
          <div class="panel-toolbar">
            <button type="button" class="btn btn-outline btn-sm" id="markAllRead">Mark all as read</button>
          </div>
          <div class="notif-list" id="notifList"></div>
        </section>

        <!-- ============ PAYMENT METHODS ============ -->
        <section class="dash-panel" id="panel-payments" data-title="Payment Methods" data-sub="Manage your saved cards and wallets." data-hero="Payment Methods" data-hero-sub="Manage your saved cards and wallets for a faster checkout.">
          <div class="pay-layout">
            <div class="pay-list" id="payList"></div>

            <form class="card pay-form" id="payForm">
              <h3>Add a Card</h3>
              <label class="form-field">
                <span>Name on card</span>
                <input type="text" id="cardName" placeholder="Alex Traveler" autocomplete="cc-name" required />
              </label>
              <label class="form-field">
                <span>Card number</span>
                <input type="text" id="cardNumber" placeholder="4242 4242 4242 4242" inputmode="numeric" maxlength="19" autocomplete="cc-number" required />
              </label>
              <div class="form-field-row">
                <label class="form-field">
                  <span>Expiry</span>
                  <input type="text" id="cardExpiry" placeholder="MM/YY" maxlength="5" autocomplete="cc-exp" required />
                </label>
                <label class="form-field">
                  <span>CVV</span>
                  <input type="password" id="cardCvv" placeholder="123" maxlength="4" inputmode="numeric" autocomplete="cc-csc" required />
                </label>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Save Card</button>
              <p class="demo-note">Front-end demo — card details are stored only in your browser.</p>
            </form>
          </div>
        </section>

        <!-- ============ SETTINGS ============ -->
        <section class="dash-panel" id="panel-settings" data-title="Settings" data-sub="Manage your profile, preferences and security." data-hero="Account Settings" data-hero-sub="Keep your profile, preferences and security up to date.">
          <div class="settings-grid">

            <form class="card" id="profileForm">
              <h3>Profile</h3>
              <label class="form-field">
                <span>Full name</span>
                <input type="text" id="setName" required />
              </label>
              <label class="form-field">
                <span>Email</span>
                <input type="email" id="setEmail" required />
              </label>
              <label class="form-field">
                <span>Phone</span>
                <input type="tel" id="setPhone" placeholder="+63 912 345 6789" />
              </label>
              <label class="form-field">
                <span>Location</span>
                <input type="text" id="setLocation" placeholder="Manila, Philippines" />
              </label>
              <button type="submit" class="btn btn-primary">Save Changes</button>
            </form>

            <div class="card">
              <h3>Notifications</h3>
              <label class="switch-row">
                <span><strong>Booking updates</strong><small>Confirmations, reminders and changes.</small></span>
                <span class="switch"><input type="checkbox" id="prefBooking" checked /><i></i></span>
              </label>
              <label class="switch-row">
                <span><strong>Promos &amp; deals</strong><small>Discounts and seasonal offers.</small></span>
                <span class="switch"><input type="checkbox" id="prefPromo" checked /><i></i></span>
              </label>
              <label class="switch-row">
                <span><strong>Email receipts</strong><small>Payment receipts sent to your inbox.</small></span>
                <span class="switch"><input type="checkbox" id="prefReceipt" /><i></i></span>
              </label>
            </div>

            <form class="card" id="passwordForm">
              <h3>Change Password</h3>
              <label class="form-field">
                <span>Current password</span>
                <input type="password" id="pwCurrent" autocomplete="current-password" required />
              </label>
              <label class="form-field">
                <span>New password</span>
                <input type="password" id="pwNew" minlength="8" autocomplete="new-password" required />
              </label>
              <label class="form-field">
                <span>Confirm new password</span>
                <input type="password" id="pwConfirm" minlength="8" autocomplete="new-password" required />
              </label>
              <button type="submit" class="btn btn-primary">Update Password</button>
            </form>

            <div class="card card-danger">
              <h3>Account</h3>
              <p>Signed in with a front-end demo session. Clearing it removes saved preferences on this device.</p>
              <button type="button" class="btn btn-danger-outline" id="resetDemo">Reset Demo Data</button>
            </div>

          </div>
        </section>

        <!-- ============ HELP & SUPPORT ============ -->
        <section class="dash-panel" id="panel-help" data-title="Help &amp; Support" data-sub="We're here 24/7 for anything you need." data-hero="Help &amp; Support" data-hero-sub="Questions, refunds or changes — we're here 24/7 for anything you need.">
          <div class="help-grid">
            <div class="card">
              <h3>Frequently Asked Questions</h3>
              <div class="faq" id="faqList">
                <details class="faq-item">
                  <summary>How do I cancel or reschedule a booking?<span class="faq-chev" aria-hidden="true"></span></summary>
                  <p>Open <strong>My Bookings</strong>, pick the trip, then choose Cancel. Rescheduling is free up to 48 hours before the trip date.</p>
                </details>
                <details class="faq-item">
                  <summary>When will I get my refund?<span class="faq-chev" aria-hidden="true"></span></summary>
                  <p>Refunds are processed within 5&ndash;10 business days back to your original payment method.</p>
                </details>
                <details class="faq-item">
                  <summary>Can I book for someone else?<span class="faq-chev" aria-hidden="true"></span></summary>
                  <p>Yes. Add the lead traveler's name during checkout &mdash; all confirmations will still go to your email.</p>
                </details>
                <details class="faq-item">
                  <summary>What payment methods do you accept?<span class="faq-chev" aria-hidden="true"></span></summary>
                  <p>Visa, Mastercard, GCash, Maya, and PayPal. You can save them under <strong>Payment Methods</strong>.</p>
                </details>
                <details class="faq-item">
                  <summary>Do you offer travel insurance?<span class="faq-chev" aria-hidden="true"></span></summary>
                  <p>Insurance add-ons are available during checkout for tours and vehicle rentals.</p>
                </details>
              </div>
            </div>

            <div class="help-side">
              <div class="card help-contact">
                <h3>Contact Us</h3>
                <a href="mailto:hello@impacttravelasia.com" class="contact-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m21 7.5-9 6-9-6"/></svg>
                  <span><strong>Email</strong><small>hello@impacttravelasia.com</small></span>
                </a>
                <a href="tel:+639123456789" class="contact-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3h3l1.7 4.5-2.2 1.6a12.6 12.6 0 0 0 5.8 5.8l1.6-2.2L21 14.4v3a2.6 2.6 0 0 1-2.8 2.6C9.6 19.5 4.5 14.4 4 5.8A2.6 2.6 0 0 1 6.6 3Z"/></svg>
                  <span><strong>Phone</strong><small>+63 912 345 6789</small></span>
                </a>
                <div class="contact-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>
                  <span><strong>Support hours</strong><small>24/7 &mdash; every day of the year</small></span>
                </div>
              </div>

              <div class="card help-cta">
                <h3>Still need help?</h3>
                <p>Send us a message and our travel team will get back within the hour.</p>
                <button type="button" class="btn btn-primary btn-block" id="helpTicketBtn">Submit a Ticket</button>
              </div>
            </div>
          </div>
        </section>

    </main>
    </div>
  </div>

  <!-- ======================= NEW BOOKING MODAL ======================= -->
  <div class="modal-backdrop" id="bookModal" hidden>
    <div class="modal modal-book" role="dialog" aria-modal="true" aria-labelledby="bookModalTitle">
      <button type="button" class="modal-close" data-close-modal aria-label="Close dialog">&times;</button>
      <div class="book-hero"><img id="bookHero" src="public/assets/images/02_condo_booking.jpg" alt="" /></div>
      <h3 id="bookModalTitle">New Booking</h3>
      <p class="modal-text" id="bookModalHint"></p>
      <form id="bookForm">
        <label class="form-field">
          <span>Choose a listing</span>
          <select id="bookListing" required></select>
        </label>
        <div class="form-field-row">
          <label class="form-field">
            <span id="bookStartLabel">Start date</span>
            <input type="date" id="bookStart" required />
          </label>
          <label class="form-field" id="bookEndWrap">
            <span id="bookEndLabel">End date</span>
            <input type="date" id="bookEnd" />
          </label>
        </div>
        <label class="form-field">
          <span id="bookExtraLabel">Guests</span>
          <input type="number" id="bookExtra" min="1" max="15" value="2" required />
        </label>
        <div class="book-total">
          <span class="book-total-label">Estimated total <small id="bookTotalNote"></small></span>
          <strong id="bookTotal">&#8369;0</strong>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Confirm Booking</button>
        <p class="demo-note">Front-end demo — the booking is saved only in your browser.</p>
      </form>
    </div>
  </div>

  <!-- ======================= BOOKING DETAILS MODAL ======================= -->
  <div class="modal-backdrop" id="detailModal" hidden>
    <div class="modal modal-book" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
      <button type="button" class="modal-close" data-close-modal aria-label="Close dialog">&times;</button>
      <div id="detailContent"></div>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="public/assets/js/theme.js"></script>
  <script src="public/assets/js/dashboard.js?v=<?php echo @filemtime(__DIR__ . '/public/assets/js/dashboard.js') ?: '1'; ?>"></script>
</body>
</html>
