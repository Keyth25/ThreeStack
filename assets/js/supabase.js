'use strict';
// Shared Supabase client for the ThreeStack site. The client is created
// lazily on first use so no request is made until a feature needs it.
// Requires @supabase/supabase-js and supabase-config.js (loaded in footer.php).
const TSSupabase = (() => {
  let client = null;
  function db() {
    if (!client) {
      if (!window.supabase) throw Error('Supabase could not load. Check your internet connection.');
      if (!/^sb_/.test(THREESTACK_SUPABASE_PUBLISHABLE_KEY)) {
        throw Error('Supabase publishable key is not set. Paste it into assets/js/supabase-config.js.');
      }
      client = window.supabase.createClient(THREESTACK_SUPABASE_URL, THREESTACK_SUPABASE_PUBLISHABLE_KEY);
    }
    return client;
  }
  return { db };
})();
