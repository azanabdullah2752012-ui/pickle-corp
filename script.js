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
  var topBeam = document.getElementById('top-scroll-beam');
  var tracks = Array.from(document.querySelectorAll('[data-p="track"]'));
  var views = Array.from(document.querySelectorAll('[data-p="view"]'));
  var servicesSection = document.getElementById('services');
  var serviceItems = servicesSection ? Array.from(servicesSection.querySelectorAll('.service-item[data-service-idx]')) : [];
  var serviceActiveNum = document.getElementById('services-active-num');
  var serviceActiveName = document.getElementById('services-active-name');
  var lastScrollService = -1;
  var workSection = document.getElementById('work');
  var workCards = workSection ? Array.from(workSection.querySelectorAll('.work-deck-card')) : [];
  var workBgNum = document.getElementById('work-bg-num');
  var approachSection = document.getElementById('approach');
  var approachNodes = approachSection ? Array.from(approachSection.querySelectorAll('.approach-node')) : [];
  var approachSteps = approachSection ? Array.from(approachSection.querySelectorAll('.approach-step')) : [];
  var craftSection = document.getElementById('craft-reel');
  var craftCards = craftSection ? Array.from(craftSection.querySelectorAll('.craft-card[data-craft-idx]')) : [];
  var craftCounter = document.getElementById('craft-reel-counter');
  var lastScrollCraft = -1;
  var favourSection = document.getElementById('favour');
  var teamSection = document.getElementById('team');
  var contactSection = document.getElementById('contact');
  var includeItems = contactSection ? Array.from(contactSection.querySelectorAll('.cta-include-item')) : [];
  var lastScrollTeam = -1;
  var favourSteps = favourSection ? Array.from(favourSection.querySelectorAll('.favour-step')) : [];
  var favourCanvas = document.getElementById('favour-scrub-canvas');
  var favourPctEl = document.getElementById('favour-scrub-pct');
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
    if (favourPctEl) favourPctEl.textContent = Math.round(p * 100) + '%';
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssW = 1120;
    var cssH = 104;
    if (favourCanvas.width !== cssW * dpr || favourCanvas.height !== cssH * dpr) {
      favourCanvas.width = cssW * dpr;
      favourCanvas.height = cssH * dpr;
    }
    favourCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var w = cssW;
    var h = cssH;
    favourCtx.clearRect(0, 0, w, h);

    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var primaryNode = isDark ? '#ce8b45' : '#d4955b';
    var secondaryNode = isDark ? '#8e5f29' : '#9db079';
    var labels = ['01 · EXPLAIN', '02 · DISCUSS', '03 · AGREE', '04 · HANDOVER'];
    var padX = 90;
    var spanW = w - padX * 2;
    var cy = 46;

    // Base dashed track
    favourCtx.strokeStyle = 'rgba(252, 251, 250, 0.14)';
    favourCtx.lineWidth = 2;
    favourCtx.setLineDash([5, 6]);
    favourCtx.beginPath();
    favourCtx.moveTo(padX, cy);
    favourCtx.lineTo(w - padX, cy);
    favourCtx.stroke();
    favourCtx.setLineDash([]);

    // Active progress beam
    var beamX = padX + spanW * p;
    favourCtx.strokeStyle = primaryNode;
    favourCtx.lineWidth = 2.5;
    favourCtx.beginPath();
    favourCtx.moveTo(padX, cy);
    favourCtx.lineTo(beamX, cy);
    favourCtx.stroke();

    // 4 Station Nodes
    for (var i = 0; i < 4; i++) {
      var sx = padX + (spanW / 3) * i;
      var active = p >= 0.12 + i * 0.16;
      favourCtx.strokeStyle = active ? primaryNode : 'rgba(252, 251, 250, 0.25)';
      favourCtx.lineWidth = 2;
      favourCtx.beginPath();
      favourCtx.arc(sx, cy, active ? 13 : 9, 0, Math.PI * 2);
      favourCtx.stroke();

      favourCtx.fillStyle = active ? secondaryNode : 'rgba(252, 251, 250, 0.2)';
      favourCtx.beginPath();
      favourCtx.arc(sx, cy, 4.5, 0, Math.PI * 2);
      favourCtx.fill();

      favourCtx.fillStyle = active ? '#f7f1ea' : 'rgba(223, 210, 197, 0.55)';
      favourCtx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      favourCtx.textAlign = 'center';
      favourCtx.fillText(labels[i], sx, cy + 34);
    }
    favourCtx.textAlign = 'left';

    // Traveling glowing orb along beam
    favourCtx.fillStyle = '#fcfbfa';
    favourCtx.beginPath();
    favourCtx.arc(beamX, cy, 6, 0, Math.PI * 2);
    favourCtx.fill();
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
    if (topBeam) {
      var maxDocScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      topBeam.style.transform = 'scaleX(' + Math.max(0, Math.min(1, y / maxDocScroll)).toFixed(4) + ')';
    }

    for (var i = 0; i < trackMetrics.length; i++) {
      var t = trackMetrics[i];
      var tp = Math.max(0, Math.min(1, (y - t.top) / t.total));
      t.el.style.setProperty('--p', tp.toFixed(4));

      // Auto-advance Featured Systems active card & per-card 3D scroll focus
      if (t.el === workSection && window.innerWidth >= 900) {
        var focusFloat = tp * 3;
        for (var wc = 0; wc < workCards.length; wc++) {
          var dist = wc - focusFloat;
          workCards[wc].style.setProperty('--card-d', dist.toFixed(3));
          workCards[wc].style.setProperty('--card-abs', Math.min(1.5, Math.abs(dist)).toFixed(3));
        }
        var slideIdx = Math.min(3, Math.floor(tp * 4));
        if (slideIdx !== lastScrollSlide) {
          lastScrollSlide = slideIdx;
          if (workBgNum) workBgNum.textContent = '0' + (slideIdx + 1);
          if (typeof window.activateWorkSlide === 'function') {
            window.activateWorkSlide(String(slideIdx));
          }
        }
      }
      if (t.el === craftSection && craftCards.length) {
        var craftIdx = Math.min(3, Math.floor(tp * 4));
        if (craftIdx !== lastScrollCraft) {
          lastScrollCraft = craftIdx;
          for (var cc = 0; cc < craftCards.length; cc++) {
            craftCards[cc].classList.toggle('is-active', cc === craftIdx);
          }
          if (craftCounter) craftCounter.textContent = '0' + (craftIdx + 1) + ' / 04';
        }
      }
      // Favour System 1:1 pinned scroll sync (or in-view fallback on short/mobile screens)
      if (t.el === favourSection) {
        var fp = tp;
        if (window.innerWidth < 900 || vh < 780) {
          var fStart = t.top - vh * 0.25;
          var fEnd = t.top + 80;
          fp = Math.max(0, Math.min(1, (y - fStart) / Math.max(1, fEnd - fStart)));
          t.el.style.setProperty('--p', fp.toFixed(4));
        }
        drawFavourScrubFrame(fp);
        for (var f = 0; f < favourSteps.length; f++) {
          if (fp >= 0.12 + f * 0.22) {
            favourSteps[f].setAttribute('data-favour-on', 'true');
          } else {
            favourSteps[f].removeAttribute('data-favour-on');
          }
        }
      }
    }

    for (var j = 0; j < viewMetrics.length; j++) {
      var v = viewMetrics[j];
      var vp = Math.max(0, Math.min(1, (y + vh - v.top) / (vh + v.height)));
      v.el.style.setProperty('--p', vp.toFixed(4));

      if (v.el === servicesSection && serviceItems.length && !window.__serviceManualLock) {
        var sIdx = vp < 0.42 ? 0 : (vp < 0.62 ? 1 : 2);
        if (sIdx !== lastScrollService) {
          lastScrollService = sIdx;
          for (var si = 0; si < serviceItems.length; si++) {
            if (si === sIdx) {
              serviceItems[si].setAttribute('data-service-on', 'true');
            } else {
              serviceItems[si].removeAttribute('data-service-on');
            }
          }
          if (serviceActiveNum) serviceActiveNum.textContent = '00' + (sIdx + 1);
          if (serviceActiveName && serviceItems[sIdx]) {
            var st = serviceItems[sIdx].querySelector('.service-title');
            if (st) serviceActiveName.textContent = st.textContent.trim();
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
      if (v.el === teamSection && !window.__teamManualLock && typeof window.activateTeamMember === 'function') {
        var memberIdx = vp < 0.42 ? 0 : (vp < 0.62 ? 1 : 2);
        if (memberIdx !== lastScrollTeam) {
          lastScrollTeam = memberIdx;
          window.activateTeamMember(String(memberIdx));
        }
      }
      if (v.el === contactSection && includeItems.length) {
        for (var ci = 0; ci < includeItems.length; ci++) {
          if (vp >= 0.22 + ci * 0.08) {
            includeItems[ci].setAttribute('data-include-on', 'true');
          } else {
            includeItems[ci].removeAttribute('data-include-on');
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

/* ── Featured Systems Horizontal 3D Deck Showcase ────────────────────────── */
(function initWorkShowcase() {
  var workEl = document.getElementById('work');
  var cards = Array.from(document.querySelectorAll('.work-card[data-work-index]'));
  var jumpBtns = Array.from(document.querySelectorAll('.work-deck-btn[data-work-jump]'));
  if (!cards.length) return;

  function activate(idx) {
    cards.forEach(function (c) {
      c.classList.toggle('is-active', c.getAttribute('data-work-index') === idx);
    });
    jumpBtns.forEach(function (btn) {
      var isMatch = btn.getAttribute('data-work-jump') === idx;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
  }

  window.activateWorkSlide = activate;

  jumpBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = btn.getAttribute('data-work-jump');
      activate(idx);
      if (workEl && window.innerWidth >= 900) {
        var top = workEl.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
        var vh = window.innerHeight || 900;
        var total = Math.max(vh * 0.65, workEl.offsetHeight - vh);
        var stops = [0.02, 0.34, 0.66, 0.98];
        var targetP = stops[parseInt(idx, 10) || 0] || 0;
        window.scrollTo({ top: top + total * targetP, behavior: 'smooth' });
      } else if (cards[parseInt(idx, 10) || 0]) {
        cards[parseInt(idx, 10) || 0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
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
  var jumpBtns = Array.from(document.querySelectorAll('.team-spotlight-btn[data-team-jump]'));
  var railFillEl = document.getElementById('team-spotlight-rail-fill');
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
    jumpBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-team-jump') === idx);
    });
    if (railFillEl) {
      railFillEl.style.transform = 'scaleX(' + ((i + 1) / 3).toFixed(3) + ')';
    }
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

  window.activateTeamMember = activateMember;

  jumpBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.__teamManualLock = true;
      activateMember(btn.getAttribute('data-team-jump'));
    });
  });

  cards.forEach(function (card) {
    var idx = card.getAttribute('data-team-index');
    card.addEventListener('mouseenter', function () { window.__teamManualLock = true; activateMember(idx); });
    card.addEventListener('focusin', function () { window.__teamManualLock = true; activateMember(idx); });
    card.addEventListener('click', function () { window.__teamManualLock = true; activateMember(idx); });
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
      var rotX   = -dy * 1.2;  // subtle ±1.2deg
      var rotY   =  dx * 1.2;
      card.style.transform = 'perspective(600px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateZ(2px)';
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

/* ── Cursor-Tracking Card Sheen & Magnetic CTAs ──────────────────────────── */
(function initCursorCraft() {
  if (prefersReducedMotion) return;
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var sheenCards = document.querySelectorAll('.work-card, .craft-card, .team-card, .service-item, .approach-step, .favour-step');
  sheenCards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left).toFixed(1) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top).toFixed(1) + 'px');
    });
  });

  var magnets = document.querySelectorAll('.btn, .nav-cta');
  magnets.forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var dx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 4;
      var dy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 3;
      btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0)';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.transform = '';
    });
  });
}());

