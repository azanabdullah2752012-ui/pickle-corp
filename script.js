/* ═══════════════════════════════════════════════════════════════════════════
   PICKLE CORP™ 2.0 — script.js
   Creative Technology Collective
   ═══════════════════════════════════════════════════════════════════════════ */

'use strict';

/* ── Reduced-motion preference ───────────────────────────────────────────── */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Stamp rotate: disable under reduced motion ──────────────────────────── */
if (prefersReducedMotion) {
  document.querySelectorAll('.stamp-rotate').forEach(function (el) {
    el.style.animation = 'none';
  });
}

/* ── Scroll progress bar ─────────────────────────────────────────────────── */
var scrollBar = document.getElementById('scroll-bar');

function updateScrollBar() {
  if (!scrollBar) return;
  var scrolled = window.scrollY;
  var total = document.documentElement.scrollHeight - window.innerHeight;
  var pct = total > 0 ? (scrolled / total) * 100 : 0;
  scrollBar.style.width = pct + '%';
}

/* ── Sticky nav scroll behaviour ────────────────────────────────────────────
   Adds .scrolled class to #nav when user scrolls past 40px.
   Changes the nav from transparent to frosted/solid.
─────────────────────────────────────────────────────────────────────────── */
var nav = document.getElementById('nav');

