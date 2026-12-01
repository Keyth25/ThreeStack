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
];
