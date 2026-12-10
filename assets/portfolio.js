/* ==========================================================================
   Service conveyor — mechanics ported from pentest-services/index.html
   (initServiceWheel). Card size, padding and colours are untouched: this file
   only positions the existing .service-card elements inside #serviceWheel.
   Spacing between cards matches the old grid gap (22px).
   ========================================================================== */
(function () {
  var GRID_GAP = 22;   // px — same gap the .service-grid used
  var TILT = 12;       // deg of edge rotation at entry/exit
  var CYCLE_MS = 7500; // time for one card to cross a point
  var RY = 0;          // center-card dip below baseline (0 = flat)

  function initServiceWheel() {
    var wheel = document.getElementById('serviceWheel');
    if (!wheel) return;
    var cards = wheel.querySelectorAll('.service-card');
    if (cards.length < 2) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      wheel.classList.add('is-static');
      return;
    }

    wheel.classList.add('is-wheel');

    var count = cards.length;
    var travel = 0;
    var last = null;
    var paused = false;
    var dragging = false;
    var suppressClick = false;
    var S = 360;          // spacing between card centers, px
    var L = 0;            // loop length = count * S
    var SPEED = 0;        // px per ms
    var momentum = 0;     // px per ms from drag flicks
    var CW = 340;         // current card width, used for fade distances

    function layout() {
      var w = wheel.clientWidth || 640;

      // card width matches the old grid at desktop (3 across); on narrower
      // viewports it fits fewer cards so text stays readable
      var across = w >= 900 ? 3 : (w >= 560 ? 2 : 1.18);
      var gaps = Math.max(1, Math.round(across) - 1);
      var useW = Math.max(200, Math.floor((w - GRID_GAP * gaps) / across));

      wheel.style.setProperty('--card-w', useW + 'px');
      CW = useW;

      // uniform card height: measure the tallest card with height unlocked,
      // then lock every card to that height so the conveyor is consistent
      wheel.style.setProperty('--card-h', 'auto');
      var tallest = 0;
      for (var i = 0; i < count; i++) {
        var measure = cards[i].offsetHeight;
        if (measure > tallest) tallest = measure;
      }
      wheel.style.setProperty('--card-h', (tallest || 260) + 'px');

      // spacing matches the old grid gap exactly
      S = Math.round(useW + GRID_GAP);
      L = count * S;
      SPEED = S / CYCLE_MS;

      var half = 40;
      for (var i = 0; i < count; i++) {
        var h = cards[i].offsetHeight;
        if (h > 0 && h / 2 > half) half = h / 2;
      }
      var H = Math.round(half * 2 * 1.06 + RY + 24);
      wheel.style.setProperty('--wheel-top', (H - 12 - RY) + 'px');
      wheel.style.setProperty('--wheel-h', H + 'px');
    }

    function place() {
      var hw = (wheel.clientWidth || 640) / 2;
      // hold full opacity until a card is genuinely leaving the frame, so at
      // least one card is always fully readable (matters most at phone widths,
      // where a single card is wider than half the frame)
      var fadeStart = hw * 0.92;
      var fadeEnd = hw + CW * 0.75;

      for (var i = 0; i < count; i++) {
        var x = ((i * S + travel) % L + L) % L - L / 2;
        var ax = Math.abs(x);
        var t = 1 - Math.min(1, ax / (hw + 120));
        var dip = RY * t * t;
        var sc = 0.94 + 0.08 * t * t;
        var op = ax <= fadeStart ? 1 : Math.max(0, 1 - (ax - fadeStart) / (fadeEnd - fadeStart));
        var el = cards[i];
        var tilt = Math.max(-1, Math.min(1, x / hw)) * TILT;

        el.style.transform =
          'translate(-50%, -100%) translate(' + x.toFixed(1) + 'px, ' + dip.toFixed(1) + 'px) ' +
          'rotateY(' + tilt.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
        el.style.opacity = op.toFixed(3);
        el.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
        el.style.zIndex = String(10 + Math.round(t * 40));
        el.style.pointerEvents = op < 0.5 ? 'none' : 'auto';
      }
    }

    function tick(ts) {
      if (last === null) last = ts;
      var dt = Math.min(ts - last, 100);
      last = ts;
      if (!dragging) {
        if (Math.abs(momentum) > SPEED) {
          travel += momentum * dt;
          momentum *= Math.pow(0.94, dt / 16.7);
        } else {
          momentum = 0;
          if (!paused) travel -= SPEED * dt;   // drift right -> left
        }
        place();
      }
      window.requestAnimationFrame(tick);
    }

    var lastX = 0;
    wheel.addEventListener('pointerdown', function (e) {
      dragging = true;
      paused = true;
      lastX = e.clientX;
      momentum = 0;
      if (wheel.setPointerCapture) {
        try { wheel.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });

    wheel.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      lastX = e.clientX;
      if (dx !== 0) {
        travel += dx;
        momentum = Math.max(-1.5, Math.min(1.5, dx / 16));
        if (Math.abs(dx) > 1) suppressClick = true;
        place();
      }
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      var r = wheel.getBoundingClientRect();
      if (e && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
        paused = false;
      }
      window.setTimeout(function () { suppressClick = false; }, 0);
    }
    wheel.addEventListener('pointerup', endDrag);
    wheel.addEventListener('pointercancel', endDrag);

    wheel.addEventListener('click', function (e) {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    wheel.addEventListener('pointerenter', function () { paused = true; });
    wheel.addEventListener('pointerleave', function () { if (!dragging) paused = false; });
    wheel.addEventListener('focusin', function () { paused = true; });
    wheel.addEventListener('focusout', function () { paused = false; });

    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { layout(); place(); }, 120);
    });

    layout();
    place();
    window.requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServiceWheel);
  } else {
    initServiceWheel();
  }
})();