function updateNav() {
  if (!nav) return;
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

/* ── Combined scroll handler (passive for performance) ──────────────────── */
window.addEventListener('scroll', function () {
  updateScrollBar();
  updateNav();
}, { passive: true });

// Run once on load in case user starts mid-page
updateScrollBar();
updateNav();

/* ── Scroll-reveal (Intersection Observer) ──────────────────────────────── */
(function initReveal() {
  var reveals = document.querySelectorAll('.reveal');

  if (prefersReducedMotion) {
    // Show everything immediately — no motion
    reveals.forEach(function (el) {
      el.classList.add('visible');
    });
    return;
  }

  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything
    reveals.forEach(function (el) {
      el.classList.add('visible');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  reveals.forEach(function (el) {
    observer.observe(el);
  });
}());

/* ── vo.uy Kinetic Scroll Engine (--p: 0..1 on track & view elements) ────── */
(function initVoUyScroll() {
  document.documentElement.setAttribute('data-motion', prefersReducedMotion ? 'off' : 'on');
  if (prefersReducedMotion) return;

  // Prepare word-by-word scrub spans
  var scrubBlocks = Array.from(document.querySelectorAll('[data-scrub-words]'));
  var scrubEntries = scrubBlocks.map(function (block) {
    var text = block.textContent.trim();
    block.textContent = '';
    var tokens = text.split(/\s+/);
    var words = tokens.map(function (word, idx) {
      var span = document.createElement('span');
      span.setAttribute('data-w', '');
      span.textContent = word;
      block.appendChild(span);
      if (idx < tokens.length - 1) {
        block.appendChild(document.createTextNode(' '));
      }
      return span;
    });
    return { container: block.closest('[data-p]') || block, words: words };
  });

  var root = document.documentElement;
  var tracks = Array.from(document.querySelectorAll('[data-p="track"]'));
  var views = Array.from(document.querySelectorAll('[data-p="view"]'));
  var workSection = document.getElementById('work');
  var approachSection = document.getElementById('approach');
  var approachNodes = approachSection ? Array.from(approachSection.querySelectorAll('.approach-node')) : [];
  var approachSteps = approachSection ? Array.from(approachSection.querySelectorAll('.approach-step')) : [];
  var favourSection = document.getElementById('favour');
  var favourSteps = favourSection ? Array.from(favourSection.querySelectorAll('.favour-step')) : [];
  var favourCanvas = document.getElementById('favour-scrub-canvas');
  var favourCtx = favourCanvas ? favourCanvas.getContext('2d') : null;
  var lastScrollSlide = -1;
  var vh = window.innerHeight || 900;
  var trackMetrics = [];
  var viewMetrics = [];
  var ticking = false;
  var lastScrollY = window.scrollY || window.pageYOffset || 0;
  var velResetTimer = null;

  function drawFavourScrubFrame(p) {
    if (!favourCtx || !favourCanvas) return;
    var w = favourCanvas.width;
    var h = favourCanvas.height;
    favourCtx.clearRect(0, 0, w, h);

    var cy = h * 0.5;
    var spread = (1 - Math.sin(p * Math.PI)) * 110 + 18;
    var cx1 = w * 0.5 - spread;
    var cx2 = w * 0.5 + spread;
    var r = 20 + Math.sin(p * Math.PI) * 11;

    // Background coordinate crosshair
    favourCtx.strokeStyle = 'rgba(252, 251, 250, 0.07)';
    favourCtx.lineWidth = 1;
    favourCtx.beginPath();
    favourCtx.moveTo(16, cy);
    favourCtx.lineTo(w - 16, cy);
    favourCtx.moveTo(w * 0.5, 12);
    favourCtx.lineTo(w * 0.5, h - 12);
    favourCtx.stroke();

    // Connecting exchange vector
    favourCtx.strokeStyle = 'rgba(182, 173, 144, 0.4)';
    favourCtx.lineWidth = 1.5;
    favourCtx.setLineDash([4, 4]);
    favourCtx.beginPath();
    favourCtx.moveTo(cx1, cy);
    favourCtx.lineTo(cx2, cy);
    favourCtx.stroke();
    favourCtx.setLineDash([]);

    // Left orbital node (Client idea)
    favourCtx.strokeStyle = '#d4955b';
    favourCtx.lineWidth = 2.2;
    favourCtx.beginPath();
    favourCtx.arc(cx1, cy, r, p * Math.PI * 2, p * Math.PI * 2 + Math.PI * 1.45);
    favourCtx.stroke();

    // Right orbital node (Pickle Corp craft)
    favourCtx.strokeStyle = '#9db079';
    favourCtx.lineWidth = 2.2;
    favourCtx.beginPath();
    favourCtx.arc(cx2, cy, r, -p * Math.PI * 2, -p * Math.PI * 2 + Math.PI * 1.45);
    favourCtx.stroke();

    // Center convergence knot & outer ring
    favourCtx.strokeStyle = 'rgba(252, 251, 250, 0.25)';
    favourCtx.lineWidth = 1;
    favourCtx.beginPath();
    favourCtx.arc(w * 0.5, cy, 8 + Math.sin(p * Math.PI) * 14, 0, Math.PI * 2);
    favourCtx.stroke();

    favourCtx.fillStyle = '#fcfbfa';
    favourCtx.beginPath();
    favourCtx.arc(w * 0.5, cy, 3 + Math.sin(p * Math.PI) * 4, 0, Math.PI * 2);
    favourCtx.fill();

    // Phase telemetry label
    var phase = p < 0.35 ? 'PHASE 01 · DIALOGUE' : (p < 0.7 ? 'PHASE 02 · CONVERGENCE' : 'PHASE 03 · HANDOVER');
    favourCtx.fillStyle = 'rgba(182, 173, 144, 0.75)';
    favourCtx.font = '600 9px "Plus Jakarta Sans", sans-serif';
    favourCtx.fillText(phase, 14, 18);
  }

  function getDocTop(el) {
    var y = 0;
    var cur = el;
    while (cur) {
      y += cur.offsetTop || 0;
      cur = cur.offsetParent;
    }
    return y;
  }

  function cacheMetrics() {
    vh = window.innerHeight || 900;
    trackMetrics = tracks.map(function (el) {
      return { el: el, top: getDocTop(el), height: el.offsetHeight || 1, total: Math.max(vh * 0.65, el.offsetHeight - vh) };
    });
    viewMetrics = views.map(function (el) {
      return { el: el, top: getDocTop(el), height: el.offsetHeight || 1 };
    });
  }

  function applyScrollFrame() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    var rawVel = y - lastScrollY;
    lastScrollY = y;
    var clampedVel = Math.max(-18, Math.min(18, rawVel * 0.35));
    root.style.setProperty('--scroll-vel', clampedVel.toFixed(2));
    clearTimeout(velResetTimer);
    velResetTimer = setTimeout(function () {
      root.style.setProperty('--scroll-vel', '0');
    }, 90);

    for (var i = 0; i < trackMetrics.length; i++) {
      var t = trackMetrics[i];
      var tp = t.el === workSection
        ? Math.max(0, Math.min(1, (y + vh * 0.2 - t.top) / Math.max(1, t.height - vh * 0.45)))
        : Math.max(0, Math.min(1, (y - t.top) / t.total));
      t.el.style.setProperty('--p', tp.toFixed(4));

      // Auto-advance Featured Systems slide on vertical scroll
      if (t.el === workSection && window.innerWidth >= 900 && typeof window.activateWorkSlide === 'function') {
        var slideIdx = Math.min(3, Math.floor(tp * 4));
        if (slideIdx !== lastScrollSlide) {
          lastScrollSlide = slideIdx;
          window.activateWorkSlide(String(slideIdx));
        }
      }
    }

    for (var j = 0; j < viewMetrics.length; j++) {
      var v = viewMetrics[j];
      var vp = Math.max(0, Math.min(1, (y + vh - v.top) / (vh + v.height)));
      v.el.style.setProperty('--p', vp.toFixed(4));

      if (v.el === favourSection) {
        drawFavourScrubFrame(vp);
        for (var f = 0; f < favourSteps.length; f++) {
          if (vp >= 0.16 + f * 0.12) {
            favourSteps[f].setAttribute('data-favour-on', 'true');
          } else {
            favourSteps[f].removeAttribute('data-favour-on');
          }
        }
      }
      if (v.el === approachSection && approachNodes.length) {
        var drawP = Math.max(0, Math.min(1, vp * 1.45));
        for (var n = 0; n < approachNodes.length; n++) {
          var threshold = (n + 1) * 0.25;
          if (drawP >= threshold) {
            approachNodes[n].setAttribute('data-node-on', 'true');
            if (approachSteps[n]) approachSteps[n].setAttribute('data-step-on', 'true');
          } else {
            approachNodes[n].removeAttribute('data-node-on');
            if (approachSteps[n]) approachSteps[n].removeAttribute('data-step-on');
          }
        }
      }
    }

    for (var k = 0; k < scrubEntries.length; k++) {
      var entry = scrubEntries[k];
      var pVal = parseFloat(entry.container.style.getPropertyValue('--p') || '0');
      var isTrack = entry.container.getAttribute('data-p') === 'track';
      var progress = isTrack
        ? Math.max(0, Math.min(1, (pVal - 0.08) / 0.77))
        : Math.max(0, Math.min(1, (pVal - 0.14) / 0.38));
      var activeCount = Math.round(progress * entry.words.length);
      for (var w = 0; w < entry.words.length; w++) {
        if (w < activeCount) {
          entry.words[w].setAttribute('data-on', 'true');
        } else {
          entry.words[w].removeAttribute('data-on');
        }
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(applyScrollFrame);
    }
  }

  cacheMetrics();
  applyScrollFrame();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    cacheMetrics();
    applyScrollFrame();
  }, { passive: true });

  // Consistent, responsive desktop scroll-speed reducer (0.55x velocity, snappy 0.24 lerp)
  var isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  if (!isTouchDevice) {
    var currentY = window.scrollY || 0;
    var targetY = currentY;
    var wheelAnimating = false;

    function stepWheelScroll() {
      var diff = targetY - currentY;
      currentY += diff * 0.24;
      window.scrollTo({ top: Math.round(currentY), behavior: 'instant' });

      if (Math.abs(diff) > 0.5) {
        window.requestAnimationFrame(stepWheelScroll);
      } else {
        window.scrollTo({ top: Math.round(targetY), behavior: 'instant' });
        currentY = targetY;
        wheelAnimating = false;
      }
    }

    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.target.closest('.favour-tabs-nav, textarea, [data-scrollable]')) return;
      e.preventDefault();

      var maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!wheelAnimating) {
        currentY = window.scrollY || 0;
        targetY = currentY;
      }
      targetY = Math.max(0, Math.min(maxY, targetY + e.deltaY * 0.55));

      if (!wheelAnimating) {
        wheelAnimating = true;
        window.requestAnimationFrame(stepWheelScroll);
      }
    }, { passive: false });

    window.addEventListener('scroll', function () {
      if (!wheelAnimating) {
        currentY = window.scrollY || 0;
        targetY = currentY;
      }
    }, { passive: true });
  }

  // Floating cursor peek card on Featured Systems & Services
  var peekEl = document.getElementById('hover-peek');
  var hasFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (peekEl && hasFinePointer) {
    var peekTargets = document.querySelectorAll('.work-card, .service-item');
    peekTargets.forEach(function (card) {
      card.addEventListener('mouseenter', function () {
        var numEl = card.querySelector('.work-card-num, .service-num');
        var titleEl = card.querySelector('.work-card-title, .service-title');
        var label = (numEl ? numEl.textContent.trim() + ' — ' : '') + (titleEl ? titleEl.textContent.trim() : 'Inspect');
        peekEl.textContent = label + ' ↗';
        peekEl.setAttribute('data-open', 'true');
      });
      card.addEventListener('mouseleave', function () {
        peekEl.setAttribute('data-open', 'false');
      });
    });

    window.addEventListener('mousemove', function (e) {
      peekEl.style.setProperty('--mx', e.clientX + 'px');
      peekEl.style.setProperty('--my', e.clientY + 'px');
    }, { passive: true });
  }
}());

