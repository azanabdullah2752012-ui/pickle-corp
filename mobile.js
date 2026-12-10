/* ═══════════════════════════════════════════════════════════════════════════
   PICKLE CORP™ — mobile.js
   Bespoke Mobile Experience Logic
   ═══════════════════════════════════════════════════════════════════════════ */
'use strict';

(function () {
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Intro Curtain (2s, interruptible)
  var intro = document.getElementById('m-intro');
  if (intro) {
    if (prefersReducedMotion) {
      intro.style.display = 'none';
    } else {
      document.body.classList.add('intro-active');
      var done = false;
      var dismiss = function () {
        if (done) return;
        done = true;
        document.body.classList.remove('intro-active');
        intro.classList.add('hidden');
        setTimeout(function () { intro.style.display = 'none'; }, 650);
      };
      var timer = setTimeout(dismiss, 1800);
      intro.addEventListener('click', function () { clearTimeout(timer); dismiss(); });
    }
  }

  // 2. Theme Toggle (synced with desktop localStorage key)
  var themeBtn = document.getElementById('m-theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('pickle-theme', next); } catch (e) {}
    });
  }

  // 3. Mobile Drawer
  var burger = document.getElementById('m-burger');
  var drawer = document.getElementById('m-drawer');
  var closeBtn = document.getElementById('m-drawer-close');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setDrawer(false); });
    });
  }

  // 4. Favour Domain Tabs (2x2 Grid synced with vertical scroll track)
  var tabBtns = Array.from(document.querySelectorAll('.m-tab-btn[data-tab-index]'));
  var favourSec = document.getElementById('favour');

  function setActiveFavourTab(idx) {
    tabBtns.forEach(function (b, i) {
      var on = i === idx;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = parseInt(btn.getAttribute('data-tab-index'), 10) || 0;
      setActiveFavourTab(idx);
      if (favourSec) {
        var fTop = getDocTop(favourSec);
        var fTotal = Math.max(1, favourSec.offsetHeight - vh);
        window.scrollTo({ top: Math.round(fTop + (idx / 3) * fTotal), behavior: 'smooth' });
      }
    });
  });

  // 5. Featured Systems Scroll-Driven Dots (updated via #work --p in frame())
  var workDots = Array.from(document.querySelectorAll('.m-work-dot'));
  var workTrack = document.getElementById('work');

  // 6. Mobile Scroll Engine (Progress Bar, Hero --hero-p, Section --p, Approach Nodes, Word Scrub & Favour Canvas)
  var root = document.documentElement;
  var bar = document.getElementById('m-scroll-bar');
  var scrubBlocks = Array.from(document.querySelectorAll('[data-scrub-words]')).map(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    var spans = words.map(function (w, i) {
      var s = document.createElement('span');
      s.setAttribute('data-w', '');
      s.textContent = w;
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      return s;
    });
    return { container: el.closest('[data-p]') || el, words: spans };
  });

  var tracks = Array.from(document.querySelectorAll('[data-p="track"]'));
  var views = Array.from(document.querySelectorAll('[data-p="view"], .m-h2, [data-m-reveal], .m-craft-card'));
  var trackMetrics = [];
  var approachSec = document.getElementById('approach');
  var approachNodes = approachSec ? Array.from(approachSec.querySelectorAll('.m-node')) : [];
  var approachCards = approachSec ? Array.from(approachSec.querySelectorAll('.m-row-accent')) : [];
  var canvas = document.getElementById('m-favour-canvas');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var metrics = [];
  var vh = window.innerHeight || 812;
  var ticking = false;

  function getDocTop(el) {
    var y = 0;
    while (el) { y += el.offsetTop || 0; el = el.offsetParent; }
    return y;
  }

  function cache() {
    vh = window.innerHeight || 812;
    trackMetrics = tracks.map(function (el) {
      return { el: el, top: getDocTop(el), total: Math.max(vh * 0.65, el.offsetHeight - vh) };
    });
    metrics = views.map(function (el) {
      return { el: el, top: getDocTop(el), height: el.offsetHeight || 1 };
    });
  }

  function drawCanvas(p) {
    if (!ctx || !canvas) return;
    var w = canvas.width, h = canvas.height, cy = h * 0.5;
    ctx.clearRect(0, 0, w, h);

    // Crosshairs
    ctx.strokeStyle = 'rgba(252, 251, 250, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(12, cy); ctx.lineTo(w - 12, cy);
    ctx.moveTo(w * 0.5, 10); ctx.lineTo(w * 0.5, h - 10);
    ctx.stroke();

    var spread = (1 - Math.sin(p * Math.PI)) * 90 + 16;
    var cx1 = w * 0.5 - spread, cx2 = w * 0.5 + spread;
    var r = 18 + Math.sin(p * Math.PI) * 9;

    ctx.strokeStyle = 'rgba(182, 173, 144, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx1, cy); ctx.lineTo(cx2, cy); ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#d4955b';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx1, cy, r, p * Math.PI * 2, p * Math.PI * 2 + Math.PI * 1.45); ctx.stroke();

    ctx.strokeStyle = '#8BBB92';
    ctx.beginPath(); ctx.arc(cx2, cy, r, -p * Math.PI * 2, -p * Math.PI * 2 + Math.PI * 1.45); ctx.stroke();

    ctx.strokeStyle = 'rgba(252, 251, 250, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(w * 0.5, cy, 7 + Math.sin(p * Math.PI) * 11, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = '#fcfbfa';
    ctx.beginPath(); ctx.arc(w * 0.5, cy, 3 + Math.sin(p * Math.PI) * 3.5, 0, Math.PI * 2); ctx.fill();

    var phase = p < 0.35 ? 'PHASE 01 · DIALOGUE' : (p < 0.7 ? 'PHASE 02 · CONVERGENCE' : 'PHASE 03 · HANDOVER');
    ctx.fillStyle = 'rgba(213, 230, 217, 0.82)';
    ctx.font = '600 9px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(phase, 12, 16);
  }

  function frame() {
    ticking = false;
    var y = window.scrollY || 0;
    var total = Math.max(1, document.documentElement.scrollHeight - vh);
    if (bar) bar.style.width = ((y / total) * 100).toFixed(2) + '%';

    root.style.setProperty('--hero-p', Math.max(0, Math.min(1, y / Math.max(1, vh * 0.65))).toFixed(4));

    for (var tIdx = 0; tIdx < trackMetrics.length; tIdx++) {
      var tm = trackMetrics[tIdx];
      var tp = Math.max(0, Math.min(1, (y - tm.top) / tm.total));
      tm.el.style.setProperty('--p', tp.toFixed(4));
      if (tm.el === workTrack && workDots.length) {
        var dotIdx = Math.min(3, Math.floor(tp * 4));
        for (var d = 0; d < workDots.length; d++) {
          workDots[d].classList.toggle('active', d === dotIdx);
        }
      }
      if (tm.el === favourSec) {
        drawCanvas(tp);
        setActiveFavourTab(Math.min(3, Math.floor(tp * 4)));
      }
    }

    for (var i = 0; i < metrics.length; i++) {
      var m = metrics[i];
      var p = Math.max(0, Math.min(1, (y + vh - m.top) / (vh + m.height)));
      m.el.style.setProperty('--p', p.toFixed(4));

      if (m.el === approachSec && approachNodes.length) {
        var drawP = Math.max(0, Math.min(1, p * 1.45));
        for (var n = 0; n < approachNodes.length; n++) {
          var active = drawP >= (n + 1) * 0.25;
          if (active) {
            approachNodes[n].setAttribute('data-on', 'true');
            if (approachCards[n]) approachCards[n].setAttribute('data-step-on', 'true');
          } else {
            approachNodes[n].removeAttribute('data-on');
            if (approachCards[n]) approachCards[n].removeAttribute('data-step-on');
          }
        }
      }
    }

    for (var k = 0; k < scrubBlocks.length; k++) {
      var b = scrubBlocks[k];
      var pv = parseFloat(b.container.style.getPropertyValue('--p') || '0');
      var isTrack = b.container.getAttribute('data-p') === 'track';
      var prog = isTrack
        ? Math.max(0, Math.min(1, (pv - 0.08) / 0.72))
        : Math.max(0, Math.min(1, (pv - 0.12) / 0.44));
      var count = Math.round(prog * b.words.length);
      for (var w = 0; w < b.words.length; w++) {
        if (w < count) b.words[w].setAttribute('data-on', 'true');
        else b.words[w].removeAttribute('data-on');
      }
    }
  }

  cache();
  frame();
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }, { passive: true });
  window.addEventListener('resize', function () { cache(); frame(); }, { passive: true });
}());

