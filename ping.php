<?php
// Keep-alive endpoint for uptime monitors / scheduled pings.
// Any request to this URL counts as inbound traffic on Render and
// prevents the free-tier instance from sleeping after 15 minutes idle.
header('Content-Type: text/plain');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');
echo 'ok ' . gmdate('c');