/* ── Featured Systems Editorial Split Showcase ───────────────────────────── */
(function initWorkShowcase() {
  var cards = Array.from(document.querySelectorAll('.work-card[data-work-index]'));
  var panels = Array.from(document.querySelectorAll('.work-stage-panel[data-stage-panel]'));
  var dots = Array.from(document.querySelectorAll('.work-stage-dot[data-stage-dot]'));
  var labelEl = document.getElementById('work-stage-label');
  if (!cards.length || !panels.length) return;

  function activate(idx) {
    cards.forEach(function (c) {
      c.classList.toggle('is-active', c.getAttribute('data-work-index') === idx);
    });
    panels.forEach(function (p) {
      p.classList.toggle('is-active', p.getAttribute('data-stage-panel') === idx);
    });
    dots.forEach(function (d) {
      d.classList.toggle('is-active', d.getAttribute('data-stage-dot') === idx);
    });
    var activeCard = cards.find(function (c) {
      return c.getAttribute('data-work-index') === idx;
    });
    if (labelEl && activeCard) {
      var num = activeCard.querySelector('.work-card-num');
      var title = activeCard.querySelector('.work-card-title');
      if (num && title) {
        labelEl.textContent = num.textContent.trim() + ' — ' + title.textContent.trim();
      }
    }
  }

  window.activateWorkSlide = activate;

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      activate(dot.getAttribute('data-stage-dot'));
    });
  });

  cards.forEach(function (card) {
    var idx = card.getAttribute('data-work-index');
    card.addEventListener('mouseenter', function () { activate(idx); });
    card.addEventListener('focusin', function () { activate(idx); });
    card.addEventListener('click', function (e) {
      if (!e.target.closest('a')) activate(idx);
    });
  });
}());

