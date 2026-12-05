<?php
$siteName  = 'ThreeStack';
$siteUrl   = 'https://threestack.onrender.com';
$pageTitle = $pageTitle ?? 'ThreeStack — Custom Websites & Ready-Made Systems';
$pageDesc  = $pageDesc  ?? 'ThreeStack is a team of three developers. We build custom websites that help your customers take the next step, and complete business systems you can try in a live demo and buy with the full source code.';
$pagePath  = $pagePath  ?? '/';
$pageType  = $pageType  ?? 'website';
$pageImage = $pageImage ?? '/assets/img/og-cover.png';
$pageUrl   = $siteUrl . $pagePath;
$pageImage = str_starts_with($pageImage, 'http') ? $pageImage : $siteUrl . $pageImage;
$e = fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');

$jsonLdOrg = [
    '@context' => 'https://schema.org',
    '@graph' => [
        [
            '@type' => 'Organization',
            '@id'   => $siteUrl . '/#org',
            'name'  => $siteName,
            'alternateName' => 'Three Stack',
            'url'   => $siteUrl . '/',
            'logo'  => $siteUrl . '/assets/img/logo.png',
            'email' => 'threestack344@gmail.com',
            'telephone' => '+63-991-632-8325',
            'address' => ['@type' => 'PostalAddress', 'addressCountry' => 'PH'],
        ],
        [
            '@type' => 'WebSite',
            '@id'   => $siteUrl . '/#website',
            'url'   => $siteUrl . '/',
            'name'  => $siteName,
            'publisher' => ['@id' => $siteUrl . '/#org'],
        ],
    ],
];
?>
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark light" />
  <meta name="theme-color" content="#060a12" />
  <title><?= $e($pageTitle) ?></title>
  <meta name="description" content="<?= $e($pageDesc) ?>" />
  <link rel="canonical" href="<?= $e($pageUrl) ?>" />

  <meta property="og:type" content="<?= $e($pageType) ?>" />
  <meta property="og:site_name" content="<?= $e($siteName) ?>" />
  <meta property="og:title" content="<?= $e($pageTitle) ?>" />
  <meta property="og:description" content="<?= $e($pageDesc) ?>" />
  <meta property="og:url" content="<?= $e($pageUrl) ?>" />
  <meta property="og:image" content="<?= $e($pageImage) ?>" />
  <meta property="og:image:secure_url" content="<?= $e($pageImage) ?>" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="ThreeStack — Custom Websites & Ready-Made Systems" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="<?= $e($pageTitle) ?>" />
  <meta name="twitter:description" content="<?= $e($pageDesc) ?>" />
  <meta name="twitter:image" content="<?= $e($pageImage) ?>" />

  <script type="application/ld+json"><?= json_encode($jsonLdOrg, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) ?></script>
  <script>
    try {
      document.documentElement.dataset.theme = localStorage.getItem("ts-theme") ||
        (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    } catch (e) { document.documentElement.dataset.theme = "dark"; }
  </script>
  <link rel="icon" href="favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="assets/img/icons/icon-32.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="assets/img/icons/icon-192.png" />
  <link rel="apple-touch-icon" href="apple-touch-icon.png" />
  <link rel="manifest" href="site.webmanifest" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link rel="modulepreload" href="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js" crossorigin />
  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
      }
    }
  </script>
  <link rel="stylesheet" href="assets/css/style.css?v=<?= filemtime(__DIR__ . '/../assets/css/style.css') ?>" />