/* ── Contact Section Ambient 60fps Vector Constellation ──────────────────── */
(function initCtaAmbientCanvas() {
  var canvas = document.getElementById('cta-ambient-canvas');
  var section = document.getElementById('contact');
  if (!canvas || !section || prefersReducedMotion) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var nodes = [];
  var count = 28;
  var w = 0;
  var h = 0;
  var active = false;
  var rafId = null;
  var pointer = { x: -9999, y: -9999 };

  function resize() {
    var rect = section.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(320, rect.width);
    h = Math.max(320, rect.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!nodes.length) {
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          r: 1.5 + Math.random() * 1.6
        });
      }
    }
  }

  function step() {
    if (!active) { rafId = null; return; }
    ctx.clearRect(0, 0, w, h);
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var lineRgb = isDark ? '206, 139, 69' : '157, 176, 121';
    var nodeFill = isDark ? 'rgba(206, 139, 69, 0.52)' : 'rgba(212, 149, 91, 0.48)';

    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      var pdx = pointer.x - a.x;
      var pdy = pointer.y - a.y;
      var pdist = Math.hypot(pdx, pdy);
      if (pdist > 0 && pdist < 160) {
        a.x -= (pdx / pdist) * 0.35;
        a.y -= (pdy / pdist) * 0.35;
      }

      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j];
        var dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 170) {
          var alpha = (1 - dist / 170) * 0.34;
          ctx.strokeStyle = 'rgba(' + lineRgb + ', ' + alpha.toFixed(3) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = nodeFill;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(step);
  }

  section.addEventListener('mousemove', function (e) {
    var rect = section.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });
  section.addEventListener('mouseleave', function () {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        active = entry.isIntersecting;
        if (active && !rafId) {
          resize();
          rafId = window.requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.05 });
    obs.observe(section);
  } else {
    active = true;
    resize();
    rafId = window.requestAnimationFrame(step);
  }

  window.addEventListener('resize', function () {
    if (active) resize();
  }, { passive: true });
}());

