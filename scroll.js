(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  document.querySelectorAll('[data-words]').forEach(function (el) {
    var html = el.innerHTML;
    el.innerHTML = html.replace(/(<em>[\s\S]*?<\/em>)|([^<\s]+)/g, function (m, em, word) {
      if (em) return '<span class="w">' + em + '</span>';
      return '<span class="w">' + word + '</span>';
    });
  });

  document.querySelectorAll('.service').forEach(function (el, i) {
    el.setAttribute('data-r', '');
    el.style.transitionDelay = i * 90 + 'ms';
  });
  document.querySelectorAll('.grove-note p').forEach(function (el, i) {
    el.setAttribute('data-r', '');
    el.style.transitionDelay = i * 80 + 'ms';
  });
  document.querySelectorAll('.lane').forEach(function (el, i) {
    el.setAttribute('data-r', '');
    el.style.transitionDelay = i * 80 + 'ms';
  });
  document.querySelectorAll('.steps li, .faq-list details, .stats li').forEach(function (el, i) {
    el.setAttribute('data-r', '');
    el.style.transitionDelay = (i % 3) * 70 + 'ms';
  });

  if (reduce) {
    document.querySelectorAll('[data-r]').forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('[data-words] .w').forEach(function (w) { w.classList.add('on'); });
    return;
  }

  document.querySelectorAll('.shot').forEach(function (shot) {
    shot.addEventListener('pointermove', function (e) {
      var r = shot.getBoundingClientRect();
      shot.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 5 + 'deg');
      shot.style.setProperty('--rx', ((e.clientY - r.top) / r.height - 0.5) * -4 + 'deg');
    });
    shot.addEventListener('pointerleave', function () {
      shot.style.setProperty('--ry', '0deg');
      shot.style.setProperty('--rx', '0deg');
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-r]').forEach(function (el) { io.observe(el); });
  document.querySelectorAll('[data-words]').forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.86) {
      el.querySelectorAll('.w').forEach(function (w) { w.classList.add('on'); });
    }
  });

  var hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener('pointerleave', function () {
      hero.style.removeProperty('--mx');
      hero.style.removeProperty('--my');
    });
  }
  var sticks = document.querySelectorAll('[data-stick]');
  var pars = document.querySelectorAll('[data-par], .card, .piece');
  var words = document.querySelectorAll('[data-words]');
  var tickers = document.querySelectorAll('[data-ticker]');
  var sections = document.querySelectorAll('.marquee, .about, .stats, .line, .piece, .services, .lanes, .approach, .storm, .names, .grove, .faq, .rules, .scope, .close, .foot, .band:not(#work)');
  var names = document.querySelector('.names-track');
  var raf = 0;
  var tick = 0;
  var lastY = window.scrollY;
  var lastT = performance.now();
  var tickerHalf = [];
  function measureTickers() {
    tickerHalf = [];
    tickers.forEach(function (el) {
      var track = el.querySelector('.track');
      tickerHalf.push(track ? track.scrollWidth / 2 : 0);
    });
  }
  measureTickers();

  function frame() {
    raf = 0;
    var y = window.scrollY;
    var vh = window.innerHeight;
    var now = performance.now();
    var dy = Math.abs(y - lastY);
    var dt = Math.max(16, now - lastT);
    var vy = clamp((y - lastY) / dt, -1.2, 1.2);
    var max = document.documentElement.scrollHeight - vh;
    document.documentElement.style.setProperty('--vy', vy.toFixed(3));
    document.documentElement.style.setProperty('--sp', max > 0 ? clamp(y / max, 0, 1).toFixed(4) : '0');
    lastY = y;
    lastT = now;
    tick += dy * 0.35 + dt * 0.04;
    tickers.forEach(function (el, i) {
      var half = tickerHalf[i];
      if (!half) return;
      el.style.setProperty('--tick', String(tick % half));
    });
    if (hero) {
      var hp = clamp(y / hero.clientHeight, 0, 1);
      hero.style.setProperty('--hp', hp.toFixed(4));
    }
    sticks.forEach(function (el) {
      if (el === hero) return;
      var next = el.nextElementSibling;
      if (!next) return;
      var cov = clamp(1 - next.getBoundingClientRect().top / vh, 0, 1);
      el.style.setProperty('--cov', cov.toFixed(4));
    });
    pars.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      el.style.setProperty('--p', clamp(p, -1, 1).toFixed(4));
    });
    if (names) {
      var nr = names.parentElement.getBoundingClientRect();
      var np = clamp((vh - nr.top) / (vh + nr.height), 0, 1);
      names.style.setProperty('--np', np.toFixed(4));
    }
    var grove = document.querySelector('.grove');
    if (grove) {
      var people = grove.querySelectorAll('.person');
      var gr = grove.getBoundingClientRect();
      var t = clamp((vh * 0.62 - gr.top) / Math.max(1, gr.height - vh * 0.3), 0, 0.999);
      var open = Math.floor(t * people.length);
      people.forEach(function (el, i) { el.classList.toggle('is-open', i === open); });
    }
    if (dy > 1.2) {
      document.body.setAttribute('data-scrolling', '');
      window.clearTimeout(scrollMark);
      scrollMark = window.setTimeout(function () {
        document.body.removeAttribute('data-scrolling');
      }, 140);
    }
    words.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < 0) {
        el.querySelectorAll('.w').forEach(function (node) { node.classList.add('on'); });
        return;
      }
      var progress = clamp((vh * 0.86 - top) / (vh * 0.42), 0, 1);
      var nodes = el.querySelectorAll('.w');
      var lit = Math.round(progress * nodes.length);
      nodes.forEach(function (node, i) { node.classList.toggle('on', i < lit); });
    });
  }

  function ask() { if (!raf) raf = requestAnimationFrame(frame); }
  ask();
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', function () { measureTickers(); ask(); });

  var target = window.scrollY;
  var current = window.scrollY;
  var gliding = false;
  var latched = -1;
  var dir = 1;
  var snapTimer = 0;
  var scrollMark = 0;
  var lastWheel = 0;
  window.__pickleScrollTo = function (y) {
    current = y;
    target = y;
    window.scrollTo(0, y);
    ask();
  };

  function maxScroll() { return document.documentElement.scrollHeight - window.innerHeight; }

  function glide() {
    current += (target - current) * 0.5;
    if (Math.abs(target - current) < 0.5) { current = target; gliding = false; }
    window.scrollTo(0, current);
    ask();
    if (gliding) requestAnimationFrame(glide);
  }

  function docTop(el) { return el.getBoundingClientRect().top + window.scrollY; }
  function docBottom(el) { return el.getBoundingClientRect().bottom + window.scrollY; }
  function sectionAt(y) {
    var here = null;
    sections.forEach(function (el) {
      if (docTop(el) <= y + 12) here = el;
    });
    return here;
  }
  function nextPiece(from) {
    var best = Infinity;
    document.querySelectorAll('.piece').forEach(function (el) {
      var top = docTop(el);
      if (top > from + 28 && top < best) best = top;
    });
    return best;
  }

  function snap() {
    if (gliding) { snapTimer = window.setTimeout(snap, 120); return; }
    var y = window.scrollY;
    if (y >= maxScroll() - 4) return;
    if (dir > 0) {
      var here = sectionAt(y);
      if (here && docBottom(here) > y + window.innerHeight + 40) return;
    }
    var best = y;
    var dist = vhNear();
    sections.forEach(function (el) {
      var top = el.getBoundingClientRect().top + window.scrollY;
      var d = Math.abs(top - y);
      if ((top - y) * dir < 0) return;
      if (d < dist && d > 8) { dist = d; best = top; }
    });
    if (best === y) return;
    current = y;
    target = clamp(best, 0, maxScroll());
    gliding = true;
    requestAnimationFrame(glide);
  }

  function vhNear() { return window.innerHeight * 0.22; }

  window.addEventListener('wheel', function (e) {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (document.body.style.overflow === 'hidden') return;
    dir = e.deltaY > 0 ? 1 : -1;
    var unit = e.deltaMode === 1 ? 48 : e.deltaMode === 2 ? window.innerHeight : 1;
    e.preventDefault();
    var now = performance.now();
    var burst = now - lastWheel < 80;
    lastWheel = now;
    if (!gliding) current = window.scrollY;
    if (!burst) latched = -1;
    if (!gliding && latched < 0) target = window.scrollY;
    var step = Math.min(Math.abs(e.deltaY) * unit, window.innerHeight * 0.9) * dir;
    if (dir < 0) {
      latched = -1;
      target = clamp(target + step, 0, maxScroll());
    } else if (burst && latched > window.scrollY + 8) {
      target = latched;
    } else {
      var origin = latched > -1 ? latched : target;
      var next = target + step;
      var stop = nextPiece(origin);
      if (stop < Infinity && next > stop) { next = stop; latched = stop; }
      target = clamp(next, 0, maxScroll());
    }
    window.clearTimeout(snapTimer);
    snapTimer = window.setTimeout(snap, 140);
    if (!gliding) { gliding = true; requestAnimationFrame(glide); }
  }, { passive: false });
})();
