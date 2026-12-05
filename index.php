<?php
require __DIR__ . '/inc/security.php';
ts_security_headers();

$projects = require __DIR__ . '/data/projects.php';
$icons    = require __DIR__ . '/inc/icons.php';

$catLabels = [
    'web' => 'Web Experiences',
];

$catIcons = [
    'web' => 'monitor',
];

$glow = [
    'cyan'   => 'rgba(34,211,238,0.12)',
    'violet' => 'rgba(139,92,246,0.14)',
    'pink'   => 'rgba(244,114,182,0.12)',
];

$checkSvg = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#22c55e"/><path d="M8.2 12.4l2.4 2.4 5-5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

$faqs = [
    [
        'q' => 'What\'s the difference between a custom website and a ready-made system?',
        'a' => 'A custom website is designed and built around your business — your customers, your content, and the first action you want visitors to take. A ready-made system is a complete product we\'ve already built: you watch it in a live demo, then buy it once with the full source code.',
    ],
    [
        'q' => 'Can I try a ready-made system before I buy it?',
        'a' => 'Yes. Every system in the catalog has a live preview you can open right from its card, and you can book a guided demo where we walk through the exact workflow your team cares about — before you commit to anything.',
    ],
    [
        'q' => 'Do I really own the system after purchase?',
        'a' => 'Yes. Buying a catalog system is a one-time purchase that includes the source code, database, and documentation. You can host it on your own server, use your own branding, and extend it as your business grows — there\'s no ongoing subscription to ThreeStack.',
    ],
    [
        'q' => 'How much does a custom website cost?',
        'a' => 'It depends on the pages and features you need. After we talk through your goals, we send a project plan and quote listing exactly what\'s included, the content you\'ll need to provide, and the timeline — you approve it before any work begins.',
    ],
    [
        'q' => 'How long does a custom website take?',
        'a' => 'Every project plan includes a target launch date agreed with you up front. The timeline in your quote reflects your pages, features, and how quickly content like photos and text are ready.',
    ],
    [
        'q' => 'What do I need to provide for a custom website?',
        'a' => 'Your logo, photos, and the text for your pages — plus a sense of what you want visitors to do first, whether that\'s viewing a menu, booking a visit, or requesting a quote. We handle the design, build, domain connection, and launch checks.',
    ],
    [
        'q' => 'Where can a ready-made system be hosted?',
        'a' => 'On your own server or a host you choose. We go over the server requirements before you buy, then install the system, apply your branding, and help you test a typical task on it before your team starts using it daily.',
    ],
    [
        'q' => 'Can a ready-made system be changed to fit my business?',
        'a' => 'Yes. If you need changes beyond what\'s included, we agree on their scope and cost before you buy. And because you own the source code, your own developers can extend it later too.',
    ],
    [
        'q' => 'What happens after launch — do you offer support?',
        'a' => 'Catalog systems include setup support, and we walk your team through the system at handover. For websites, we show you how to manage your site, and you can always message us for fixes, updates, or new features.',
    ],
];