/* ── Flashy Studio FX: Precision Reticle, Click Shockwaves & Tactile Synth ── */
(function initFlashyStudioFX() {
  if (prefersReducedMotion) return;

  // 1. Gesture-unlocked Web Audio micro-ticks
  var audioCtx = null;
  function playUiTick(kind) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = kind === 'chime' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(kind === 'chime' ? 540 : 680, now);
      osc.frequency.exponentialRampToValueAtTime(kind === 'chime' ? 810 : 320, now + 0.045);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } catch (e) {}
  }

  // 2. Click Shockwave Rings + Geometric Spark Burst
  document.addEventListener('pointerdown', function (e) {
    var wave = document.createElement('span');
    wave.className = 'click-shockwave';
    wave.style.left = e.clientX + 'px';
    wave.style.top = e.clientY + 'px';
    document.body.appendChild(wave);
    setTimeout(function () {
      if (wave.parentNode) wave.parentNode.removeChild(wave);
    }, 520);

    for (var sp = 0; sp < 6; sp++) {
      var spark = document.createElement('span');
      spark.className = 'click-spark';
      spark.style.left = e.clientX + 'px';
      spark.style.top = e.clientY + 'px';
      spark.style.setProperty('--spark-ang', (sp * 60 + (Math.random() * 18 - 9)).toFixed(1) + 'deg');
      document.body.appendChild(spark);
      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 400);
      })(spark);
    }

    var interactive = e.target && e.target.closest('button, a, [role="tab"], [data-work-index], [data-team-index]');
    if (interactive) {
      var isCta = interactive.classList.contains('btn') || interactive.classList.contains('nav-cta');
      playUiTick(isCta ? 'chime' : 'tick');
    }
  });

  // 3. Desktop Precision Cursor Reticle
  var reticle = document.getElementById('cursor-reticle');
  if (!reticle || !window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var rx = -100, ry = -100, tx = -100, ty = -100;
  var reticleRaf = null;
  function moveReticle() {
    rx += (tx - rx) * 0.22;
    ry += (ty - ry) * 0.22;
    reticle.style.transform = 'translate3d(' + rx.toFixed(1) + 'px, ' + ry.toFixed(1) + 'px, 0)';
    if (Math.abs(tx - rx) > 0.2 || Math.abs(ty - ry) > 0.2) {
      reticleRaf = window.requestAnimationFrame(moveReticle);
    } else {
      reticleRaf = null;
    }
  }

  window.addEventListener('mousemove', function (e) {
    tx = e.clientX;
    ty = e.clientY;
    reticle.classList.add('is-visible');
    var hoverEl = e.target && e.target.closest('a, button, [role="tab"], .work-deck-card, .team-card');
    reticle.classList.toggle('is-hovering', !!hoverEl);
    if (!reticleRaf) reticleRaf = window.requestAnimationFrame(moveReticle);
  }, { passive: true });

  window.addEventListener('mousedown', function () { reticle.classList.add('is-clicking'); });
  window.addEventListener('mouseup', function () { reticle.classList.remove('is-clicking'); });
  document.addEventListener('mouseleave', function () { reticle.classList.remove('is-visible'); });
}());

