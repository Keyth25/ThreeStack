  <!-- ============ FOOTER ============ -->
  <footer class="footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <a href="#home" class="brand">
          <img src="assets/img/logo.png" alt="ThreeStack" class="brand-logo logo-dark" height="48" />
          <img src="assets/img/logo-light.png" alt="ThreeStack" class="brand-logo logo-light" height="48" />
        </a>
        <p>Custom websites for your business, and ready-made systems you can own — full source code included, no subscriptions.</p>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <a href="#about">What We Do</a>
        <a href="#systems">Systems</a>
        <a href="#process">Process</a>
        <a href="#team">Team</a>
        <a href="#faq">FAQ</a>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <a href="mailto:threestack344@gmail.com">threestack344@gmail.com</a>
        <a href="tel:+639916328325">+63 991 632 8325</a>
        <div class="footer-socials">
          <a href="https://www.facebook.com/profile.php?id=61597028880521" target="_blank" rel="noopener" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
          </a>
          <a href="https://www.instagram.com/threestackdev/" target="_blank" rel="noopener" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
          </a>
          <a href="https://www.tiktok.com/@threestackdev" target="_blank" rel="noopener" aria-label="TikTok">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg>
          </a>
        </div>
      </div>
    </div>
    <div class="container footer-bar">
      <span>© <?= date('Y') ?> ThreeStack. All systems are our own work.</span>
      <span>Built by three stacks of the stack.</span>
    </div>
  </footer>

  <!-- ============ BACK TO TOP ============ -->
  <button class="to-top" id="toTop" type="button" aria-label="Back to top">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>
  </button>

  <!-- ============ TOAST ============ -->
  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <!-- ============ PROJECT MODAL ============ -->
  <div class="modal" id="projectModal" aria-hidden="true">
    <div class="modal-backdrop" data-close></div>
    <div class="modal-card" role="dialog" aria-modal="true" data-lenis-prevent>
      <button class="modal-close" data-close aria-label="Close">×</button>
      <div class="modal-body" id="modalBody"></div>
    </div>
  </div>

  <!-- ============ LIVE PREVIEW ============ -->
  <div class="preview-modal" id="previewModal" aria-hidden="true">
    <div class="preview-backdrop" data-preview-close></div>
    <div class="preview-shell" role="dialog" aria-modal="true" aria-label="System preview" data-lenis-prevent>
      <div class="preview-bar">
        <div class="pv-dots" aria-hidden="true"><i></i><i></i><i></i></div>
        <span class="pv-url" id="previewTitle">Live preview</span>
        <div class="pv-actions">
          <button class="pv-open" id="previewInfoBtn" type="button" aria-pressed="false">
            System info
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
          </button>
          <button class="pv-close" data-preview-close aria-label="Close preview">×</button>
        </div>
      </div>
      <div class="preview-frame">
        <div class="preview-loading" id="previewLoading"><span></span></div>
        <iframe id="previewFrame" title="System preview" loading="lazy"></iframe>
        <aside class="pv-info-panel" id="previewInfoPanel" aria-hidden="true">
          <div class="pv-info-head">
            <h3>System info</h3>
            <button class="pv-close" id="previewInfoClose" aria-label="Close info">×</button>
          </div>
          <div class="pv-info-body" id="previewInfoBody"></div>
        </aside>
      </div>
    </div>
  </div>

  <script>
    const PROJECTS = <?= json_encode($projects, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES) ?>;
    const ICONS = <?= json_encode($icons, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES) ?>;
  </script>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <script src="assets/js/supabase-config.js?v=<?= filemtime(__DIR__ . '/../assets/js/supabase-config.js') ?>"></script>
  <script src="assets/js/supabase.js?v=<?= filemtime(__DIR__ . '/../assets/js/supabase.js') ?>"></script>
  <script src="https://cdn.jsdelivr.net/npm/lenis@1.3.29/dist/lenis.min.js"></script>
  <script src="assets/js/main.js?v=<?= filemtime(__DIR__ . '/../assets/js/main.js') ?>"></script>
  <script type="module" src="assets/js/hero-scene.js?v=<?= filemtime(__DIR__ . '/../assets/js/hero-scene.js') ?>"></script>
</body>
</html>
