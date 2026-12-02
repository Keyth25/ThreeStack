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
    [
        'id' => 'matchastudio',
        'name' => 'Matcha Studio',
        'category' => 'web',
        'tagline' => 'Matcha café storefront with ordering & accounts',
        'description' => 'A multi-page specialty matcha café site — guests browse the menu, fill a cart, and check out through a demo payment flow. Registered customers track their orders, an admin dashboard manages products, orders, and bookings, and a store locator and event booking form round out the storefront. Powered by a Supabase backend.',
        'features' => [
            'Multi-page storefront: menu, store locator, event booking',
            'Shopping cart with demo checkout and order receipts',
            'Customer accounts with login, signup & password reset',
            'Admin dashboard for products, orders & bookings',
            'Supabase backend — auth, database & RPC ordering',
        ],
        'stack' => ['HTML5', 'CSS3', 'JavaScript', 'Supabase'],
        'icon' => 'store',
        'accent' => 'cyan',
        'thumb' => 'previews/matchastudio/cover.jpg',
        'preview' => 'previews/matchastudio/',
    ],
    [
        'id' => 'brewandco',
        'name' => 'Brew & Co.',
        'category' => 'web',
        'tagline' => 'Coffee shop site with cart & demo checkout',
        'description' => 'A cozy neighborhood café storefront — guests browse a filterable menu of coffees and pastries, build an order in a slide-out cart, and check out through a demo form with an order summary. A single config object rebrands the whole site.',
        'features' => [
            'Filterable menu grid rendered from a product catalog',
            'Slide-out cart with quantity controls and running total',
            'Checkout modal with order summary and order-type field',
            'Site-wide branding driven by one config object',
            'Static single page — deploys anywhere',
        ],
        'stack' => ['HTML5', 'CSS3', 'JavaScript'],
        'icon' => 'store',
        'accent' => 'pink',
        'thumb' => 'previews/brewandco/cover.png',
        'preview' => 'previews/brewandco/',
    ],
    [
        'id' => 'watch',
        'name' => 'Timeless Precision',
        'category' => 'web',
        'tagline' => 'Luxury watch storefront with cart & filtering',
        'description' => 'An elegant timepiece boutique — visitors browse a filterable collection of watches, quick-view each piece in a modal, and build a shopping bag that persists between visits. Gold-accented serif styling with a testimonial carousel and demo checkout.',
        'features' => [
            'Filterable collection: Men\'s, Women\'s, Classic, Sport, Limited Edition',
            'Live search bar across the product catalog',
            'Product quick-view modal with details and pricing',
            'Slide-out shopping bag with quantity controls, saved to localStorage',
            'Demo checkout flow with order confirmation',
        ],
        'stack' => ['React', 'Vite', 'CSS3'],
        'icon' => 'store',
        'accent' => 'violet',
        'thumb' => 'previews/watch/cover.jpg',
        'preview' => 'previews/watch/',
    ],
];
