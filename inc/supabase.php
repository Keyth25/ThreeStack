<?php
// Server-side Supabase client for the ThreeStack site (PostgREST + RPC).
//
// SUPABASE_URL is public. The API key is read from the environment so no
// secret is committed. Set one of these env vars on the host:
//   SUPABASE_SECRET_KEY       sb_secret_...       - server-only, bypasses RLS
//   SUPABASE_PUBLISHABLE_KEY  sb_publishable_...  - respects RLS
// Render: service -> Environment -> Environment Variables.
// XAMPP/Apache: SetEnv SUPABASE_SECRET_KEY sb_secret_...  (in httpd.conf or .htaccess)

const SUPABASE_URL = 'https://zokujszzltfxuydyntgu.supabase.co';

function supabase_key(): string
{
    $key = getenv('SUPABASE_SECRET_KEY') ?: getenv('SUPABASE_PUBLISHABLE_KEY');
    if (!$key) {
        throw new RuntimeException(
            'Supabase key not configured. Set SUPABASE_SECRET_KEY or SUPABASE_PUBLISHABLE_KEY.'
        );
    }
    return $key;
}

// Minimal REST caller. $path examples:
//   'products?select=*'          table query
//   'products'                   insert/update/delete target
//   'rpc/my_function'            stored-procedure call
function supabase_request(string $method, string $path, ?array $body = null, array $headers = []): mixed
{
    $key = supabase_key();
    $ch = curl_init(SUPABASE_URL . '/rest/v1/' . ltrim($path, '/'));
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST  => $method,
        CURLOPT_HTTPHEADER     => array_merge([
            'apikey: ' . $key,
            'Authorization: Bearer ' . $key,
            'Content-Type: application/json',
        ], $headers),
    ]);
    if ($body !== null) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
    }
    $raw = curl_exec($ch);
    if ($raw === false) {
        $err = curl_error($ch);
        curl_close($ch);
        throw new RuntimeException('Supabase request failed: ' . $err);
    }
    $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    $data = json_decode($raw, true);
    if ($status >= 400) {
        $msg = is_array($data) && isset($data['message']) ? $data['message'] : "HTTP $status";
        throw new RuntimeException("Supabase error ($status): $msg");
    }
    return $data;
}

function supabase_select(string $table, string $query = 'select=*'): array
{
    return (array) supabase_request('GET', "$table?$query");
}

function supabase_insert(string $table, array $rows): array
{
    return (array) supabase_request('POST', $table, $rows, ['Prefer: return=representation']);
}

function supabase_rpc(string $fn, array $params = []): mixed
{
    return supabase_request('POST', "rpc/$fn", $params);
}