/* ── Hero Ambient Architectural Coordinate Canvas ────────────────────────── */
(function initHeroAmbientCanvas() {
  var canvas = document.getElementById('hero-ambient-canvas');
  var hero = document.querySelector('.hero');
  if (!canvas || !hero || prefersReducedMotion) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var w = 0;
  var h = 0;
  var active = false;
  var rafId = null;
  var pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  var heroNodes = [];
  var marks = [
    { rx: 0.14, ry: 0.24, r: 18, speed: 0.55 },
    { rx: 0.84, ry: 0.22, r: 26, speed: -0.45 },
    { rx: 0.78, ry: 0.72, r: 16, speed: 0.65 },
    { rx: 0.22, ry: 0.76, r: 22, speed: -0.55 }
  ];

  function resize() {
    var stage = canvas.parentElement;
    if (!stage) return;
    var rect = stage.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(320, rect.width);
    h = Math.max(320, rect.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!heroNodes.length) {
      for (var n = 0; n < 26; n++) {
        heroNodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.52,
          vy: (Math.random() - 0.5) * 0.52,
          r: 1.6 + Math.random() * 1.8
        });
      }
    }
  }

  function step(now) {
    if (!active) { rafId = null; return; }
    pointer.x += (pointer.tx - pointer.x) * 0.1;
    pointer.y += (pointer.ty - pointer.y) * 0.1;
    // 3D-Scroll-Animation Lerped Progress (0.12 smoothing) + Exploded 3D Octahedron
    var targetP = parseFloat(hero.style.getPropertyValue('--p') || '0') || 0;
    if (typeof hero._lerpP !== 'number') hero._lerpP = targetP;
    hero._lerpP += (targetP - hero._lerpP) * 0.12;
    var p = hero._lerpP;
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var lineColor = isDark ? 'rgba(206, 139, 69, 0.22)' : 'rgba(101, 109, 74, 0.2)';
    var accentColor = isDark ? 'rgba(206, 139, 69, 0.42)' : 'rgba(142, 95, 41, 0.34)';
    var px = pointer.x * w;
    var py = pointer.y * h;

    ctx.clearRect(0, 0, w, h);

    // Interactive particle vector constellation + scroll velocity energy + pointer halo
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(px, py, 22 + Math.sin((now || 0) * 0.004) * 4, 0, Math.PI * 2);
    ctx.stroke();

    var velBoost = Math.min(2.6, Math.abs(parseFloat(document.documentElement.style.getPropertyValue('--scroll-vel') || '0')) * 0.14);
    for (var hi = 0; hi < heroNodes.length; hi++) {
      var a = heroNodes[hi];
      a.x += a.vx * (1 + p * 1.4 + velBoost);
      a.y += a.vy * (1 + p * 1.4 + velBoost);
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      var pdx = px - a.x;
      var pdy = py - a.y;
      var pdist = Math.hypot(pdx, pdy);
      if (pdist > 0 && pdist < 180) {
        a.x -= (pdx / pdist) * 0.65;
        a.y -= (pdy / pdist) * 0.65;
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(a.x, a.y);
        ctx.stroke();
      }

      for (var hj = hi + 1; hj < heroNodes.length; hj++) {
        var b = heroNodes[hj];
        var dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 175) {
          var alpha = (1 - dist / 175) * 0.34;
          ctx.strokeStyle = isDark ? 'rgba(206, 139, 69, ' + alpha.toFixed(3) + ')' : 'rgba(101, 109, 74, ' + alpha.toFixed(3) + ')';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Parallaxed crosshair guide lines
    var gx = w * (0.28 + (pointer.x - 0.5) * 0.04 + p * 0.08);
    var gy = h * (0.42 + (pointer.y - 0.5) * 0.04 - p * 0.06);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 8]);
    ctx.beginPath();
    ctx.moveTo(gx, 24);
    ctx.lineTo(gx, h - 24);
    ctx.moveTo(24, gy);
    ctx.lineTo(w - 24, gy);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rotating architectural reticles + scroll-expanding orbital radar rings + MASSIVE 3D wireframe octahedron
    var t = (now || 0) * 0.001;
    var ox = w * 0.74 + (pointer.x - 0.5) * 44;
    var oy = h * 0.42 + (pointer.y - 0.5) * 32;
    var oR = Math.min(w, h) * (0.24 + p * 0.12);
    var angY = t * 0.65 + (pointer.x - 0.5) * 1.4 + p * 2.2;
    var angX = t * 0.42 + (pointer.y - 0.5) * 1.1;
    var verts = [
      [0, -1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, 1, 0]
    ];
    var edges = [
      [0,1],[0,2],[0,3],[0,4],[5,1],[5,2],[5,3],[5,4],[1,2],[2,3],[3,4],[4,1]
    ];
    var proj = verts.map(function (v) {
      var x1 = v[0] * Math.cos(angY) - v[2] * Math.sin(angY);
      var z1 = v[0] * Math.sin(angY) + v[2] * Math.cos(angY);
      var y2 = v[1] * Math.cos(angX) - z1 * Math.sin(angX);
      var z2 = v[1] * Math.sin(angX) + z1 * Math.cos(angX);
      var s = 2.6 / (2.6 - z2 * 0.6);
      return [ox + x1 * oR * s, oy + y2 * oR * s];
    });
    ctx.strokeStyle = isDark ? 'rgba(206, 139, 69, 0.78)' : 'rgba(74, 54, 35, 0.65)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var ei = 0; ei < edges.length; ei++) {
      var p1 = proj[edges[ei][0]];
      var p2 = proj[edges[ei][1]];
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
    }
    ctx.stroke();
    ctx.fillStyle = isDark ? '#ce8b45' : '#4A3623';
    for (var vi = 0; vi < proj.length; vi++) {
      ctx.beginPath();
      ctx.arc(proj[vi][0], proj[vi][1], 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3 Orbiting Satellites around the 3D Octahedron
    for (var si = 0; si < 3; si++) {
      var sAng = t * (1.1 + si * 0.35) + si * 2.094;
      var sx = ox + Math.cos(sAng) * oR * (1.45 + si * 0.2);
      var sy = oy + Math.sin(sAng * 1.15) * oR * 0.72;
      ctx.beginPath();
      ctx.arc(sx, sy, 4 - si * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    var orbitR1 = Math.min(w, h) * (0.18 + p * 0.14);
    var orbitR2 = Math.min(w, h) * (0.28 + p * 0.22);
    ctx.strokeStyle = isDark ? 'rgba(206, 139, 69, 0.16)' : 'rgba(101, 109, 74, 0.14)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(gx, gy, orbitR1, t * 0.45, t * 0.45 + Math.PI * 1.15);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(gx, gy, orbitR2, -t * 0.32, -t * 0.32 + Math.PI * 0.85);
    ctx.stroke();

    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      var mx = w * m.rx + (pointer.x - 0.5) * 18 * (i % 2 === 0 ? 1 : -1);
      var my = h * m.ry + (pointer.y - 0.5) * 14 - p * 26 * (i % 2 === 0 ? 1 : -1);
      var ang = t * m.speed + p * Math.PI * 1.5;

      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, ang, ang + Math.PI * 1.2);
      ctx.stroke();

      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(mx, my, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(step);
  }

  hero.addEventListener('mousemove', function (e) {
    var rect = hero.getBoundingClientRect();
    pointer.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    pointer.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
  });

  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        active = entry.isIntersecting;
        if (active && !rafId) {
          resize();
          rafId = window.requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.02 });
    obs.observe(hero);
  } else {
    active = true;
    resize();
    rafId = window.requestAnimationFrame(step);
  }

  window.addEventListener('resize', function () {
    if (active) resize();
  }, { passive: true });
}());

