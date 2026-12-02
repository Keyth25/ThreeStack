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
  <meta name="theme-color" content="#0a0e17" />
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

  <script type="application/ld+json"><?= json_encode($jsonLdOrg, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?></script>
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
        <a href="#faq">FAQ</a>
        <a href="#contact" class="nav-cta">Request a Quote</a>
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