/* ── Team Collective Roster Spotlight ────────────────────────────────────── */
(function initTeamRoster() {
  var cards = Array.from(document.querySelectorAll('.team-card[data-team-index]'));
  var numEl = document.getElementById('team-spotlight-num');
  var roleEl = document.getElementById('team-spotlight-role');
  var nameEl = document.getElementById('team-spotlight-name');
  var descEl = document.getElementById('team-spotlight-desc');
  var avatarEl = document.getElementById('team-spotlight-avatar');
  if (!cards.length) return;

  var avatarClasses = ['avatar-thanvi', 'avatar-azan', 'avatar-viren'];
  var initials = ['T', 'A', 'V'];

  function activateMember(idx) {
    var i = parseInt(idx, 10) || 0;
    cards.forEach(function (c) {
      c.classList.toggle('is-active', c.getAttribute('data-team-index') === idx);
    });
    var active = cards[i];
    if (!active) return;

    if (numEl) numEl.textContent = '0' + (i + 1) + ' / 03';
    if (roleEl) roleEl.textContent = (active.querySelector('.team-role') || {}).textContent || '';
    if (nameEl) nameEl.textContent = (active.querySelector('.team-name') || {}).textContent || '';
    if (descEl) descEl.textContent = (active.querySelector('.team-desc') || {}).textContent.trim() || '';
    if (avatarEl) {
      avatarEl.className = 'team-avatar ' + (avatarClasses[i] || 'avatar-thanvi');
      avatarEl.textContent = initials[i] || 'T';
    }
  }

  cards.forEach(function (card) {
    var idx = card.getAttribute('data-team-index');
    card.addEventListener('mouseenter', function () { activateMember(idx); });
    card.addEventListener('focusin', function () { activateMember(idx); });
    card.addEventListener('click', function () { activateMember(idx); });
  });
}());

