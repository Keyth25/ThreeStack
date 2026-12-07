<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Super Admin Dashboard — IMPACT Travel Asia</title>
  <meta name="description" content="IMPACT Travel Asia super admin dashboard — platform monitoring, bookings, users, transactions, listings, maintenance, announcements and reports." />

  <!-- front-end auth guard: only admins may open this page -->
  <script>
    var __itaSession = null;
    try { __itaSession = JSON.parse(localStorage.getItem("ita_session")); } catch (e) {}
    if (!__itaSession || __itaSession.role !== "admin") {
      location.replace("index.php");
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
  <link rel="stylesheet" href="public/assets/css/admin.css?v=<?php echo @filemtime(__DIR__ . '/public/assets/css/admin.css') ?: '1'; ?>" />
</head>
<body>

  <div class="dash" id="dash">

    <!-- ======================= SIDEBAR ======================= -->
    <aside class="dash-sidebar" id="dashSidebar" aria-label="Admin menu">
      <a href="index.php" class="dash-brand" aria-label="Back to IMPACT Travel Asia home">
        <span class="brand-logo">
          <img src="public/assets/images/brand_compass_logo.png" alt="" width="42" height="42" />
        </span>
        <span class="brand-wordmark">
          <strong>IMPACT</strong>
          <span>TRAVEL&nbsp;ASIA</span>
        </span>
      </a>

      <div class="dash-user dash-user-admin">
        <span class="dash-avatar" id="adminAvatar" aria-hidden="true">SA</span>
        <span class="user-menu-meta">
          <strong id="adminName">System Admin</strong>
          <small id="adminEmail">admin@impacttravelasia.com</small>
        </span>
        <em class="admin-chip">SUPER&nbsp;ADMIN</em>
      </div>

      <nav class="dash-menu" aria-label="Admin modules">
        <button type="button" class="menu-item is-active" data-panel="dashboard">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/></svg>
          <span>Dashboard</span>
        </button>
        <button type="button" class="menu-item" data-panel="bookings">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>
          <span>Bookings</span>
          <em class="dash-badge dash-badge-teal" id="menuBookingBadge" hidden>0</em>
        </button>
        <button type="button" class="menu-item" data-panel="users">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span>Users</span>
          <em class="dash-badge dash-badge-teal" id="menuUserBadge">0</em>
        </button>
        <button type="button" class="menu-item" data-panel="listings">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>
          <span>Listings</span>
          <em class="dash-badge dash-badge-teal" id="menuListingBadge" hidden>0</em>
        </button>
        <button type="button" class="menu-item" data-panel="transactions">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/></svg>
          <span>Transactions</span>
        </button>
        <button type="button" class="menu-item" data-panel="reports">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>
          <span>Reports</span>
        </button>
        <button type="button" class="menu-item" data-panel="notifications">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>
          <span>Notifications</span>
          <em class="dash-badge dash-badge-teal" id="menuAnnounceBadge" hidden>0</em>
        </button>
        <button type="button" class="menu-item" data-panel="maintenance">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4.5 4.5 0 0 0-6 5.7L3 17.7V21h3.3l5.7-5.7a4.5 4.5 0 0 0 5.7-6l-3.2 3.2-2.5-.6-.6-2.5 3.3-3.1Z"/></svg>
          <span>Maintenance</span>
          <em class="dash-badge" id="menuMaintBadge" hidden>0</em>
        </button>
        <button type="button" class="menu-item" data-panel="activity">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          <span>Activity Log</span>
          <em class="dash-badge" id="menuActivityBadge" hidden>0</em>
        </button>
        <button type="button" class="menu-item" data-panel="reviews">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-1L12 2.5Z"/></svg>
          <span>Reviews</span>
        </button>
        <button type="button" class="menu-item" data-panel="settings">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06-.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.06a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l-.06-.06a1.7 1.7 0 0 0-.34 1.87v.06a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/></svg>
          <span>Settings</span>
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

      <header class="site-nav">
        <button type="button" class="dash-burger" id="dashBurger" aria-label="Open menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <div class="nav-title">
          <h1 class="nav-title-text" id="panelTitle">Dashboard</h1>
          <p class="nav-title-sub" id="panelSub">Platform-wide monitoring and analytics.</p>
        </div>
        <div class="nav-actions">
          <span class="live-dot" id="liveDot" title="Auto-refreshing — updates as platform data changes" aria-hidden="true"></span>
          <button type="button" class="topbar-icon" id="topbarRefresh" aria-label="Refresh data" title="Refresh data">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"/></svg>
          </button>
          <button type="button" class="topbar-icon theme-toggle" id="themeToggle" data-theme-toggle aria-label="Switch to dark mode">
            <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6"/></svg>
            <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.2A8.6 8.6 0 0 1 9.8 3.4a8.6 8.6 0 1 0 10.8 10.8Z"/></svg>
          </button>
          <a href="index.php" class="topbar-icon" aria-label="Back to website">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/></svg>
          </a>
          <span class="dash-avatar dash-avatar-sm" id="topbarAvatar" aria-hidden="true">SA</span>
        </div>
      </header>

      <main class="dash-content">

        <!-- ============ DASHBOARD (ANALYTICS OVERVIEW) ============ -->
        <section class="dash-panel is-active" id="panel-dashboard" data-title="Dashboard" data-sub="Platform-wide monitoring and analytics.">

          <!-- date-range filter — drives every stat, chart and table on this panel -->
          <div class="range-bar card" id="rangeBar">
            <div class="filter-tabs range-tabs" id="rangeTabs" role="tablist" aria-label="Date range">
              <button type="button" class="filter-tab" data-range="today">Today</button>
              <button type="button" class="filter-tab" data-range="7d">Last 7 Days</button>
              <button type="button" class="filter-tab" data-range="30d">Last 30 Days</button>
              <button type="button" class="filter-tab" data-range="month">This Month</button>
              <button type="button" class="filter-tab" data-range="lastmonth">Last Month</button>
              <button type="button" class="filter-tab is-active" data-range="all">All Time</button>
              <button type="button" class="filter-tab" data-range="custom">Custom</button>
            </div>
            <div class="range-inputs" id="rangeInputs" hidden>
              <input type="date" id="rangeFrom" aria-label="From date" />
              <span class="range-sep">to</span>
              <input type="date" id="rangeTo" aria-label="To date" />
              <button type="button" class="btn btn-primary btn-sm" id="rangeApply">Apply</button>
            </div>
            <span class="range-label" id="rangeLabel">All time</span>
          </div>

          <!-- row 1 — activity timeline · new users · KPI wave cards -->
          <div class="an-row an-row-1">
            <div class="card an-card">
              <div class="an-head">
                <h3><span class="an-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.6 2.3 5 13.4a.8.8 0 0 0 .62 1.3h4.66l-1.7 6.2c-.18.66.7 1.1 1.12.57L19.3 9.9a.8.8 0 0 0-.63-1.3h-4.4l1.86-5.74c.22-.68-.61-1.16-1.07-.63Z"/></svg></span>Recent Activities</h3>
                <button type="button" class="an-link" id="seeAllActivity">View All &rarr;</button>
              </div>
              <div class="an-timeline" id="overviewFeed"></div>
              <p class="panel-empty" id="overviewFeedEmpty" hidden>No activity in this date range.</p>
            </div>

            <div class="card an-card">
              <div class="an-head">
                <h3>New Users</h3>
                <button type="button" class="an-link" id="seeAllUsers">View All &rarr;</button>
              </div>
              <div class="an-user-list" id="newestUsers"></div>
            </div>

            <div class="an-kpis">
              <div class="an-kpi k-green">
                <div class="an-kpi-top">
                  <span class="an-kpi-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg></span>
                  <span class="an-kpi-head"><strong>Total Bookings</strong><small>All bookings made</small></span>
                  <span class="an-delta-slot" id="deltaBookings"></span>
                </div>
                <strong class="an-kpi-num" id="statBookings">0</strong>
                <svg class="an-spark" id="sparkBookings" viewBox="0 0 110 42" preserveAspectRatio="none" aria-hidden="true"></svg>
              </div>
              <div class="an-kpi k-blue">
                <div class="an-kpi-top">
                  <span class="an-kpi-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
                  <span class="an-kpi-head"><strong>Active Bookings</strong><small>Currently ongoing</small></span>
                  <span class="an-delta-slot" id="deltaActive"></span>
                </div>
                <strong class="an-kpi-num" id="statActive">0</strong>
                <svg class="an-spark" id="sparkActive" viewBox="0 0 110 42" preserveAspectRatio="none" aria-hidden="true"></svg>
              </div>
              <div class="an-kpi k-violet">
                <div class="an-kpi-top">
                  <span class="an-kpi-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
                  <span class="an-kpi-head"><strong>Total Users</strong><small>Registered users</small></span>
                  <span class="an-delta-slot" id="deltaUsers"></span>
                </div>
                <strong class="an-kpi-num" id="statUsers">0</strong>
                <svg class="an-spark" id="sparkUsers" viewBox="0 0 110 42" preserveAspectRatio="none" aria-hidden="true"></svg>
              </div>
              <div class="an-kpi k-mint">
                <div class="an-kpi-top">
                  <span class="an-kpi-ico" aria-hidden="true">&#8369;</span>
                  <span class="an-kpi-head"><strong>Total Revenue</strong><small>Total earnings</small></span>
                  <span class="an-delta-slot" id="deltaRevenue"></span>
                </div>
                <strong class="an-kpi-num" id="statRevenue">&#8369;0</strong>
                <svg class="an-spark" id="sparkRevenue" viewBox="0 0 110 42" preserveAspectRatio="none" aria-hidden="true"></svg>
              </div>
            </div>
          </div>

          <!-- row 2 — bookings trend wave chart + category donut -->
          <div class="an-row an-row-2">
            <div class="card an-card">
              <div class="an-head">
                <h3><span class="an-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20v-8M10 20V5M16 20v-6M22 20H2"/></svg></span>Bookings Overview</h3>
                <div class="an-tabs" id="trendTabs" role="tablist" aria-label="Trend granularity">
                  <button type="button" class="an-tab is-active" data-grain="day">Daily</button>
                  <button type="button" class="an-tab" data-grain="week">Weekly</button>
                  <button type="button" class="an-tab" data-grain="month">Monthly</button>
                  <button type="button" class="an-tab" data-grain="year">Yearly</button>
                </div>
              </div>
              <div class="an-chart" id="trendChart"></div>
              <div class="an-chart-legend">
                <span class="lg"><i class="lg-dot" style="background:#10B981"></i>Bookings</span>
                <span class="lg"><i class="lg-dot" style="background:#B9E9D6"></i>Cancellations</span>
              </div>
            </div>

            <div class="card an-card">
              <div class="an-head">
                <h3><span class="an-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.2 15.9A10 10 0 1 1 8.1 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg></span>Bookings by Category</h3>
              </div>
              <div class="an-donut-flex">
                <div class="an-donut" id="categoryDonut"></div>
                <ul class="an-legend-list" id="categoryLegend"></ul>
              </div>
            </div>
          </div>

          <!-- row 3 — recent bookings table + top services -->
          <div class="an-row an-row-3">
            <div class="card an-card">
              <div class="an-head">
                <h3><span class="an-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg></span>Recent Bookings</h3>
                <button type="button" class="an-link" id="seeAllBookings">View All &rarr;</button>
              </div>
              <div class="an-table-wrap">
                <table class="an-table" id="recentBookingTable">
                  <thead>
                    <tr><th>Reference</th><th>Customer</th><th>Service</th><th>Category</th><th>Amount</th><th>Status</th></tr>
                  </thead>
                  <tbody id="recentBookingBody"></tbody>
                </table>
              </div>
              <p class="panel-empty" id="recentBookingEmpty" hidden>No bookings in this date range.</p>
            </div>

            <div class="card an-card">
              <div class="an-head">
                <h3><span class="an-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4.5A1.5 1.5 0 0 0 3 7.5 3.5 3.5 0 0 0 6.5 11H7M17 6h2.5A1.5 1.5 0 0 1 21 7.5 3.5 3.5 0 0 1 17.5 11H17"/></svg></span>Top Services</h3>
                <button type="button" class="an-link" id="seeAllTop">View All &rarr;</button>
              </div>
              <div class="an-top-list" id="topServices"></div>
              <p class="panel-empty" id="topServicesEmpty" hidden>No bookings to rank yet.</p>
            </div>
          </div>
        </section>

        <!-- ============ ALL BOOKINGS ============ -->
        <section class="dash-panel" id="panel-bookings" data-title="Bookings" data-sub="Every reservation across all categories — confirm, reject or review.">
          <div class="book-toolbar">
            <div class="filter-tabs" id="adminBookingFilters" role="tablist" aria-label="Filter bookings by status">
              <button type="button" class="filter-tab is-active" data-filter="all">All</button>
              <button type="button" class="filter-tab" data-filter="upcoming">Pending</button>
              <button type="button" class="filter-tab" data-filter="confirmed">Confirmed</button>
              <button type="button" class="filter-tab" data-filter="completed">Completed</button>
              <button type="button" class="filter-tab" data-filter="cancelled">Cancelled</button>
              <button type="button" class="filter-tab" data-filter="rejected">Rejected</button>
            </div>
            <div class="filter-tabs" id="adminBookingCatFilters" role="tablist" aria-label="Filter bookings by category">
              <button type="button" class="filter-tab is-active" data-cat="all">All Categories</button>
              <button type="button" class="filter-tab" data-cat="Condo Booking">Condos</button>
              <button type="button" class="filter-tab" data-cat="Tourist Spot Booking">Tourist Spots</button>
              <button type="button" class="filter-tab" data-cat="Car Rental Booking">Cars</button>
              <button type="button" class="filter-tab" data-cat="Motorcycle Booking">Motorcycles</button>
              <button type="button" class="filter-tab" data-cat="Restaurant Booking">Restaurants</button>
            </div>
            <label class="admin-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <input type="search" id="bookingSearch" placeholder="Search ref, customer or listing..." autocomplete="off" />
            </label>
          </div>
          <p class="admin-count" id="adminBookingCount"></p>
          <div class="booking-list" id="adminBookingList"></div>
          <p class="panel-empty" id="adminBookingEmpty" hidden>No bookings match these filters.</p>
        </section>

        <!-- ============ USER TRACKING ============ -->
        <section class="dash-panel" id="panel-users" data-title="Users" data-sub="Monitor every registered user, their activity and bookings.">
          <div class="admin-toolbar">
            <label class="admin-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <input type="search" id="userSearch" placeholder="Search by name or email..." autocomplete="off" />
            </label>
            <div class="filter-tabs" id="userFilters" role="tablist" aria-label="Filter users">
              <button type="button" class="filter-tab is-active" data-filter="all">All</button>
              <button type="button" class="filter-tab" data-filter="active">Active</button>
              <button type="button" class="filter-tab" data-filter="new">New (14 days)</button>
              <button type="button" class="filter-tab" data-filter="suspended">Suspended</button>
            </div>
          </div>

          <p class="admin-count" id="userCount"></p>

          <div class="admin-table-wrap card">
            <table class="admin-table" id="userTable">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Last Active</th>
                  <th>Bookings</th>
                  <th>Total Spent</th>
                  <th class="th-actions">Actions</th>
                </tr>
              </thead>
              <tbody id="userTableBody"></tbody>
            </table>
            <p class="panel-empty" id="userEmpty" hidden>No users match this filter.</p>
          </div>
        </section>

        <!-- ============ LISTINGS ============ -->
        <section class="dash-panel" id="panel-listings" data-title="Listings" data-sub="Condos, tourist spots, cars, motorcycles and restaurants — availability and rates.">
          <div class="settings-grid listings-grid">

            <form class="card" id="listingForm">
              <h3>Add New Listing</h3>
              <label class="form-field">
                <span>Category</span>
                <select id="listingCat" required>
                  <option value="Condo Booking">Condo Stay</option>
                  <option value="Tourist Spot Booking">Tourist Spot</option>
                  <option value="Car Rental Booking">Vehicle</option>
                  <option value="Motorcycle Booking">Motorcycle</option>
                  <option value="Restaurant Booking">Restaurant</option>
                </select>
              </label>
              <label class="form-field">
                <span>Listing name</span>
                <input type="text" id="listingName" placeholder="e.g. Toyota Hiace — With Driver" maxlength="80" required />
              </label>
              <label class="form-field">
                <span>Location</span>
                <input type="text" id="listingPlace" placeholder="e.g. Boracay Island" maxlength="60" required />
              </label>
              <label class="form-field">
                <span>Rate in &#8369; <em class="rate-suffix" id="listingRateSuffix">per night</em></span>
                <input type="number" id="listingRate" min="1" step="1" placeholder="e.g. 2500" required />
              </label>
              <button type="submit" class="btn btn-primary">Add Listing</button>
              <p class="demo-note">New listings appear instantly in the matching booking category on the user dashboard.</p>
            </form>

            <div class="card">
              <h3>All Listings <span class="listing-total" id="listingTotal"></span></h3>
              <div class="filter-tabs" id="listingFilters" role="tablist" aria-label="Filter listings">
                <button type="button" class="filter-tab is-active" data-filter="all">All</button>
                <button type="button" class="filter-tab" data-filter="Condo Booking">Condos</button>
                <button type="button" class="filter-tab" data-filter="Tourist Spot Booking">Tourist Spots</button>
                <button type="button" class="filter-tab" data-filter="Car Rental Booking">Cars</button>
                <button type="button" class="filter-tab" data-filter="Motorcycle Booking">Motorcycles</button>
                <button type="button" class="filter-tab" data-filter="Restaurant Booking">Restaurants</button>
              </div>
              <div class="listing-list" id="listingList"></div>
              <p class="panel-empty" id="listingEmpty" hidden>No listings in this category yet.</p>
            </div>

          </div>
        </section>

        <!-- ============ TRANSACTIONS ============ -->
        <section class="dash-panel" id="panel-transactions" data-title="Transactions" data-sub="Payments, pending collections and refunds — derived from booking records.">
          <div class="stat-row stat-row-3">
            <div class="stat-card">
              <span class="stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg></span>
              <span class="stat-text">
                <strong class="stat-num" id="txCollected">&#8369;0</strong>
                <span class="stat-label">Collected Revenue</span>
              </span>
            </div>
            <div class="stat-card">
              <span class="stat-icon stat-icon-warn" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg></span>
              <span class="stat-text">
                <strong class="stat-num" id="txPending">&#8369;0</strong>
                <span class="stat-label">Pending (upcoming bookings)</span>
              </span>
            </div>
            <div class="stat-card">
              <span class="stat-icon stat-icon-danger" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9"/><path d="M3 5v7h7"/></svg></span>
              <span class="stat-text">
                <strong class="stat-num" id="txRefunded">&#8369;0</strong>
                <span class="stat-label">Refunded</span>
              </span>
            </div>
          </div>

          <div class="admin-split admin-split-wide">
            <div class="card">
              <h3>Revenue by Category</h3>
              <div class="bar-chart" id="txCategoryChart"></div>
            </div>
            <div class="card">
              <h3>Payment Events</h3>
              <div class="feed" id="txEventFeed"></div>
              <p class="panel-empty" id="txEventEmpty" hidden>No payment activity recorded yet.</p>
            </div>
          </div>

          <div class="card">
            <div class="card-head">
              <h3>Transaction Ledger <span class="listing-total" id="txCount"></span></h3>
              <div class="filter-tabs" id="txFilters" role="tablist" aria-label="Filter transactions">
                <button type="button" class="filter-tab is-active" data-filter="all">All</button>
                <button type="button" class="filter-tab" data-filter="paid">Paid</button>
                <button type="button" class="filter-tab" data-filter="pending">Pending</button>
                <button type="button" class="filter-tab" data-filter="refunded">Refunded</button>
              </div>
            </div>
            <div class="admin-table-wrap admin-table-plain">
              <table class="admin-table" id="txTable">
                <thead>
                  <tr><th>Reference</th><th>Customer</th><th>Service</th><th>Category</th><th>Amount</th><th>Status</th><th>Booked</th></tr>
                </thead>
                <tbody id="txTableBody"></tbody>
              </table>
              <p class="panel-empty" id="txEmpty" hidden>No transactions in this category.</p>
            </div>
            <p class="chart-note">One transaction per booking — generated from live booking records, so totals always match the Bookings module.</p>
          </div>
        </section>

        <!-- ============ REPORTS ============ -->
        <section class="dash-panel" id="panel-reports" data-title="Reports" data-sub="Platform-wide analytics for any date range.">
          <div class="range-bar card" id="reportRangeBar">
            <div class="filter-tabs range-tabs" id="reportRangeTabs" role="tablist" aria-label="Report date range">
              <button type="button" class="filter-tab" data-range="today">Today</button>
              <button type="button" class="filter-tab" data-range="7d">Last 7 Days</button>
              <button type="button" class="filter-tab is-active" data-range="30d">Last 30 Days</button>
              <button type="button" class="filter-tab" data-range="month">This Month</button>
              <button type="button" class="filter-tab" data-range="lastmonth">Last Month</button>
              <button type="button" class="filter-tab" data-range="all">All Time</button>
              <button type="button" class="filter-tab" data-range="custom">Custom</button>
            </div>
            <div class="range-inputs" id="reportRangeInputs" hidden>
              <input type="date" id="reportRangeFrom" aria-label="From date" />
              <span class="range-sep">to</span>
              <input type="date" id="reportRangeTo" aria-label="To date" />
              <button type="button" class="btn btn-primary btn-sm" id="reportRangeApply">Apply</button>
            </div>
            <span class="range-label" id="reportRangeLabel">Last 30 days</span>
            <button type="button" class="btn btn-outline btn-sm range-export" id="reportExport">Export CSV</button>
          </div>

          <div class="stat-row">
            <div class="stat-card">
              <span class="stat-text">
                <strong class="stat-num" id="repBookings">0</strong>
                <span class="stat-label">Bookings</span>
              </span>
            </div>
            <div class="stat-card">
              <span class="stat-text">
                <strong class="stat-num" id="repRevenue">&#8369;0</strong>
                <span class="stat-label">Revenue</span>
              </span>
            </div>
            <div class="stat-card">
              <span class="stat-text">
                <strong class="stat-num" id="repAvg">&#8369;0</strong>
                <span class="stat-label">Avg. Booking Value</span>
              </span>
            </div>
            <div class="stat-card">
              <span class="stat-text">
                <strong class="stat-num" id="repUsers">0</strong>
                <span class="stat-label">New Users</span>
              </span>
            </div>
          </div>

          <div class="admin-split">
            <div class="card">
              <h3>Category Breakdown</h3>
              <div class="admin-table-wrap admin-table-plain">
                <table class="admin-table admin-table-compact" id="reportCatTable">
                  <thead>
                    <tr><th>Category</th><th>Bookings</th><th>Revenue</th><th>Share</th></tr>
                  </thead>
                  <tbody id="reportCatBody"></tbody>
                </table>
              </div>
            </div>
            <div class="card">
              <h3>Booking Status</h3>
              <div class="bar-chart" id="reportStatusChart"></div>
              <hr class="card-sep" />
              <h3>Activity Volume</h3>
              <div class="bar-chart" id="reportActivityChart"></div>
            </div>
          </div>
        </section>

        <!-- ============ NOTIFICATIONS / ANNOUNCEMENTS ============ -->
        <section class="dash-panel" id="panel-notifications" data-title="Notifications" data-sub="Send announcements and alerts to every user on the platform.">
          <div class="settings-grid listings-grid">
            <form class="card" id="announceForm">
              <h3>New Announcement</h3>
              <label class="form-field">
                <span>Title</span>
                <input type="text" id="announceTitle" placeholder="e.g. Scheduled maintenance this weekend" maxlength="90" required />
              </label>
              <label class="form-field">
                <span>Message</span>
                <textarea id="announceText" placeholder="Write the announcement shown to all users..." maxlength="400" required></textarea>
              </label>
              <button type="submit" class="btn btn-primary">Publish Announcement</button>
              <p class="demo-note">Published announcements appear in the Notifications feed of every signed-in user.</p>
            </form>

            <div class="card">
              <h3>Published Announcements <span class="listing-total" id="announceTotal"></span></h3>
              <div class="announce-list" id="announceList"></div>
              <p class="panel-empty" id="announceEmpty" hidden>No announcements published yet.</p>
            </div>
          </div>
        </section>

        <!-- ============ MAINTENANCE ============ -->
        <section class="dash-panel" id="panel-maintenance" data-title="Maintenance" data-sub="Track maintenance requests and assignments across the platform.">
          <div class="settings-grid listings-grid">
            <form class="card" id="maintForm">
              <h3>New Maintenance Request</h3>
              <label class="form-field">
                <span>Request title</span>
                <input type="text" id="maintTitle" placeholder="e.g. A/C repair — Marina Bay Residences" maxlength="90" required />
              </label>
              <div class="form-field-row">
                <label class="form-field">
                  <span>Category</span>
                  <select id="maintCat" required>
                    <option value="Condo Booking">Condo</option>
                    <option value="Tourist Spot Booking">Tourist Spot</option>
                    <option value="Car Rental Booking">Car</option>
                    <option value="Motorcycle Booking">Motorcycle</option>
                    <option value="Restaurant Booking">Restaurant</option>
                    <option value="Platform">Platform</option>
                  </select>
                </label>
                <label class="form-field">
                  <span>Priority</span>
                  <select id="maintPriority" required>
                    <option value="low">Low</option>
                    <option value="normal" selected>Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </label>
              </div>
              <label class="form-field">
                <span>Assign to</span>
                <input type="text" id="maintAssignee" placeholder="e.g. Facilities Team" maxlength="60" required />
              </label>
              <label class="form-field">
                <span>Notes</span>
                <textarea id="maintNotes" placeholder="Details, affected unit or vehicle, contact info..."></textarea>
              </label>
              <button type="submit" class="btn btn-primary">Create Request</button>
            </form>

            <div class="card">
              <h3>Requests <span class="listing-total" id="maintTotal"></span></h3>
              <div class="filter-tabs" id="maintFilters" role="tablist" aria-label="Filter maintenance requests">
                <button type="button" class="filter-tab is-active" data-filter="all">All</button>
                <button type="button" class="filter-tab" data-filter="open">Open</button>
                <button type="button" class="filter-tab" data-filter="progress">In Progress</button>
                <button type="button" class="filter-tab" data-filter="done">Resolved</button>
              </div>
              <div class="maint-list" id="maintList"></div>
              <p class="panel-empty" id="maintEmpty" hidden>No maintenance requests in this category.</p>
            </div>
          </div>
        </section>

        <!-- ============ ACTIVITY LOG ============ -->
        <section class="dash-panel" id="panel-activity" data-title="Activity Log" data-sub="Every event across the platform, newest first.">
          <div class="admin-toolbar">
            <div class="filter-tabs" id="activityFilters" role="tablist" aria-label="Filter activity">
              <button type="button" class="filter-tab is-active" data-kind="all">All</button>
              <button type="button" class="filter-tab" data-kind="login">Logins</button>
              <button type="button" class="filter-tab" data-kind="signup">Signups</button>
              <button type="button" class="filter-tab" data-kind="booking">Bookings</button>
              <button type="button" class="filter-tab" data-kind="cancel">Cancellations</button>
              <button type="button" class="filter-tab" data-kind="payment">Payments</button>
              <button type="button" class="filter-tab" data-kind="review">Reviews</button>
              <button type="button" class="filter-tab" data-kind="admin">Admin</button>
              <button type="button" class="filter-tab" data-kind="maintenance">Maintenance</button>
              <button type="button" class="filter-tab" data-kind="announce">Announcements</button>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="clearActivity">Clear Log</button>
          </div>
          <div class="feed feed-full" id="activityFeed"></div>
          <p class="panel-empty" id="activityEmpty" hidden>No activity recorded in this category yet.</p>
        </section>

        <!-- ============ REVIEWS ============ -->
        <section class="dash-panel" id="panel-reviews" data-title="Reviews" data-sub="Approve or hide reviews posted by users.">
          <div class="review-list" id="adminReviewList"></div>
          <p class="panel-empty" id="adminReviewEmpty" hidden>No reviews to moderate.</p>
        </section>

        <!-- ============ SETTINGS ============ -->
        <section class="dash-panel" id="panel-settings" data-title="Settings" data-sub="Admin account and platform data controls.">
          <div class="settings-grid">

            <form class="card" id="adminProfileForm">
              <h3>Admin Profile</h3>
              <label class="form-field">
                <span>Display name</span>
                <input type="text" id="adminSetName" required />
              </label>
              <label class="form-field">
                <span>Email</span>
                <input type="email" id="adminSetEmail" required />
              </label>
              <button type="submit" class="btn btn-primary">Save Changes</button>
            </form>

            <div class="card">
              <h3>Demo Access</h3>
              <div class="cred-list">
                <div class="cred-row">
                  <span class="cred-tag cred-tag-admin">ADMIN</span>
                  <span><strong>admin@impacttravelasia.com</strong><small>admin123</small></span>
                </div>
                <div class="cred-row">
                  <span class="cred-tag">USER</span>
                  <span><strong>demo@impacttravelasia.com</strong><small>demo123</small></span>
                </div>
              </div>
              <p>Front-end demo only — credentials and tracking data live in this browser's localStorage.</p>
            </div>

            <div class="card card-danger">
              <h3>Demo Data</h3>
              <p>Clear admin flags (suspensions, hidden reviews, booking status changes, listing toggles) and reseed the dashboard.</p>
              <button type="button" class="btn btn-danger-outline" id="resetAdminState">Reset Admin Changes</button>
              <hr class="card-sep" />
              <p>Clear <em>everything</em> — registered users, tracked activity, bookings, listings, maintenance, announcements and admin flags.</p>
              <button type="button" class="btn btn-danger-outline" id="resetAllData">Reset All Demo Data</button>
            </div>

          </div>
        </section>

      </main>
    </div>
  </div>

  <!-- ======================= USER DETAIL MODAL ======================= -->
  <div class="modal-backdrop" id="userModal" hidden>
    <div class="modal modal-user" role="dialog" aria-modal="true" aria-labelledby="userModalName">
      <button type="button" class="modal-close" data-close-modal aria-label="Close dialog">&times;</button>
      <div id="userDetailContent"></div>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="public/assets/js/theme.js"></script>
  <script src="public/assets/js/admin.js?v=<?php echo @filemtime(__DIR__ . '/public/assets/js/admin.js') ?: '1'; ?>"></script>
</body>
</html>
