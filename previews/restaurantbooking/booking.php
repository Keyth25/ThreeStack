<?php
/**
 * ThreeStack — reservation handler
 * Validates the booking form POST and renders a confirmation.
 */

$name     = trim($_POST['name'] ?? '');
$email    = trim($_POST['email'] ?? '');
$phone    = trim($_POST['phone'] ?? '');
$guests   = trim($_POST['guests'] ?? '');
$date     = trim($_POST['date'] ?? '');
$time     = trim($_POST['time'] ?? '');
$requests = trim($_POST['requests'] ?? '');

$errors = [];
if ($name === '')                                        $errors[] = 'name';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))          $errors[] = 'email';
if ($phone === '')                                       $errors[] = 'phone';
if ($guests === '')                                      $errors[] = 'guests';
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date))         $errors[] = 'date';
if ($time === '')                                        $errors[] = 'time';

$ok = empty($errors);

// Human-friendly date for the confirmation
$prettyDate = $ok ? date('l, F j, Y', strtotime($date)) : '';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= $ok ? 'Reservation Received' : 'Reservation Error' ?> — ThreeStack</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="./assets/index-BvbZ1qKB.css">
</head>
<body>
    <div class="confirm-wrap">
        <div class="confirm-card">
            <div class="ornament"><span></span><?= $ok ? '✦' : '✧' ?><span></span></div>
            <?php if ($ok): ?>
                <h1>Reservation <em>Received</em></h1>
                <p>Thank you, <?= htmlspecialchars($name) ?>. Your table is being prepared.</p>
                <div class="res-summary">
                    <?= htmlspecialchars($guests) ?> &nbsp;·&nbsp; <?= htmlspecialchars($prettyDate) ?> &nbsp;·&nbsp; <?= htmlspecialchars($time) ?>
                </div>
                <p>A confirmation will be sent to <strong><?= htmlspecialchars($email) ?></strong>.</p>
                <p>We look forward to your evening at ThreeStack.</p>
            <?php else: ?>
                <h1 class="error-title">Something is missing</h1>
                <p>We couldn't complete your reservation — please check the highlighted fields and try again.</p>
                <p><strong>Fields needing attention:</strong> <?= htmlspecialchars(implode(', ', $errors)) ?></p>
            <?php endif; ?>
            <div style="margin-top:2.4rem">
                <a href="index.html#reservation" class="btn btn-gold"><?= $ok ? 'Return Home' : 'Back to Form' ?></a>
            </div>
        </div>
    </div>
</body>
</html>
