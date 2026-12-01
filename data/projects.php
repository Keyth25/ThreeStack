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
        'price' => 'From ₱20,000',
        'icon' => 'book',
        'accent' => 'pink',
        'thumb' => 'previews/littlelibrary/cover.jpg',
        'preview' => 'previews/littlelibrary/',
    ],
];
