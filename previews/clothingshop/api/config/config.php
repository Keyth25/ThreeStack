<?php
/**
 * Central configuration.
 * Values can be overridden with environment variables so the same file
 * works for local XAMPP dev and production hosting.
 */
return [
    'db' => [
        'host'       => getenv('DB_HOST') ?: '127.0.0.1',
        'port'       => (int) (getenv('DB_PORT') ?: 3306),
        'name'       => getenv('DB_NAME') ?: 'clothing_shop',
        'user'       => getenv('DB_USER') ?: 'root',
        'pass'       => getenv('DB_PASS') ?: '',
        // When true, the API creates the database, tables and seed rows on
        // first request if they do not exist yet (handy for XAMPP defaults).
        'auto_setup' => filter_var(getenv('DB_AUTO_SETUP') ?: 'true', FILTER_VALIDATE_BOOL),
    ],

    'paths' => [
        'schema'  => dirname(__DIR__) . '/data/schema.sql',
        'seed'    => dirname(__DIR__) . '/data/seed.json',
        'storage' => dirname(__DIR__) . '/storage',
    ],

    // The Flutter app and API may be served from different origins during
    // development (e.g. flutter run on a random port), so CORS stays open.
    // Tighten this to your domain list for production.
    'cors' => [
        'allowed_origins' => '*',
        'allowed_methods' => 'GET, POST, OPTIONS',
        'allowed_headers' => 'Content-Type, Authorization',
    ],
];