function h($s) { return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8'); }

require __DIR__ . '/partials/header.php';
?>

<main id="main">
  <!-- ============ HERO ============ -->
  <section class="hero" id="home">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="badge"><i class="dot"></i> Custom websites • Ready-made systems</span>
        <h1><span class="h-nowrap">Custom websites.</span><br /><span class="grad">Systems you own.</span></h1>
        <p>
          ThreeStack is a team of three developers. We design and build custom
          websites that help your business thrive — fast, secure, and scalable.
          Whether it's exploring your menu, booking a visit, or asking for a
          quote, we also build complete business systems you can try in a live
          demo and buy with the full source code.
        </p>
        <div class="hero-actions">
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=Website%20quote%20request%20—%20ThreeStack" target="_blank" rel="noopener" class="btn btn-primary" data-email="threestack344@gmail.com"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>Request a website quote <svg class="ic-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
          <a href="#systems" class="btn btn-ghost"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg>Browse ready-made systems</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><span class="stat-icon si-blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg></span><div><strong data-count="<?= count($projects) ?>" data-suffix="+"><?= count($projects) ?>+</strong><span>Ready-made systems</span></div></div>
          <div class="stat"><span class="stat-icon si-violet"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span><div><strong data-count="100" data-suffix="%">100%</strong><span>Secure code with assured quality</span></div></div>
          <div class="stat"><span class="stat-icon si-cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg></span><div><strong data-count="3">3</strong><span>Developers</span></div></div>
        </div>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="hero-scene" id="heroScene"></div>
        <span class="scene-chip chip-1"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>Live preview</span>
        <span class="scene-chip chip-2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>Full source code</span>
        <span class="scene-chip chip-3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>One-time purchase</span>
      </div>
    </div>
    <a class="scroll-cue" href="#about" aria-label="Scroll to explore"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></a>
  </section>

  <!-- ============ TECH STRIP ============ -->
  <section class="tech-strip">
    <div class="marquee">
      <div class="marquee-track">
        <span>PHP</span><span>MySQL</span><span>JavaScript</span><span>Bootstrap</span>
        <span>Laravel</span><span>HTML5</span><span>CSS3</span><span>REST APIs</span>
        <span>PHP</span><span>MySQL</span><span>JavaScript</span><span>Bootstrap</span>
        <span>Laravel</span><span>HTML5</span><span>CSS3</span><span>REST APIs</span>
      </div>
    </div>
  </section>

  <!-- ============ ABOUT ============ -->
  <section class="section about" id="about">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">What we do</span>
        <h2>Websites for your customers.<br /><span class="grad">Systems for your team.</span></h2>
        <p>
          We do two things: design custom websites around what your customers
          come to your business to do, and build finished business systems you
          can see in action before you buy.
        </p>
      </div>
      <div class="pillars">
        <article class="pillar reveal">
          <div class="pillar-icon icon-cyan">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
          </div>
          <h3>We build your website around your customers</h3>
          <p>What do people usually message you to ask? That's a good place to start. If you run a café, we can put your menu, prices, and location in one easy-to-share link. If you run a clinic, we can help patients find the right service and request an appointment. We design the pages and features around what people come to your business to do.</p>
        </article>
        <article class="pillar reveal">
          <div class="pillar-icon icon-violet">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/><path d="M7 9l3 3-3 3M12 15h5"/></svg>
          </div>
          <h3>We build systems you can see in action</h3>
          <p>Every system in our catalog is a finished, working product. Choose one that looks relevant and we'll walk you through its screens, reports, and workflows. You can see how it would fit into your team's day before you buy.</p>
        </article>
        <article class="pillar reveal">
          <div class="pillar-icon icon-pink">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05"/><path d="M12 22.08V12"/></svg>
          </div>
          <h3>You get a full handover</h3>
          <p>When you buy a catalog system, you receive its source code, database, documentation, and setup support in a one-time purchase. You can host it on your own server, use your own branding, and extend it as your business grows. There's no ongoing subscription to ThreeStack.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- ============ SYSTEMS ============ -->
  <section class="section systems" id="systems">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">The catalog</span>
        <h2>Explore our <span class="grad">ready-made systems</span></h2>
        <p>Open a system to see what it does, which features are included, and how it was built. Want a closer look? Ask for a live demo of the workflow that matters most to your team.</p>
      </div>
      <div class="filters reveal" id="filters">
        <button class="filter-btn active" data-filter="all"><?= $icons['grid'] ?> All Systems</button>
        <?php foreach ($catLabels as $key => $label): ?>
        <button class="filter-btn" data-filter="<?= h($key) ?>"><?= $icons[$catIcons[$key] ?? 'box'] ?> <?= h($label) ?></button>
        <?php endforeach; ?>
        <span class="filters-note"><?= $icons['sparkle'] ?> Powering Your Digital Future</span>
      </div>
      <div class="systems-grid" id="systemsGrid">
        <?php foreach ($projects as $p):
          $tone    = $p['tone'] ?? 'cyan';
          $ctaTone = $p['cta_tone'] ?? $tone;
          $mailTo  = 'https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=';
          $mAcquire = $mailTo . rawurlencode("Inquiry: {$p['name']} — ThreeStack");
          $mSub     = $mailTo . rawurlencode("Subscribe: {$p['name']} — ThreeStack");
          $mAsk     = $mailTo . rawurlencode("Question: {$p['name']} — ThreeStack");
          $mDemo    = $mailTo . rawurlencode("Demo request: {$p['name']} — ThreeStack");
        ?>
        <article class="sys-card tone-<?= h($tone) ?> cta-<?= h($ctaTone) ?> reveal" data-id="<?= h($p['id']) ?>" data-cat="<?= h($p['category']) ?>" style="--glow:<?= $glow[$p['accent']] ?? $glow['cyan'] ?>">
          <?php if (!empty($p['thumb'])): ?>
          <div class="sys-thumb">
            <img src="<?= h($p['thumb']) ?>" alt="<?= h($p['name']) ?> preview" loading="lazy" />
            <?php if (!empty($p['badge'])): ?>
            <span class="sys-badge b-<?= h($p['badge_tone'] ?? 'violet') ?><?= ($p['badge_side'] ?? '') === 'right' ? ' right' : '' ?>"><?= $icons[$p['badge_icon'] ?? 'star'] ?? $icons['star'] ?> <?= h($p['badge']) ?></span>
            <?php endif; ?>
          </div>
          <?php endif; ?>
          <div class="sys-body">
            <div class="sys-icon"><?= $icons[$p['icon']] ?? $icons['box'] ?></div>
            <h3><?= h($p['name']) ?></h3>
            <p class="sys-sub"><?= h($p['subtitle'] ?? $p['tagline']) ?></p>
            <p class="sys-desc"><?= h($p['description']) ?></p>
            <?php if (!empty($p['pills'])): ?>
            <div class="sys-pills">
              <?php foreach ($p['pills'] as $pill): ?>
              <span class="sys-pill"><?= $icons[$pill[0]] ?? $icons['box'] ?><?= h($pill[1]) ?></span>
              <?php endforeach; ?>
            </div>
            <?php endif; ?>
            <ul class="sys-checks">
              <?php foreach (array_slice($p['features'], 0, 3) as $f): ?>
              <li><?= $checkSvg ?><?= h($f) ?></li>
              <?php endforeach; ?>
            </ul>
            <div class="sys-buy">
              <div class="sys-cta-wrap">
                <button class="sys-cta" type="button" data-card-menu aria-haspopup="true" aria-expanded="false"><?= h($p['cta'] ?? 'Options') ?> <svg class="cta-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
                <div class="sys-menu" role="menu">
                  <button type="button" role="menuitem" data-menu-preview><?= $icons['play'] ?> Try It Now</button>
                  <a role="menuitem" href="<?= h($mAcquire) ?>" target="_blank" rel="noopener" data-email="threestack344@gmail.com"><?= $icons['bag'] ?> Acquire This System</a>
                  <a role="menuitem" href="<?= h($mSub) ?>" target="_blank" rel="noopener" data-email="threestack344@gmail.com"><?= $icons['card'] ?> Subscribe Now</a>
                  <a role="menuitem" href="<?= h($mAsk) ?>" target="_blank" rel="noopener" data-email="threestack344@gmail.com"><?= $icons['chat'] ?> Ask About This System</a>
                  <a role="menuitem" href="<?= h($mDemo) ?>" target="_blank" rel="noopener" data-email="threestack344@gmail.com"><?= $icons['calendar'] ?> Book a Live Demo</a>
                  <span class="sys-menu-sep" aria-hidden="true"></span>
                  <button type="button" role="menuitem" data-menu-details><?= $icons['grid'] ?> System Details</button>
                </div>
              </div>
            </div>
          </div>
        </article>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- ============ PROCESS ============ -->
  <section class="section process" id="process">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">How it works</span>
        <h2>From first message <span class="grad">to launch and handover</span></h2>
        <p>Whether you need a custom website or want a ready-made system, here's what happens from your first message to launch and handover.</p>
      </div>

      <div class="process-track">
        <h3 class="track-title reveal"><span class="track-tag tag-cyan">Custom website</span> For a custom website</h3>
        <ol class="steps">
          <li class="step reveal">
            <span class="step-num">01</span>
            <h3>Tell us about your business</h3>
            <p>Who will visit your site, and what should they be able to do? We'll talk through your goals, budget, and target launch date.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">02</span>
            <h3>Review your project plan and quote</h3>
            <p>We outline the pages, features, content you'll need to provide, and timeline. You'll know what's included and what it costs before you approve the project.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">03</span>
            <h3>Approve the design</h3>
            <p>Share your logo, photos, and text. We map out the pages and show you how the site will look and how customers will move through it. Your feedback shapes the design before development begins.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">04</span>
            <h3>Explore your working website</h3>
            <p>We build the approved design and connect the features in your plan. You get a preview to explore from your customer's point of view.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">05</span>
            <h3>Test and sign off</h3>
            <p>We check the mobile and desktop layouts, links, forms, and customer actions we agreed on. You review the content and request any revisions covered by the project before approving launch.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">06</span>
            <h3>Launch and take the reins</h3>
            <p>We connect your domain, publish the site, and check that its main features work live. We hand over the agreed access and show you how to manage your site and request support.</p>
          </li>
        </ol>
      </div>

      <div class="process-track">
        <h3 class="track-title reveal"><span class="track-tag tag-violet">Ready-made system</span> For a ready-made system</h3>
        <ol class="steps">
          <li class="step reveal">
            <span class="step-num">01</span>
            <h3>Find a system that fits</h3>
            <p>Browse the catalog and shortlist a product that handles a task your team does regularly.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">02</span>
            <h3>See your workflow in a live demo</h3>
            <p>Tell us which task matters most to you. We'll walk through it from start to finish so you can judge how well the system fits the way your team works.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">03</span>
            <h3>Confirm the purchase details</h3>
            <p>We go over the one-time price, included features, server requirements, and setup support. If you need changes, we agree on their scope and cost before you buy.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">04</span>
            <h3>Receive the complete package</h3>
            <p>After purchase, you receive the system's source code, database, and documentation. You can host it on your server and extend it as your needs change.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">05</span>
            <h3>Set up and test with your team</h3>
            <p>We install the system, apply your branding, and help you test a typical task on your own server before you start using it for daily work.</p>
          </li>
          <li class="step reveal">
            <span class="step-num">06</span>
            <h3>Go live with a walkthrough</h3>
            <p>We show your team how to use the system, hand over the agreed access, and explain how to get setup help or request future changes.</p>
          </li>
        </ol>
      </div>

      <div class="process-cta reveal">
        <a href="#systems" class="btn btn-primary">Browse ready-made systems</a>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=System%20demo%20request%20—%20ThreeStack" target="_blank" rel="noopener" class="btn btn-ghost" data-email="threestack344@gmail.com">Request a live demo</a>
      </div>
    </div>
  </section>

  <!-- ============ TEAM ============ -->
  <section class="section team" id="team">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">The team</span>
        <h2>Three devs. <span class="grad">One powerful stack.</span></h2>
        <p>ThreeStack is the three of us — each owning a layer of every system we ship.</p>
      </div>
      <div class="team-grid">
        <article class="member reveal">
          <div class="avatar av-cyan">BE</div>
          <h3>Back-End Stack</h3>
          <p class="member-role">PHP · MySQL · APIs</p>
          <p class="member-blurb">Builds the logic, data models, and security behind every system.</p>
        </article>
        <article class="member reveal">
          <div class="avatar av-violet">FE</div>
          <h3>Front-End Stack</h3>
          <p class="member-role">JavaScript · UI/UX</p>
          <p class="member-blurb">Designs the interfaces and workflows your staff will actually enjoy using.</p>
        </article>
        <article class="member reveal">
          <div class="avatar av-pink">OP</div>
          <h3>Ops Stack</h3>
          <p class="member-role">Deployment · Support</p>
          <p class="member-blurb">Handles installation, server setup, and keeping systems running after handover.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- ============ FAQ ============ -->
  <section class="section faq" id="faq">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">FAQ</span>
        <h2>Questions, <span class="grad">answered</span></h2>
        <p>The things people usually ask before requesting a website quote or buying a ready-made system. Anything else? Email us — we're happy to walk you through it.</p>
      </div>
      <div class="faq-list">
        <?php foreach ($faqs as $f): ?>
        <details class="faq-item reveal">
          <summary>
            <span><?= h($f['q']) ?></span>
            <svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </summary>
          <p><?= h($f['a']) ?></p>
        </details>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- ============ CTA ============ -->
  <section class="cta-band" id="contact">
    <div class="container cta-inner reveal">
      <h2>What would you like<br /><span class="grad">to build or try?</span></h2>
      <p>For a custom website, tell us what your business does and the first thing you'd like a customer to do when they visit. For a live demo, just send us the name of the system you'd like to see.</p>
      <div class="cta-actions">
        <a class="btn btn-primary btn-lg" href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=Website%20quote%20request%20—%20ThreeStack" target="_blank" rel="noopener" data-email="threestack344@gmail.com">Request a website quote</a>
        <a class="btn btn-ghost btn-lg" href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=System%20demo%20request%20—%20ThreeStack" target="_blank" rel="noopener" data-email="threestack344@gmail.com">Book a system demo</a>
      </div>
    </div>
  </section>
</main>

<?php
$systemList = ['@context' => 'https://schema.org', '@type' => 'ItemList', 'name' => 'ThreeStack system catalog', 'itemListElement' => []];
foreach ($projects as $i => $p) {
    $item = [
        '@type' => 'SoftwareApplication',
        'name' => $p['name'],
        'description' => $p['description'],
        'applicationCategory' => 'WebApplication',
    ];
    if (!empty($p['preview'])) $item['url']   = $siteUrl . '/' . ltrim($p['preview'], '/');
    if (!empty($p['thumb']))   $item['image'] = $siteUrl . '/' . ltrim($p['thumb'], '/');
    $systemList['itemListElement'][] = ['@type' => 'ListItem', 'position' => $i + 1, 'item' => $item];
}

$faqPage = [
    '@context' => 'https://schema.org',
    '@type' => 'FAQPage',
    'mainEntity' => array_map(fn($f) => [
        '@type' => 'Question',
        'name' => $f['q'],
        'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['a']],
    ], $faqs),
];
?>
<script type="application/ld+json"><?= json_encode($systemList, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) ?></script>
<script type="application/ld+json"><?= json_encode($faqPage, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) ?></script>

<?php require __DIR__ . '/partials/footer.php'; ?>
