<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark light" />
  <title>ThreeStack — Systems Built to Be Yours</title>
  <meta name="description" content="ThreeStack is a freelance team that builds complete, ready-to-acquire systems — POS, inventory, booking, management, and more. Browse our work. Make it yours." />
  <script>
    try {
      document.documentElement.dataset.theme = localStorage.getItem("ts-theme") ||
        (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    } catch (e) { document.documentElement.dataset.theme = "dark"; }
  </script>
  <link rel="icon" type="image/png" href="assets/img/logo-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link rel="modulepreload" href="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js" crossorigin />
  <link rel="stylesheet" href="assets/css/style.css?v=<?= filemtime(__DIR__ . '/../assets/css/style.css') ?>" />
</head>
<body>
  <div class="page-glow glow-1"></div>
  <div class="page-glow glow-2"></div>

  <!-- ============ NAV ============ -->
  <header class="nav" id="nav">
    <div class="container nav-inner">
      <a href="#home" class="brand">
        <img src="assets/img/logo.png" alt="ThreeStack" class="brand-logo logo-dark" height="48" />
        <img src="assets/img/logo-light.png" alt="ThreeStack" class="brand-logo logo-light" height="48" />
      </a>
      <nav class="nav-links" id="navLinks">
        <a href="#about">What We Do</a>
        <a href="#systems">Systems</a>
        <a href="#process">Process</a>
        <a href="#team">Team</a>
        <a href="#contact" class="nav-cta">Acquire a System</a>
      </nav>
      <div class="nav-actions">
        <button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle dark and light mode" aria-pressed="false">
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.2A8.5 8.5 0 1 1 9.8 3.4a7 7 0 1 0 10.8 10.8z"/></svg>
        </button>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