/* ── Flashy Studio FX: Precision Reticle, Click Shockwaves & Tactile Synth ── */
(function initFlashyStudioFX() {
  if (prefersReducedMotion) return;

  // 1. Gesture-unlocked Web Audio micro-ticks
  var audioCtx = null;
  function playUiTick(kind) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = kind === 'chime' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(kind === 'chime' ? 540 : 680, now);
      osc.frequency.exponentialRampToValueAtTime(kind === 'chime' ? 810 : 320, now + 0.045);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } catch (e) {}
  }

  // 2. Click Shockwave Rings + Geometric Spark Burst
  document.addEventListener('pointerdown', function (e) {
    var wave = document.createElement('span');
    wave.className = 'click-shockwave';
    wave.style.left = e.clientX + 'px';
    wave.style.top = e.clientY + 'px';
    document.body.appendChild(wave);
    setTimeout(function () {
      if (wave.parentNode) wave.parentNode.removeChild(wave);
    }, 520);

    for (var sp = 0; sp < 6; sp++) {
      var spark = document.createElement('span');
      spark.className = 'click-spark';
      spark.style.left = e.clientX + 'px';
      spark.style.top = e.clientY + 'px';
      spark.style.setProperty('--spark-ang', (sp * 60 + (Math.random() * 18 - 9)).toFixed(1) + 'deg');
      document.body.appendChild(spark);
      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 400);
      })(spark);
    }

    var interactive = e.target && e.target.closest('button, a, [role="tab"], [data-work-index], [data-team-index]');
    if (interactive) {
      var isCta = interactive.classList.contains('btn') || interactive.classList.contains('nav-cta');
      playUiTick(isCta ? 'chime' : 'tick');
    }
  });

  // 3. Desktop Precision Cursor Reticle
  var reticle = document.getElementById('cursor-reticle');
  if (!reticle || !window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var rx = -100, ry = -100, tx = -100, ty = -100;
  var reticleRaf = null;
  function moveReticle() {
    rx += (tx - rx) * 0.22;
    ry += (ty - ry) * 0.22;
    reticle.style.transform = 'translate3d(' + rx.toFixed(1) + 'px, ' + ry.toFixed(1) + 'px, 0)';
    if (Math.abs(tx - rx) > 0.2 || Math.abs(ty - ry) > 0.2) {
      reticleRaf = window.requestAnimationFrame(moveReticle);
    } else {
      reticleRaf = null;
    }
  }

  window.addEventListener('mousemove', function (e) {
    tx = e.clientX;
    ty = e.clientY;
    reticle.classList.add('is-visible');
    var hoverEl = e.target && e.target.closest('a, button, [role="tab"], .work-deck-card, .team-card');
    reticle.classList.toggle('is-hovering', !!hoverEl);
    if (!reticleRaf) reticleRaf = window.requestAnimationFrame(moveReticle);
  }, { passive: true });

  window.addEventListener('mousedown', function () { reticle.classList.add('is-clicking'); });
  window.addEventListener('mouseup', function () { reticle.classList.remove('is-clicking'); });
  document.addEventListener('mouseleave', function () { reticle.classList.remove('is-visible'); });
}());

