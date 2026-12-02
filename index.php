<?php
$projects = require __DIR__ . '/data/projects.php';
$icons    = require __DIR__ . '/inc/icons.php';

$catLabels = [
    'web' => 'Web Experience',
];

$glow = [
    'cyan'   => 'rgba(34,211,238,0.12)',
    'violet' => 'rgba(139,92,246,0.14)',
    'pink'   => 'rgba(244,114,182,0.12)',
];

function h($s) { return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8'); }

require __DIR__ . '/partials/header.php';
?>

<main>
  <!-- ============ HERO ============ -->
  <section class="hero" id="home">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="badge"><i class="dot"></i> Freelance-built systems · Ready to acquire</span>
        <h1>Systems we built.<br /><span class="grad">Systems you own.</span></h1>
        <p>
          ThreeStack is a freelance development team. We design and build complete
          business systems — tested, demo-ready, and sold with everything you need
          to run them. Browse the catalog, pick a system, and it's yours.
        </p>
        <div class="hero-actions">
          <a href="#systems" class="btn btn-primary">Browse Systems</a>
          <a href="#process" class="btn btn-ghost">How acquiring works</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><strong data-count="<?= count($projects) ?>" data-suffix="+"><?= count($projects) ?>+</strong><span>Ready-made systems</span></div>
          <div class="stat"><strong data-count="100" data-suffix="%">100%</strong><span>Source code included</span></div>
          <div class="stat"><strong data-count="3">3</strong><span>Developers, one stack</span></div>
        </div>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="hero-scene" id="heroScene"></div>
      </div>
    </div>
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
        <h2>We build it once.<br /><span class="grad">You acquire it forever.</span></h2>
        <p>
          We are a small freelance team that turns real business needs into complete,
          working systems. Instead of commissioning a build from scratch, you choose a
          system we've already made — see it running, acquire it, and deploy it.
        </p>
      </div>
      <div class="pillars">
        <article class="pillar reveal">
          <div class="pillar-icon icon-cyan">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7l8-4 8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4"/><path d="M4 17l8 4 8-4"/></svg>
          </div>
          <h3>Ready-made, not vaporware</h3>
          <p>Every system in our catalog already exists and runs. You see the real thing before you pay for it.</p>
        </article>
        <article class="pillar reveal">
          <div class="pillar-icon icon-violet">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/><path d="M7 9l3 3-3 3M12 15h5"/></svg>
          </div>
          <h3>Full handover</h3>
          <p>You acquire the complete package — source code, database, documentation, and setup support.</p>
        </article>
        <article class="pillar reveal">
          <div class="pillar-icon icon-pink">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z"/><path d="M9 12l2 2 4-4"/></svg>
          </div>
          <h3>Yours to keep</h3>
          <p>No subscriptions to us. Once you acquire a system, it belongs to your business — brand it, host it, extend it.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- ============ SYSTEMS ============ -->
  <section class="section systems" id="systems">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">The catalog</span>
        <h2>Systems we've <span class="grad">made</span></h2>
        <p>Every card below is a finished product. Click any system to see its features, tech stack, and how to acquire it.</p>
      </div>
      <div class="filters reveal" id="filters">
        <button class="filter-btn active" data-filter="all">All systems</button>
        <?php foreach ($catLabels as $key => $label): ?>
        <button class="filter-btn" data-filter="<?= h($key) ?>"><?= h($label) ?></button>
        <?php endforeach; ?>
      </div>
      <div class="systems-grid" id="systemsGrid">
        <?php foreach ($projects as $p): ?>
        <article class="sys-card reveal" data-id="<?= h($p['id']) ?>" data-cat="<?= h($p['category']) ?>" style="--glow:<?= $glow[$p['accent']] ?? $glow['cyan'] ?>">
          <?php if (!empty($p['thumb'])): ?>
          <div class="sys-thumb"><img src="<?= h($p['thumb']) ?>" alt="<?= h($p['name']) ?> preview" loading="lazy" /></div>
          <?php endif; ?>
          <div class="sys-top">
            <div class="sys-icon <?= h($p['accent']) ?>"><?= $icons[$p['icon']] ?? $icons['box'] ?></div>
            <span class="sys-cat"><?= h($catLabels[$p['category']] ?? $p['category']) ?></span>
          </div>
          <h3><?= h($p['name']) ?></h3>
          <p class="sys-tagline"><?= h($p['tagline']) ?></p>
          <p class="sys-desc"><?= h($p['description']) ?></p>
          <div class="sys-stack"><?php foreach ($p['stack'] as $t): ?><span><?= h($t) ?></span><?php endforeach; ?></div>
          <div class="sys-foot">
            <span class="sys-view">View system</span>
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
        <h2>From our catalog <span class="grad">to your business</span></h2>
      </div>
      <ol class="steps">
        <li class="step reveal">
          <span class="step-num">01</span>
          <h3>Browse &amp; shortlist</h3>
          <p>Explore the systems we've built and pick the ones that fit how your business actually works.</p>
        </li>
        <li class="step reveal">
          <span class="step-num">02</span>
          <h3>Live demo</h3>
          <p>We walk you through the real system — screens, reports, workflows — before you commit to anything.</p>
        </li>
        <li class="step reveal">
          <span class="step-num">03</span>
          <h3>Acquire</h3>
          <p>One-time acquisition. You get the full source code, database, and documentation — no lock-in.</p>
        </li>
        <li class="step reveal">
          <span class="step-num">04</span>
          <h3>Deploy &amp; support</h3>
          <p>We install it on your server, rebrand it to your business, and stay available for tweaks.</p>
        </li>
      </ol>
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

  <!-- ============ CTA ============ -->
  <section class="cta-band" id="contact">
    <div class="container cta-inner reveal">
      <h2>Seen a system you want?<br /><span class="grad">Let's make it yours.</span></h2>
      <p>Tell us which system caught your eye and we'll set up a live demo within days — not weeks.</p>
      <div class="cta-actions">
        <a class="btn btn-primary btn-lg" href="https://mail.google.com/mail/?view=cm&fs=1&to=threestack344@gmail.com&su=System%20inquiry%20—%20ThreeStack" target="_blank" rel="noopener" data-email="threestack344@gmail.com">Email us at threestack344@gmail.com</a>
        <a class="btn btn-ghost btn-lg" href="#systems">Back to the catalog</a>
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
?>
<script type="application/ld+json"><?= json_encode($systemList, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?></script>

<?php require __DIR__ . '/partials/footer.php'; ?>
