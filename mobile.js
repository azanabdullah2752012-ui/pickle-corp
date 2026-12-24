(function () {
  'use strict';

  var burger = document.getElementById('m-burger');
  var drawer = document.getElementById('m-drawer');
  var closeBtn = document.getElementById('m-drawer-close');
  function setDrawer(open) {
    if (!drawer || !burger) return;
    drawer.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(!drawer.classList.contains('is-open')); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setDrawer(false); });
    });
  }

  var toggle = document.getElementById('m-theme-toggle');
  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem('pickle-theme', theme); } catch (e) {}
    }
    if (toggle) toggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1c1812' : '#efe7d4');
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }
  applyTheme(document.documentElement.getAttribute('data-theme') || 'light', false);

  document.querySelectorAll('.favour-tab-btn').forEach(function (btn, index) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.favour-tab-btn').forEach(function (other) {
        var on = other === btn;
        other.classList.toggle('is-active', on);
        other.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('.panel').forEach(function (panel) {
        panel.classList.toggle('is-active', panel.id === btn.getAttribute('data-tab'));
      });
      var counter = document.getElementById('m-include-counter');
      if (counter) counter.textContent = '0' + (index + 1) + ' / 04';
    });
  });

  var copyBtn = document.getElementById('m-copy-email');
  var copyLabel = document.getElementById('m-copy-label');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'pickle.corp.studio@gmail.com';
      var done = function () { if (copyLabel) copyLabel.textContent = 'Copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).then(done).catch(done);
      else done();
    });
  }

  var bar = document.getElementById('m-scroll-bar');
  function onScroll() {
    if (!bar) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function draw(id) {
    var canvas = document.getElementById(id);
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var t = 0;
    function frame() {
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#8c6a32';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var x = 0; x <= w; x += 8) {
        var y = h / 2 + Math.sin((x / 48) + t) * 16;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      if (!reduce) {
        t += 0.03;
        requestAnimationFrame(frame);
      }
    }
    frame();
  }
  draw('m-favour-canvas');
  draw('m-cta-canvas');

  var motion = 1;
  var stack = 1;
  var favourTiers = {
    0: 'Tier 01 — A quiet page. One clear job.',
    1: 'Tier 01 — A quiet page. One clear job.',
    2: 'Tier 02 — Flagship. Motion and a real product surface.',
    3: 'Tier 03 — Systems. Multi-view, or motion that carries the story.',
    4: 'Tier 04 — Vault. Scroll cinema plus client-side crypto.'
  };
  var motionLabels = ['Clean CSS', '60fps Canvas', 'Full Scroll-Scrub'];
  var stackLabels = ['Single Page', 'Multi-View', 'Web Crypto (AES-256)'];
  function paintMatrix() {
    var badge = document.getElementById('scope-tier-badge');
    var motionOut = document.getElementById('scope-stack-out');
    var favourOut = document.getElementById('scope-favour-out');
    var total = motion + stack;
    var line = favourTiers[total] || favourTiers[4];
    if (badge) badge.textContent = total === 2 ? 'Tier 02 · Flagship' : line.split(' — ')[0];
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
})();