/* ── Contact Launchpad Interactive Controls (Copy Email & Brief Checklist) ── */
(function initContactLaunchpad() {
  var copyBtn = document.getElementById('cta-copy-email');
  var copyLabel = document.getElementById('cta-copy-label');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'pickle.corp.studio@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(function () {});
      }
      copyLabel.textContent = 'Copied!';
      setTimeout(function () {
        copyLabel.textContent = 'Copy email';
      }, 2000);
    });
  }

  var checkBtns = Array.from(document.querySelectorAll('.cta-check-btn'));
  var counterEl = document.getElementById('cta-include-counter');
  var typePills = Array.from(document.querySelectorAll('.cta-type-pill[data-project-type]'));
  var emailBtn = document.getElementById('cta-email-btn');
  var selectedType = 'Website';

  function updateMailtoHref() {
    if (!emailBtn) return;
    var subject = encodeURIComponent(selectedType + ' Project Idea for Pickle Corp');
    var body = encodeURIComponent(
      'Hi Pickle Corp,\n\nProject type: ' + selectedType +
      '\n\nHere\'s what I\'m building:\n\nWho it\'s for:\n\nThe favour I have in mind:\n'
    );
    emailBtn.setAttribute('href', 'mailto:pickle.corp.studio@gmail.com?subject=' + subject + '&body=' + body);
  }

  if (typePills.length) {
    typePills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        selectedType = pill.getAttribute('data-project-type') || 'Website';
        typePills.forEach(function (p) {
          p.classList.toggle('is-active', p === pill);
        });
        updateMailtoHref();
      });
    });
  }

  if (checkBtns.length) {
    checkBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', next ? 'true' : 'false');
        var checked = checkBtns.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length;
        if (counterEl) {
          counterEl.textContent = checked === checkBtns.length ? '4 / 4 ready!' : (checked + ' / ' + checkBtns.length + ' checked');
        }
      });
    });
  }
}());

