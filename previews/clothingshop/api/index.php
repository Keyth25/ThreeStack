<?php

declare(strict_types=1);

/**
 * THREESTACK shop API — single front controller.
 *
 * Routes (all relative to /api):
 *   GET  /                service info
 *   GET  /health          liveness + storage mode
 *   GET  /products        list (?category=, ?tag=new|sale, ?q=, ?limit=)
 *   GET  /products/{id}   single product
 *   GET  /categories      list with product counts
 *   POST /newsletter      {email}
 *   POST /contact         {name, email, message}
 */

require_once __DIR__ . '/src/Database.php';
require_once __DIR__ . '/src/ShopRepository.php';

$config = require __DIR__ . '/config/config.php';

// ---------------------------------------------------------------- CORS ---
header('Access-Control-Allow-Origin: ' . $config['cors']['allowed_origins']);
header('Access-Control-Allow-Methods: ' . $config['cors']['allowed_methods']);
header('Access-Control-Allow-Headers: ' . $config['cors']['allowed_headers']);
header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(mixed $data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function body(): array
{
    $raw = file_get_contents('php://input');
    $data = json_decode((string) $raw, true);
    return is_array($data) ? $data : [];
}

// -------------------------------------------------------------- routing --
$uri = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$pos = strpos($uri, '/api');
$path = $pos === false ? '/' : substr($uri, $pos + 4);
$path = '/' . trim(rawurldecode($path === false ? '' : $path), '/');
// PATH_INFO-style URLs (…/api/index.php/products) work without mod_rewrite
$path = preg_replace('#^/index\.php(?=/|$)#i', '', $path) ?: '/';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

$repo = new ShopRepository(Database::pdo($config), $config);

if ($method === 'GET' && $path === '/') {
    respond([
        'name'    => 'THREESTACK Shop API',
        'version' => '1.0.0',
        'storage' => $repo->usingDatabase() ? 'mysql' : 'json-fallback',
        'endpoints' => [
            'GET /api/health',
            'GET /api/products',
            'GET /api/products/{id}',
            'GET /api/categories',
            'POST /api/newsletter',
            'POST /api/contact',
        ],
    ]);
}

if ($method === 'GET' && $path === '/health') {
    respond(['status' => 'ok', 'storage' => $repo->usingDatabase() ? 'mysql' : 'json-fallback']);
}

if ($method === 'GET' && $path === '/products') {
    respond(['data' => $repo->products([
        'category' => $_GET['category'] ?? null,
        'tag'      => $_GET['tag'] ?? null,
        'q'        => $_GET['q'] ?? null,
        'limit'    => $_GET['limit'] ?? null,
    ])]);
}

if ($method === 'GET' && preg_match('#^/products/(\d+)$#', $path, $m)) {
    $product = $repo->product((int) $m[1]);
    $product ? respond(['data' => $product])
             : respond(['error' => 'Product not found'], 404);
}

if ($method === 'GET' && $path === '/categories') {
    respond(['data' => $repo->categories()]);
}

if ($method === 'POST' && $path === '/newsletter') {
    $email = trim((string) (body()['email'] ?? ''));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        respond(['error' => 'A valid email address is required'], 422);
    }
    $repo->addSubscriber($email)
        ? respond(['data' => ['subscribed' => true]], 201)
        : respond(['error' => 'Could not save subscription'], 500);
}

if ($method === 'POST' && $path === '/contact') {
    $b = body();
    $name = trim((string) ($b['name'] ?? ''));
    $email = trim((string) ($b['email'] ?? ''));
    $message = trim((string) ($b['message'] ?? ''));
    if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
        respond(['error' => 'name, a valid email and message are required'], 422);
    }
    $repo->addMessage($name, $email, $message)
        ? respond(['data' => ['received' => true]], 201)
        : respond(['error' => 'Could not save message'], 500);
}

respond(['error' => 'Not found', 'path' => $path], 404);