</head>
<body>
  <div class="page-grid" aria-hidden="true"></div>
  <div class="page-stars" aria-hidden="true"></div>
  <div class="page-waves" aria-hidden="true">
    <svg class="wave wave-tl" viewBox="0 0 640 480" fill="none">
      <defs>
        <linearGradient id="wtl-fill" x1="0" y1="0" x2="480" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#1d4ed8" stop-opacity="0.5" />
          <stop offset="0.55" stop-color="#1e3a8a" stop-opacity="0.3" />
          <stop offset="1" stop-color="#1e3a8a" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="wtl-edge" x1="560" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#60a5fa" stop-opacity="0" />
          <stop offset="0.5" stop-color="#60a5fa" stop-opacity="0.65" />
          <stop offset="1" stop-color="#38bdf8" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="M560 0A560 240 0 0 1 0 240L0 0Z" fill="url(#wtl-fill)" />
      <path d="M420 0A420 170 0 0 1 0 170L0 0Z" fill="#2563eb" opacity="0.16" />
      <path d="M560 0A560 240 0 0 1 0 240" stroke="url(#wtl-edge)" stroke-width="2.5" />
    </svg>
    <svg class="wave wave-br" viewBox="0 0 900 640" fill="none">
      <defs>
        <radialGradient id="wbr-fill1" cx="1" cy="1" r="1.15">
          <stop offset="0" stop-color="#1e40af" stop-opacity="0.5" />
          <stop offset="0.55" stop-color="#1e3a8a" stop-opacity="0.2" />
          <stop offset="1" stop-color="#1e3a8a" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="wbr-fill2" cx="1" cy="1" r="1.1">
          <stop offset="0" stop-color="#7c3aed" stop-opacity="0.45" />
          <stop offset="1" stop-color="#7c3aed" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="wbr-fill3" cx="1" cy="1" r="1.05">
          <stop offset="0" stop-color="#d946ef" stop-opacity="0.55" />
          <stop offset="1" stop-color="#d946ef" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="wbr-edge1" x1="150" y1="640" x2="900" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#60a5fa" stop-opacity="0" />
          <stop offset="0.55" stop-color="#60a5fa" stop-opacity="0.45" />
          <stop offset="1" stop-color="#818cf8" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="wbr-edge2" x1="320" y1="640" x2="900" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#a78bfa" stop-opacity="0" />
          <stop offset="0.55" stop-color="#a78bfa" stop-opacity="0.6" />
          <stop offset="1" stop-color="#c4b5fd" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="wbr-edge3" x1="530" y1="640" x2="900" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#f0abfc" stop-opacity="0" />
          <stop offset="0.55" stop-color="#f0abfc" stop-opacity="0.8" />
          <stop offset="1" stop-color="#f472b6" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="M150 640A750 470 0 0 1 900 170V640Z" fill="url(#wbr-fill1)" />
      <path d="M150 640A750 470 0 0 1 900 170" stroke="url(#wbr-edge1)" stroke-width="2" />
      <path d="M320 640A580 340 0 0 1 900 300V640Z" fill="url(#wbr-fill2)" />
      <path d="M320 640A580 340 0 0 1 900 300" stroke="url(#wbr-edge2)" stroke-width="2" />
      <path d="M530 640A370 230 0 0 1 900 410V640Z" fill="url(#wbr-fill3)" />
      <path d="M530 640A370 230 0 0 1 900 410" stroke="url(#wbr-edge3)" stroke-width="2" />
    </svg>
    <svg class="wave wave-bl" viewBox="0 0 520 380" fill="none">
      <defs>
        <radialGradient id="wbl-fill" cx="0" cy="1" r="1.15">
          <stop offset="0" stop-color="#a21caf" stop-opacity="0.42" />
          <stop offset="0.55" stop-color="#7c3aed" stop-opacity="0.2" />
          <stop offset="1" stop-color="#7c3aed" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="wbl-edge" x1="0" y1="320" x2="520" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#e879f9" stop-opacity="0" />
          <stop offset="0.55" stop-color="#e879f9" stop-opacity="0.6" />
          <stop offset="1" stop-color="#a78bfa" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 90A520 290 0 0 1 520 380H0Z" fill="url(#wbl-fill)" />
      <path d="M0 90A520 290 0 0 1 520 380" stroke="url(#wbl-edge)" stroke-width="2" />
    </svg>
  </div>
  <div class="cursor-glow" id="cursorGlow" aria-hidden="true"></div>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="scroll-progress" aria-hidden="true"><i id="scrollBar"></i></div>

  <!-- ============ NAV ============ -->
  <header class="nav" id="nav">
    <div class="container nav-inner">
      <a href="#home" class="brand">
        <img src="assets/img/logo.png" alt="ThreeStack" class="brand-logo logo-dark" height="48" />
        <img src="assets/img/logo-light.png" alt="ThreeStack" class="brand-logo logo-light" height="48" />
      </a>
      <nav class="nav-links" id="navLinks">
        <div class="nav-pill">
          <a href="#about" class="active">What We Do</a>
          <a href="#systems">Solutions</a>
          <a href="#process">Process</a>
          <a href="#team">Team</a>
          <a href="#faq">FAQ</a>
        </div>
        <a href="#contact" class="nav-cta"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>Request a Quote</a>
      </nav>
      <div class="nav-actions">
        <button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle dark and light mode" aria-pressed="false">
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 14.2A8.5 8.5 0 1 1 9.8 3.4a7 7 0 1 0 10.8 10.8z"/></svg>
        </button>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="navLinks">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