/* ── Mobile Contact Launchpad (Copy Email, Project Pills, Brief Checklist) ── */
(function initMobileContact() {
  var copyBtn = document.getElementById('m-copy-email');
  var copyLabel = document.getElementById('m-copy-label');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'pickle.corp.studio@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(function () {});
      }
      copyLabel.textContent = 'Copied!';
      setTimeout(function () { copyLabel.textContent = 'Copy email'; }, 2000);
    });
  }

  var pills = Array.from(document.querySelectorAll('.m-type-pill[data-project-type]'));
  var emailBtn = document.getElementById('m-email-btn');
  var selectedType = 'Website';
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      selectedType = pill.getAttribute('data-project-type') || 'Website';
      pills.forEach(function (p) { p.classList.toggle('is-active', p === pill); });
      if (emailBtn) {
        var subject = encodeURIComponent(selectedType + ' Project Idea for Pickle Corp');
        var body = encodeURIComponent('Hi Pickle Corp,\n\nProject type: ' + selectedType + '\n\nIdea:\n');
        emailBtn.setAttribute('href', 'mailto:pickle.corp.studio@gmail.com?subject=' + subject + '&body=' + body);
      }
    });
  });

  var checks = Array.from(document.querySelectorAll('.m-check-btn'));
  var counterEl = document.getElementById('m-include-counter');
  checks.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', next ? 'true' : 'false');
      var count = checks.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length;
      if (counterEl) {
        counterEl.textContent = count === checks.length ? '4 / 4 ready!' : (count + ' / ' + checks.length + ' checked');
      }
    });
  });
}());

