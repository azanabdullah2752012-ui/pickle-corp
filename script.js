(function () {
  'use strict';
  
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('mobile-menu');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('.favour-tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-tab');
      document.querySelectorAll('.favour-tab-btn').forEach(function (other) {
        var on = other === btn;
        other.classList.toggle('is-active', on);
        other.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('.panel').forEach(function (panel) {
        panel.classList.toggle('is-active', panel.id === id);
      });
    });
  });

  var copyBtn = document.getElementById('cta-copy-email');
  var copyLabel = document.getElementById('cta-copy-label');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'pickle.corp.studio@gmail.com';
      var done = function () {
        if (copyLabel) {
          copyLabel.textContent = 'Copied';
          copyLabel.classList.add('is-copied');
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  var favourTiers = {
    0: 'Tier 01 — A quiet page. One clear job.',
    1: 'Tier 01 — A quiet page. One clear job.',
    2: 'Tier 02 — Flagship. Motion and a real product surface.',
    3: 'Tier 03 — Systems. Multi-view, or motion that carries the story.',
    4: 'Tier 04 — Vault. Scroll cinema plus client-side crypto.'
  };
  var motionLabels = ['Clean CSS', '60fps Canvas', 'Full Scroll-Scrub'];
  var stackLabels = ['Single Page', 'Multi-View', 'Web Crypto (AES-256)'];
  var motion = 1;
  var stack = 1;

  function paintMatrix() {
    var badge = document.getElementById('scope-tier-badge');
    var motionOut = document.getElementById('scope-stack-out');
    var favourOut = document.getElementById('scope-favour-out');
    var total = motion + stack;
    var line = favourTiers[total] || favourTiers[4];
    var tier = line.split(' — ')[0];
    if (badge) badge.textContent = total === 2 ? 'Tier 02 · Flagship' : tier;
    if (motionOut) motionOut.textContent = motionLabels[motion] + ' · ' + stackLabels[stack];
    if (favourOut) {
      favourOut.textContent = line;
      favourOut.classList.remove('is-fresh');
      void favourOut.offsetWidth;
      favourOut.classList.add('is-fresh');
    }
    document.querySelectorAll('.scope-pill').forEach(function (pill) {
      var group = pill.getAttribute('data-scope-group');
      var val = Number(pill.getAttribute('data-scope-val'));
      var on = (group === 'motion' && val === motion) || (group === 'stack' && val === stack);
      pill.classList.toggle('is-active', on);
      pill.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  document.querySelectorAll('.scope-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      var group = pill.getAttribute('data-scope-group');
      var val = Number(pill.getAttribute('data-scope-val'));
      if (group === 'motion') motion = val;
      if (group === 'stack') stack = val;
      paintMatrix();
    });
  });
  if (document.getElementById('scope-matrix')) paintMatrix();

  document.querySelectorAll('.rule-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var rule = trigger.closest('.rule');
      var open = rule.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  var palette = document.getElementById('cmd-palette');
  var cmdInput = document.getElementById('cmd-input');
  var cmdBtn = document.getElementById('hud-cmd-btn');
  function setPalette(open) {
    if (!palette) return;
    palette.hidden = !open;
    if (open && cmdInput) cmdInput.focus();
  }
  if (cmdBtn) cmdBtn.addEventListener('click', function () { setPalette(true); });
  var backdrop = document.getElementById('cmd-backdrop');
  if (backdrop) backdrop.addEventListener('click', function () { setPalette(false); });
  document.addEventListener('keydown', function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      setPalette(palette.hidden);
    }
    if (event.key === 'Escape') setPalette(false);
  });
  var jumps = palette ? palette.querySelectorAll('button') : [];
  jumps.forEach(function (item) {
    item.addEventListener('click', function () {
      var target = item.getAttribute('data-go') || '';
      setPalette(false);
      var node = document.getElementById(target.replace(/^#/, ''));
      if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  if (cmdInput) {
    cmdInput.addEventListener('input', function () {
      var q = cmdInput.value.trim().toLowerCase();
      jumps.forEach(function (item) {
        item.hidden = !!(q && item.textContent.toLowerCase().indexOf(q) === -1);
      });
    });
  }

  var navEl = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    if (!navEl) return;
    var down = window.scrollY > 40;
    navEl.classList.toggle('scrolled', down);
    navEl.classList.toggle('on-hero', !down);
  }, { passive: true });

  var themeToggle = document.getElementById('theme-toggle');
  var themeMobile = document.getElementById('theme-toggle-mobile');
  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem('pickle-theme', theme); } catch (e) {}
    }
    var label = 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode';
    [themeToggle, themeMobile].forEach(function (btn) {
      if (!btn) return;
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1c1812' : '#efe7d4');
  }
  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark', true);
  }
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
  if (themeMobile) themeMobile.addEventListener('click', toggleTheme);
  applyTheme(document.documentElement.getAttribute('data-theme') || 'light', false);

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.rise').forEach(function (el, i) {
    if (reduce) { el.classList.add('on'); return; }
    el.style.animationDelay = ((i % 3) * 90) + 'ms';
  });
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('on');
        seen.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    document.querySelectorAll('.rise, .stats li').forEach(function (el) { seen.observe(el); });
  } else {
    document.querySelectorAll('.rise, .stats li').forEach(function (el) { el.classList.add('on'); });
  }
})();