/* ── Mobile menu ─────────────────────────────────────────────────────────── */
(function initMobileMenu() {
  var burger = document.getElementById('burger');
  var menu   = document.getElementById('mobile-menu');

  if (!burger || !menu) return;

  // All focusable elements inside the menu (for focus trap)
  function getFocusable() {
    return Array.from(menu.querySelectorAll(
      'a[href], button, [tabindex]:not([tabindex="-1"])'
    ));
  }

  function openMenu() {
    menu.classList.add('open');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent background scroll

    // Focus first menu item
    var focusable = getFocusable();
    if (focusable.length) focusable[0].focus();
  }

  function closeMenu() {
    menu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    burger.focus(); // return focus to trigger
  }

  // Toggle on burger click
  burger.addEventListener('click', function () {
    var isOpen = burger.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when any .mm-close link is clicked
  menu.querySelectorAll('.mm-close').forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  // ESC key closes menu
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });

  // Focus trap inside menu
  menu.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;

    var focusable = getFocusable();
    if (!focusable.length) return;

    var first = focusable[0];
    var last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      // Shift+Tab: if on first, wrap to last
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      // Tab: if on last, wrap to first
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}());

/* ── Smooth scroll for anchor links ──────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});

/* ── Ticker: pause on reduced motion ─────────────────────────────────────── */
if (prefersReducedMotion) {
  document.querySelectorAll('.ticker-track').forEach(function (el) {
    el.style.animation = 'none';
  });
}

/* ── Active nav link highlight on scroll ─────────────────────────────────── */
(function initActiveNav() {
  var sections = document.querySelectorAll('section[id], div[id]');
  var navLinks = document.querySelectorAll('.nav-link, .footer-link');

  if (!sections.length || !navLinks.length) return;

  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var id = entry.target.getAttribute('id');
      navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('active');
        }
      });
    });
  }, {
    threshold: 0.4,
    rootMargin: '-80px 0px -40% 0px'
  });

  sections.forEach(function (s) {
    sectionObserver.observe(s);
  });
}());

/* ── Service item micro-interaction ──────────────────────────────────────── */
(function initServiceHover() {
  if (prefersReducedMotion) return;

  document.querySelectorAll('.service-item').forEach(function (item) {
    item.addEventListener('mouseenter', function () {
      var num = item.querySelector('.service-num');
      if (num) num.style.opacity = '1';
    });
    item.addEventListener('mouseleave', function () {
      var num = item.querySelector('.service-num');
      if (num) num.style.opacity = '';
    });
  });
}());

/* ── Work card: subtle mouse-parallax tilt ───────────────────────────────── */
(function initCardTilt() {
  if (prefersReducedMotion) return;
  // Only on pointer devices with hover
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('.work-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect   = card.getBoundingClientRect();
      var cx     = rect.left + rect.width / 2;
      var cy     = rect.top  + rect.height / 2;
      var dx     = (e.clientX - cx) / (rect.width  / 2);
      var dy     = (e.clientY - cy) / (rect.height / 2);
      var rotX   = -dy * 3;  // max ±3deg
      var rotY   =  dx * 3;
      card.style.transform = 'perspective(600px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateZ(4px)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });
}());

/* ── Team card reveal stagger ────────────────────────────────────────────── */
// Already handled by CSS delay classes (.reveal-delay-*) but we ensure
// team cards get a slight additional stagger if JS loads.
(function staggerTeamCards() {
  if (prefersReducedMotion) return;
  document.querySelectorAll('.team-card').forEach(function (card, i) {
    card.style.transitionDelay = (i * 80) + 'ms';
  });
}());

/* ── Favour step counter animation ───────────────────────────────────────── */
(function initFavourSteps() {
  if (prefersReducedMotion) return;

  var steps = document.querySelectorAll('.favour-step');
  if (!steps.length || !('IntersectionObserver' in window)) return;

  var stepObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('favour-step--active');
        stepObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  steps.forEach(function (step) {
    stepObserver.observe(step);
  });
}());

/* ── Hero headline: stagger letter reveal (decorative, reduced-motion off) ── */
(function initHeroKinetic() {
  if (prefersReducedMotion) return;

  var headline = document.querySelector('.hero-headline');
  if (!headline) return;

  // Add a subtle entrance class after a short delay
  setTimeout(function () {
    headline.classList.add('hero-headline--loaded');
  }, 100);
}());

/* ── 2-Second Studio Intro Animation ─────────────────────────────────────── */
(function initIntroCurtain() {
  var curtain = document.getElementById('intro-curtain');
  if (!curtain) return;

  if (prefersReducedMotion) {
    curtain.style.display = 'none';
    return;
  }

  document.body.classList.add('intro-active');
  var dismissed = false;
  var counterEl = document.getElementById('intro-counter');
  var startTime = performance.now();

  function tickCounter(now) {
    if (dismissed || !counterEl) return;
    var pct = Math.min(100, Math.round(((now - startTime) / 1650) * 100));
    counterEl.textContent = (pct < 10 ? '0' : '') + pct + '%';
    if (pct < 100) {
      requestAnimationFrame(tickCounter);
    }
  }
  if (counterEl) requestAnimationFrame(tickCounter);

  function dismissIntro() {
    if (dismissed) return;
    dismissed = true;
    document.body.classList.remove('intro-active');
    curtain.classList.add('intro-hidden');
    setTimeout(function () {
      curtain.style.display = 'none';
    }, 700);
  }

  // Auto-dismiss after 2 seconds
  var timer = setTimeout(dismissIntro, 2000);

  // Instant skip on click or Esc / Space / Enter
  curtain.addEventListener('click', function () {
    clearTimeout(timer);
    dismissIntro();
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
      clearTimeout(timer);
      dismissIntro();
    }
  });
}());