/* ── Magnetic Buttons & 3D Specular Card Tilt ─────────────────────────────── */
(function initInteractivePhysics() {
  if (prefersReducedMotion) return;
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  // 1. Magnetic pull on primary/outline CTAs (max ±3px)
  var magTargets = document.querySelectorAll('.btn-primary, .btn-outline, .btn-cream, .btn-outline-cream, .nav-cta');
  magTargets.forEach(function (el) {
    var cx = 0, cy = 0, tx = 0, ty = 0, raf = null;
    function step() {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      el.style.transform = 'translate3d(' + cx.toFixed(2) + 'px, ' + cy.toFixed(2) + 'px, 0)';
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(step);
      } else {
        raf = null;
        if (tx === 0 && ty === 0) el.style.transform = '';
      }
    }
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      tx = Math.max(-3, Math.min(3, (e.clientX - (r.left + r.width * 0.5)) * 0.1));
      ty = Math.max(-3, Math.min(3, (e.clientY - (r.top + r.height * 0.5)) * 0.1));
      if (!raf) raf = requestAnimationFrame(step);
    });
    el.addEventListener('mouseleave', function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(step);
    });
  });

  // 2. 3D Card Tilt + Specular Sheen on Spotlight, Launchpad & Grid Cards
  var tiltCards = document.querySelectorAll('.team-spotlight, .cta-what-to-include, .standard-card, .clientele-card, .lab-card');
  tiltCards.forEach(function (card) {
    var isGridCard = card.classList.contains('standard-card') || card.classList.contains('clientele-card') || card.classList.contains('lab-card');
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var nx = (e.clientX - r.left) / Math.max(1, r.width);
      var ny = (e.clientY - r.top) / Math.max(1, r.height);
      card.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
      card.style.setProperty('--tilt-on', '1');
      if (!isGridCard) {
        var rx = (0.5 - ny) * 2.5;
        var ry = (nx - 0.5) * 2.5;
        card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      }
    });
    card.addEventListener('mouseleave', function () {
      card.style.setProperty('--tilt-on', '0');
      if (!isGridCard) card.style.transform = '';
    });
  });
}());

