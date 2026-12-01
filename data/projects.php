<?php
/* ============================================================
   ThreeStack — system catalog
   Edit this file to add, remove, or update the systems shown
   on the site. Each entry renders as a card + detail modal.

   category: "commerce" | "management" | "business"
   accent:   "cyan" | "violet" | "pink"
   icon:     key from inc/icons.php
   ============================================================ */

return [
    [
        'id' => 'littlelibrary',
        'name' => 'Little Library',
        'category' => 'web',
        'tagline' => 'Interactive storybook microsite',
        'description' => 'A scroll-driven web experience that turns a children\'s book into a short film — visitors scroll to play the story, then browse the shelf underneath.',
        'features' => [
            'Scroll-controlled video storytelling',
            'Bookshelf grid with quick-view modal',
            'Reduced-motion & mobile friendly',
            'Single page — deploys anywhere',
            'Easy to rebrand for any book or product',
        ],
        'stack' => ['React', 'Vite', 'GSAP', 'CSS3'],
        'icon' => 'book',
        'accent' => 'pink',
        'thumb' => 'previews/littlelibrary/cover.jpg',
        'preview' => 'previews/littlelibrary/',
    ],
    [
        'id' => 'restaurantbooking',
        'name' => 'Restaurant Booking',
        'category' => 'web',
        'tagline' => 'Fine dining site with live reservations',
        'description' => 'An elegant black-and-gold restaurant microsite — guests browse the menu and story, then book a table through a PHP-backed reservation form with validation and a confirmation page.',
        'features' => [
            'Reservation form posting to a PHP handler',
            'Server-side validation with styled confirmation page',
            'Menu gallery, story, and parallax hero sections',
            'Elegant Playfair/Jost typography with gold accents',
            'Single page — deploys anywhere PHP runs',
        ],
        'stack' => ['React', 'Vite', 'PHP', 'CSS3'],
        'icon' => 'calendar',
        'accent' => 'violet',
        'thumb' => 'previews/restaurantbooking/cover.png',
        'preview' => 'previews/restaurantbooking/',
    ],
    [
        'id' => 'luminadental',
        'name' => 'Lumina Dental',
        'category' => 'web',
        'tagline' => 'Clinic website with appointment booking',
        'description' => 'A multi-page dental studio site with a guided appointment flow — patients pick a service, choose a dentist, then grab an open slot. The full system ships with a Cloudflare Workers + D1 backend, staff workspace, and admin panels. The preview runs on built-in demo data.',
        'features' => [
            'Guided booking flow: service → dentist → date → time slot',
            'Live availability grid with occupied-slot handling',
            'Multi-page site: services, team, FAQ, contact',
            'Full package includes staff workspace + admin panels',
            'Cloudflare Workers + D1 backend (demo data in preview)',
        ],
        'stack' => ['React', 'Vite', 'Cloudflare Workers', 'D1'],
        'icon' => 'medical',
        'accent' => 'cyan',
        'thumb' => 'previews/luminadental/cover.png',
        'preview' => 'previews/luminadental/',
    ],
];