/* ── Interactive Rotating Stamp Delight ──────────────────────────────────── */
(function initStampDelight() {
  var stamp = document.querySelector('.stamp-rotate');
  if (!stamp || prefersReducedMotion) return;

  stamp.style.cursor = 'pointer';
  stamp.setAttribute('title', 'Click to spin stamp');
  stamp.addEventListener('click', function () {
    stamp.classList.remove('burst');
    void stamp.offsetWidth; // trigger reflow
    stamp.classList.add('burst');
    setTimeout(function () {
      stamp.classList.remove('burst');
    }, 750);
  });
}());

/* ── Interactive Favour Playground Tabs ──────────────────────────────────── */
(function initFavourPlayground() {
  var tabButtons = document.querySelectorAll('.favour-tab-btn');
  var panels = document.querySelectorAll('.favour-tab-panel');
  if (!tabButtons.length || !panels.length) return;

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-tab');

      tabButtons.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      panels.forEach(function (p) {
        p.classList.remove('active');
        p.hidden = true;
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      var targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.hidden = false;
      }
    });

    // Keyboard navigation (Left / Right arrows)
    btn.addEventListener('keydown', function (e) {
      var index = Array.from(tabButtons).indexOf(btn);
      var nextBtn = null;
      if (e.key === 'ArrowRight') {
        nextBtn = tabButtons[(index + 1) % tabButtons.length];
      } else if (e.key === 'ArrowLeft') {
        nextBtn = tabButtons[(index - 1 + tabButtons.length) % tabButtons.length];
      }
      if (nextBtn) {
        nextBtn.focus();
        nextBtn.click();
      }
    });
  });
}());