/* ── Build Complexity Matrix, Live Telemetry HUD & Command Palette (⌘K) ───── */
(function initComplexStudioSystems() {
  // 1. Build Complexity Matrix
  var motionVal = 2;
  var stackVal = 2;
  var tierBadge = document.getElementById('scope-tier-badge');
  var stackOut = document.getElementById('scope-stack-out');
  var favourOut = document.getElementById('scope-favour-out');
  var motionLabels = { 1: 'Clean CSS', 2: '60fps Canvas', 3: 'Full Scroll-Scrub' };
  var stackLabels = { 1: 'Single Page', 2: 'Multi-View', 3: 'Web Crypto (AES-256)' };
  var favourTiers = {
    2: 'Tier 01 · Sprint — Favour: Credit + Feedback',
    3: 'Tier 02 · Flagship — Favour: Sponsor Mark + Feedback',
    4: 'Tier 02 · Flagship — Favour: Sponsor Mark + Network Intro',
    5: 'Tier 03 · Heavyweight — Favour: Co-Launch + Deep Collaboration',
    6: 'Tier 04 · Custom Engine — Favour: Full Partnership Trade'
  };

  function updateScopeMatrix() {
    var total = motionVal + stackVal;
    if (tierBadge) tierBadge.textContent = (favourTiers[total] || favourTiers[4]).split(' — ')[0];
    if (stackOut) stackOut.textContent = 'HTML5 · ' + motionLabels[motionVal] + ' · ' + stackLabels[stackVal];
    if (favourOut) favourOut.textContent = (favourTiers[total] || favourTiers[4]).split(' — ')[1];
  }

  document.querySelectorAll('.scope-pills[data-scope-group]').forEach(function (group) {
    var kind = group.getAttribute('data-scope-group');
    group.querySelectorAll('.scope-pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        group.querySelectorAll('.scope-pill').forEach(function (p) { p.classList.remove('is-active'); });
        pill.classList.add('is-active');
        var v = parseInt(pill.getAttribute('data-scope-val') || '2', 10);
        if (kind === 'motion') motionVal = v;
        if (kind === 'stack') stackVal = v;
        updateScopeMatrix();
      });
    });
  });

  // 2. Live FPS & Scroll % Telemetry HUD (throttled DOM updates)
  var hudFps = document.getElementById('hud-fps');
  var hudPct = document.getElementById('hud-pct');
  if (hudFps && hudPct && !prefersReducedMotion) {
    var frames = 0;
    var lastFpsTime = performance.now();
    function tickHud(now) {
      frames++;
      if (now - lastFpsTime >= 600) {
        var fps = Math.min(120, Math.round((frames * 1000) / (now - lastFpsTime)));
        hudFps.textContent = fps + ' FPS';
        frames = 0;
        lastFpsTime = now;
      }
      requestAnimationFrame(tickHud);
    }
    requestAnimationFrame(tickHud);
    window.addEventListener('scroll', function () {
      var maxS = Math.max(1, document.documentElement.scrollHeight - (window.innerHeight || 900));
      var pct = Math.round(Math.max(0, Math.min(1, (window.scrollY || 0) / maxS)) * 100);
      hudPct.textContent = pct + '%';
    }, { passive: true });
  }

  // 3. Command Palette (⌘K / Ctrl+K)
  var palette = document.getElementById('cmd-palette');
  var backdrop = document.getElementById('cmd-backdrop');
  var cmdInput = document.getElementById('cmd-input');
  var hudCmdBtn = document.getElementById('hud-cmd-btn');
  var cmdItems = palette ? Array.from(palette.querySelectorAll('.cmd-item')) : [];

  function openPalette() {
    if (!palette) return;
    palette.hidden = false;
    if (cmdInput) { cmdInput.value = ''; cmdInput.focus(); }
    cmdItems.forEach(function (it) { it.style.display = ''; });
  }
  function closePalette() {
    if (palette) palette.hidden = true;
  }

  if (hudCmdBtn) hudCmdBtn.addEventListener('click', openPalette);
  if (backdrop) backdrop.addEventListener('click', closePalette);
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette && palette.hidden) openPalette(); else closePalette();
    } else if (e.key === 'Escape' && palette && !palette.hidden) {
      closePalette();
    }
  });
  if (cmdInput) {
    cmdInput.addEventListener('input', function () {
      var q = cmdInput.value.trim().toLowerCase();
      cmdItems.forEach(function (it) {
        it.style.display = it.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
      });
    });
  }
  cmdItems.forEach(function (it) {
    it.addEventListener('click', function () {
      var href = it.getAttribute('data-cmd-href');
      var action = it.getAttribute('data-cmd-action');
      closePalette();
      if (href) {
        var target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      } else if (action === 'theme') {
        var toggle = document.getElementById('theme-toggle');
        if (toggle) toggle.click();
      } else if (action === 'copy') {
        var copyBtn = document.getElementById('cta-copy-email');
        if (copyBtn) copyBtn.click();
      }
    });
  });

  // 4. Rules of Engagement Accordion (#rules)
  document.querySelectorAll('.rule-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      var body = btn.nextElementSibling;
      if (body) body.hidden = expanded;
    });
  });
}());