/* ── Mobile 60fps Ambient Canvases (Hero Reticles & Contact Constellation) ── */
(function initMobileAmbientCanvases() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function setupCanvas(id, hostEl, mode) {
    var canvas = document.getElementById(id);
    if (!canvas || !hostEl) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var w = 0, h = 0, active = false, rafId = null;
    var pts = [];
    for (var i = 0; i < (mode === 'hero' ? 14 : 18); i++) {
      pts.push({
        x: Math.random(), y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0006,
        vy: (Math.random() - 0.5) * 0.0006,
        r: mode === 'hero' ? (10 + (i % 3) * 6) : (1.5 + (i % 3) * 0.6)
      });
    }
    function resize() {
      var rect = hostEl.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(280, rect.width);
      h = Math.max(240, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function step(now) {
      if (!active) { rafId = null; return; }
      ctx.clearRect(0, 0, w, h);
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var t = (now || 0) * 0.001;
      var lineCol = isDark ? 'rgba(206, 139, 69, 0.24)' : 'rgba(101, 109, 74, 0.22)';
      var dotCol = isDark ? 'rgba(206, 139, 69, 0.45)' : 'rgba(212, 149, 91, 0.42)';

      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0.05 || p.x > 0.95) p.vx *= -1;
        if (p.y < 0.05 || p.y > 0.95) p.vy *= -1;
        var px = p.x * w, py = p.y * h;
        if (mode === 'hero') {
          ctx.strokeStyle = dotCol;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(px, py, p.r, t * (i % 2 ? 0.5 : -0.5), t * (i % 2 ? 0.5 : -0.5) + Math.PI * 1.2);
          ctx.stroke();
        } else {
          for (var j = i + 1; j < pts.length; j++) {
            var q = pts[j];
            var dist = Math.hypot((p.x - q.x) * w, (p.y - q.y) * h);
            if (dist < 120) {
              ctx.strokeStyle = lineCol;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(q.x * w, q.y * h);
              ctx.stroke();
            }
          }
          ctx.fillStyle = dotCol;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          active = e.isIntersecting;
          if (active && !rafId) { resize(); rafId = requestAnimationFrame(step); }
        });
      }, { threshold: 0.02 }).observe(hostEl);
    } else {
      active = true; resize(); rafId = requestAnimationFrame(step);
    }
    window.addEventListener('resize', function () { if (active) resize(); }, { passive: true });
  }

  setupCanvas('m-hero-canvas', document.querySelector('.m-hero'), 'hero');
  setupCanvas('m-cta-canvas', document.getElementById('contact'), 'cta');
}());

/* ── Mobile Tap Shockwaves & Tactile Web Audio Micro-Ticks ────────────────── */
(function initMobileFlashyFX() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var audioCtx = null;
  function playTick(isCta) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = isCta ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(isCta ? 540 : 680, now);
      osc.frequency.exponentialRampToValueAtTime(isCta ? 810 : 320, now + 0.045);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } catch (e) {}
  }

  document.addEventListener('pointerdown', function (e) {
    var wave = document.createElement('span');
    wave.className = 'm-tap-shockwave';
    wave.style.left = e.clientX + 'px';
    wave.style.top = e.clientY + 'px';
    document.body.appendChild(wave);
    setTimeout(function () { if (wave.parentNode) wave.parentNode.removeChild(wave); }, 480);

    for (var sp = 0; sp < 6; sp++) {
      var spark = document.createElement('span');
      spark.className = 'm-tap-spark';
      spark.style.left = e.clientX + 'px';
      spark.style.top = e.clientY + 'px';
      spark.style.setProperty('--spark-ang', (sp * 60 + (Math.random() * 18 - 9)).toFixed(1) + 'deg');
      document.body.appendChild(spark);
      (function (el) {
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 380);
      })(spark);
    }

    var target = e.target && e.target.closest('button, a, [role="tab"]');
    if (target) playTick(target.classList.contains('m-btn'));
  });

  var lastMY = window.scrollY || 0;
  var mVelTimer = null;
  function updateMobileBeam() {
    var y = window.scrollY || window.pageYOffset || 0;
    var vel = Math.max(-12, Math.min(12, (y - lastMY) * 0.35));
    lastMY = y;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - (window.innerHeight || 812));
    document.documentElement.style.setProperty('--m-doc-p', Math.max(0, Math.min(1, y / maxScroll)).toFixed(4));
    document.documentElement.style.setProperty('--m-scroll-vel', vel.toFixed(2));
    clearTimeout(mVelTimer);
    mVelTimer = setTimeout(function () {
      document.documentElement.style.setProperty('--m-scroll-vel', '0');
    }, 90);
  }
  window.addEventListener('scroll', updateMobileBeam, { passive: true });
  updateMobileBeam();
}());