/* ── Official Studio Stamp (Integrated at Page End) ──────────────────────── */
(function initStampStation() {
  var stage = document.getElementById('stamp-stage');
  var plunger = document.getElementById('stamp-plunger');
  var shockwave = document.getElementById('stamp-shockwave');
  var imprint = document.getElementById('stamp-imprint');
  var footer = document.getElementById('footer');

  if (!stage || !plunger || !imprint) return;

  var isSlamming = false;
  var hasAutoStamped = false;

  /* Punchy, tactile acoustic stamp thud (Web Audio API) */
  function playPunchyStampThud() {
    try {
      var AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      var ctx = new AudioContext();

      // Master low-pass & gain
      var masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.45, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      masterGain.connect(ctx.destination);

      // Deep punchy bass thump (130Hz -> 30Hz)
      var subOsc = ctx.createOscillator();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(130, ctx.currentTime);
      subOsc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.22);
      subOsc.connect(masterGain);
      subOsc.start(ctx.currentTime);
      subOsc.stop(ctx.currentTime + 0.25);

      // Wood-block table impact body (260Hz -> 65Hz)
      var woodOsc = ctx.createOscillator();
      var woodGain = ctx.createGain();
      woodOsc.type = 'triangle';
      woodOsc.frequency.setValueAtTime(260, ctx.currentTime);
      woodOsc.frequency.exponentialRampToValueAtTime(65, ctx.currentTime + 0.14);
      woodGain.gain.setValueAtTime(0.3, ctx.currentTime);
      woodGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
      woodOsc.connect(woodGain);
      woodGain.connect(ctx.destination);
      woodOsc.start(ctx.currentTime);
      woodOsc.stop(ctx.currentTime + 0.15);

      // Crisp mechanical metal/rubber die contact snap
      var snapOsc = ctx.createOscillator();
      var snapGain = ctx.createGain();
      snapOsc.type = 'sawtooth';
      snapOsc.frequency.setValueAtTime(620, ctx.currentTime);
      snapOsc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.04);
      snapGain.gain.setValueAtTime(0.16, ctx.currentTime);
      snapGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.start(ctx.currentTime);
      snapOsc.stop(ctx.currentTime + 0.05);
    } catch (e) {
      // Graceful silent fallback if Web Audio is restricted
    }
  }

  function triggerStampSlam() {
    if (isSlamming) return;
    isSlamming = true;

    if (prefersReducedMotion) {
      imprint.classList.add('stamped');
      isSlamming = false;
      return;
    }

    // Reset previous animation classes
    plunger.classList.remove('slamming');
    imprint.classList.remove('stamped');
    if (shockwave) shockwave.classList.remove('active');
    void plunger.offsetWidth; // force DOM reflow

    // Start punchy plunger sequence
    plunger.classList.add('slamming');

    // Impact slam moment calibrated with 28% keyframe (~320ms)
    setTimeout(function () {
      playPunchyStampThud();
      if (shockwave) shockwave.classList.add('active');
      imprint.classList.add('stamped');
    }, 320);

    // Sequence completion (after plunger lifts out at ~1150ms)
    setTimeout(function () {
      plunger.classList.remove('slamming');
      isSlamming = false;
    }, 1180);
  }

  /* Trigger when the visitor reaches the stamp stage near the contact section */
  if ('IntersectionObserver' in window && stage) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !hasAutoStamped) {
          hasAutoStamped = true;
          observer.disconnect();
          setTimeout(triggerStampSlam, 240);
        }
      });
    }, {
      threshold: 0.45
    });
    observer.observe(stage);
  }

  // Interactive re-stamp on click or keyboard
  stage.addEventListener('click', function () {
    triggerStampSlam();
  });

  stage.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerStampSlam();
    }
  });
}());

/* ── Print: ensure clean output ─────────────────────────────────────────── */
window.addEventListener('beforeprint', function () {
  document.querySelectorAll('.reveal').forEach(function (el) {
    el.classList.add('visible');
  });
});

/* ── Color Theme Toggle (Dark & Light Mode Engine) ───────────────────────── */
(function initThemeToggle() {
  var themeToggle = document.getElementById('theme-toggle');
  var mobileToggle = document.getElementById('theme-toggle-mobile');
  var mobilePill = document.getElementById('theme-mobile-pill');
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var transitionTimer = null;

  function getActiveTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function applyTheme(theme, persist) {
    if (persist) {
      // Add smooth transition class temporarily
      document.documentElement.classList.add('theme-transitioning');
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(function () {
        document.documentElement.classList.remove('theme-transitioning');
      }, 260);

      try {
        localStorage.setItem('pickle-theme', theme);
      } catch (e) {}
    }

    document.documentElement.setAttribute('data-theme', theme);

    var nextTheme = theme === 'dark' ? 'light' : 'dark';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', 'Switch to ' + nextTheme + ' mode');
      themeToggle.setAttribute('title', 'Switch to ' + nextTheme + ' mode');
    }

    if (mobilePill) {
      mobilePill.textContent = theme === 'dark' ? 'Dark' : 'Light';
    }

    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0e0d0b' : '#141210');
    }
  }

  // Ensure labels and pills match the currently active theme on load
  applyTheme(getActiveTheme(), false);

  function toggle() {
    var current = getActiveTheme();
    var next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggle);
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', toggle);
  }

  // Respond to OS-level dark/light preference changes if user hasn't explicitly set preference
  try {
    var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemThemeChange = function (e) {
      if (!localStorage.getItem('pickle-theme')) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    };
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', onSystemThemeChange);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(onSystemThemeChange);
    }
  } catch (e) {}
})();

