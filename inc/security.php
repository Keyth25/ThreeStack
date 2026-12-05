<?php
// Baseline HTTP security headers for PHP-rendered pages.
// Static files (previews, images) get the same baseline from Apache —
// see .htaccess (XAMPP/local) and .docker/threestack-security.conf (Render).

// CSP for the site shell. Everything the page loads is listed explicitly:
//   'unsafe-inline' scripts  — theme bootstrap, import map, JSON-LD, PROJECTS/ICONS
//   cdn.jsdelivr.net         — supabase-js, lenis, three.js (import map)
//   fonts.googleapis/gstatic — Google Fonts stylesheet + woff2 files
//   *.supabase.co            — PostgREST + Realtime used by client features
//   frame-src 'self'         — the live-preview iframe only loads our previews
const TS_CSP = "default-src 'self'; "
    . "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; "
    . "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
    . "font-src 'self' https://fonts.gstatic.com; "
    . "img-src 'self' data:; "
    . "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://cdn.jsdelivr.net; "
    . "frame-src 'self'; "
    . "frame-ancestors 'self'; "
    . "form-action 'self'; "
    . "object-src 'none'; "
    . "base-uri 'self'";

function ts_security_headers(bool $csp = true): void
{
    header('X-Content-Type-Options: nosniff');
    // SAMEORIGIN keeps the preview iframe working while blocking clickjacking.
    header('X-Frame-Options: SAMEORIGIN');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
    header_remove('X-Powered-By');
    if ($csp) {
        header('Content-Security-Policy: ' . TS_CSP);
    }
}
