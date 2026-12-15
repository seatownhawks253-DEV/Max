/* =====================================================================
   Christmas & New Year 2027 — Page behavior (vanilla JavaScript)
   Edit dates and messages in js/config.js.
   ===================================================================== */
(function () {
  "use strict";

  var CONFIG = window.HOLIDAY_CONFIG;
  var TZ = CONFIG.timeZone || "America/Los_Angeles";
  var root = document.documentElement;

  /* ------------------------------------------------------------------
     Time helpers (Pacific Time)
     ------------------------------------------------------------------ */
  var partsFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  });

  function tzParts(ms) {
    var p = {};
    partsFormatter.formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second };
  }

  /* Convert a Pacific wall-clock time to a UTC timestamp. */
  function pacificToUtc(y, m, d, h, mi) {
    var wanted = Date.UTC(y, m - 1, d, h || 0, mi || 0);
    var guess = wanted;
    for (var i = 0; i < 3; i++) {
      var p = tzParts(guess);
      var shown = Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s);
      var diff = shown - wanted;
      if (diff === 0) break;
      guess -= diff;
    }
    return guess;
  }

  function parseISO(iso) {
    var a = iso.split("-");
    return { y: +a[0], m: +a[1], d: +a[2] };
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function isoFrom(y, m, d) { return y + "-" + pad(m) + "-" + pad(d); }
  function addDays(iso, n) {
    var p = parseISO(iso);
    var dt = new Date(Date.UTC(p.y, p.m - 1, p.d + n));
    return isoFrom(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
  }
  function weekday(iso) {
    var p = parseISO(iso);
    return new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  }

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function longDate(iso) {
    var p = parseISO(iso);
    return DAYS[weekday(iso)] + ", " + MONTHS[p.m - 1] + " " + p.d + ", " + p.y;
  }

  /* Optional testing override: ?now=2026-12-25T00:00:05 (Pacific Time) */
  var clockOffset = 0;
  (function () {
    var q = new URLSearchParams(window.location.search).get("now");
    if (!q) return;
    var m = q.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (!m) return;
    var target = pacificToUtc(+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0)) + (+(m[6] || 0)) * 1000;
    clockOffset = target - Date.now();
  })();

  function now() { return Date.now() + clockOffset; }
  function todayISO() { var p = tzParts(now()); return isoFrom(p.y, p.m, p.d); }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ------------------------------------------------------------------
     Animation preference
     ------------------------------------------------------------------ */
  var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function motionOn() { return !root.classList.contains("motion-off"); }
  var motionListeners = [];
  function onMotionChange(fn) { motionListeners.push(fn); }

  function setMotion(on, save) {
    root.classList.toggle("motion-off", !on);
    var btn = document.getElementById("motion-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.querySelector(".motion-text").textContent = on ? "Animations On" : "Animations Off";
      btn.querySelector(".motion-icon").textContent = on ? "✨" : "⏸";
    }
    if (save) { try { localStorage.setItem("holiday-motion", on ? "on" : "off"); } catch (e) {} }
    motionListeners.forEach(function (fn) { fn(on); });
  }

  function initMotionToggle() {
    var btn = document.getElementById("motion-toggle");
    btn.setAttribute("aria-label", "Animations");
    btn.addEventListener("click", function () { setMotion(!motionOn(), true); });
    if (reduceQuery && reduceQuery.addEventListener) {
      reduceQuery.addEventListener("change", function (e) {
        var saved = null;
        try { saved = localStorage.getItem("holiday-motion"); } catch (err) {}
        if (saved === null) setMotion(!e.matches, false);
      });
    }
  }

  /* ------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------ */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("nav-menu");
    function close() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".visually-hidden").textContent = "Open menu";
    }
    toggle.addEventListener("click", function () {
      var open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector(".visually-hidden").textContent = open ? "Close menu" : "Open menu";
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav")) close();
    });
  }

  /* ------------------------------------------------------------------
     Christmas lights across the top
     ------------------------------------------------------------------ */
  function initLights() {
    var strand = document.getElementById("lights-strand");
    var colors = ["red", "gold", "green", "white", "blue"];
    function build() {
      var count = Math.max(10, Math.min(48, Math.round(window.innerWidth / 42)));
      if (strand.children.length === count) return;
      var html = "";
      for (var i = 0; i < count; i++) {
        var delay = ((i % 5) * 0.32 + (i % 2) * 0.8).toFixed(2);
        html += '<li><span class="bulb bulb--' + colors[i % colors.length] + '" style="--delay:-' + delay + 's"></span></li>';
      }
      strand.innerHTML = html;
    }
    build();
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(build, 150); });
  }

  /* ------------------------------------------------------------------
     Twinkling sky stars
     ------------------------------------------------------------------ */
  function initStars() {
    document.querySelectorAll(".sky-stars").forEach(function (el) {
      var n = +el.getAttribute("data-stars") || 50;
      if (window.innerWidth < 640) n = Math.round(n * 0.55);
      var html = "";
      for (var i = 0; i < n; i++) {
        var size = (Math.random() * 2.2 + 1).toFixed(1);
        html += '<span class="sky-star" style="left:' + (Math.random() * 100).toFixed(2) +
          "%;top:" + (Math.random() * 70).toFixed(2) + "%;--s:" + size + "px;--t:" +
          (2 + Math.random() * 4).toFixed(2) + "s;--d:-" + (Math.random() * 5).toFixed(2) + 's"></span>';
      }
      el.innerHTML = html;
    });
  }

  /* ------------------------------------------------------------------
     Falling snow (canvas)
     ------------------------------------------------------------------ */
  function initSnow() {
    var canvas = document.getElementById("snow-canvas");
    var ctx = canvas.getContext("2d");
    var flakes = [];
    var w = 0, h = 0, dpr = 1, raf = null, last = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.round(Math.min(150, (w * h) / 11000));
      while (flakes.length < target) flakes.push(makeFlake(true));
      flakes.length = target;
      if (!motionOn()) drawStatic();
    }
    function makeFlake(anywhere) {
      var r = Math.random() * 2.6 + 0.8;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        r: r,
        speed: 18 + r * 14 + Math.random() * 12,
        drift: Math.random() * 0.8 + 0.3,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.5
      };
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        ctx.beginPath();
        ctx.fillStyle = "rgba(255,255,255," + f.alpha + ")";
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function drawStatic() { ctx.clearRect(0, 0, w, h); }
    function tick(t) {
      var dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.phase += dt * f.drift;
        f.y += f.speed * dt;
        f.x += Math.sin(f.phase) * 0.5 + 0.12;
        if (f.y > h + 10) { flakes[i] = makeFlake(false); }
        if (f.x > w + 10) f.x = -10;
      }
      draw();
      raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf && motionOn() && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
    onMotionChange(function (on) { if (on) start(); else { stop(); drawStatic(); } });
    start();
  }

  /* ------------------------------------------------------------------
     Countdowns
     ------------------------------------------------------------------ */
  var countdowns = [];

  function initCountdowns() {
    var grid = document.getElementById("countdown-grid");
    var html = "";
    CONFIG.countdowns.forEach(function (c) {
      var d = parseISO(c.date);
      var t = (c.time || "00:00").split(":");
      c.target = pacificToUtc(d.y, d.m, d.d, +t[0], +t[1]);
      var timeLabel = (+t[0] === 0 && +t[1] === 0) ? "12:00 AM PT" :
        new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(new Date(c.target)) + " PT";
      html +=
        '<article class="cd-card reveal" data-id="' + escapeHTML(c.id) + '">' +
          '<div class="cd-icon" aria-hidden="true">' + c.icon + "</div>" +
          "<h3>" + escapeHTML(c.title) + "</h3>" +
          '<p class="cd-date">' + longDate(c.date) + "<br>" + timeLabel + "</p>" +
          '<div class="cd-units" role="timer" aria-label="Time remaining until ' + escapeHTML(c.title) + '">' +
            unit("d", "Days") + unit("h", "Hours") + unit("m", "Minutes") + unit("s", "Seconds") +
          "</div>" +
          '<p class="cd-celebrate" hidden><span class="cd-party" aria-hidden="true">🎉</span>' + escapeHTML(c.celebration) + "</p>" +
        "</article>";
    });
    grid.innerHTML = html;
    CONFIG.countdowns.forEach(function (c) {
      var card = grid.querySelector('[data-id="' + c.id + '"]');
      countdowns.push({
        cfg: c, card: card,
        units: card.querySelector(".cd-units"),
        cele: card.querySelector(".cd-celebrate"),
        d: card.querySelector('[data-u="d"]'), h: card.querySelector('[data-u="h"]'),
        m: card.querySelector('[data-u="m"]'), s: card.querySelector('[data-u="s"]')
      });
    });

    function unit(key, label) {
      return '<div class="cd-unit"><span class="cd-num" data-u="' + key + '">--</span><span class="cd-label">' + label + "</span></div>";
    }
  }

  function updateCountdowns() {
    var t = now();
    countdowns.forEach(function (c) {
      var diff = c.cfg.target - t;
      if (diff <= 0) {
        if (!c.card.classList.contains("is-done")) {
          c.card.classList.add("is-done");
          c.units.hidden = true;
          c.cele.hidden = false;
        }
        return;
      }
      var sec = Math.floor(diff / 1000);
      var days = Math.floor(sec / 86400);
      var hrs = Math.floor((sec % 86400) / 3600);
      var mins = Math.floor((sec % 3600) / 60);
      var secs = sec % 60;
      c.d.textContent = days;
      c.h.textContent = pad(hrs);
      c.m.textContent = pad(mins);
      c.s.textContent = pad(secs);
    });
    var clock = document.getElementById("pt-clock");
    if (clock) {
      clock.textContent = "Current Pacific Time: " + new Intl.DateTimeFormat("en-US", {
        timeZone: TZ, weekday: "short", month: "short", day: "numeric",
        hour: "numeric", minute: "2-digit", second: "2-digit"
      }).format(new Date(t));
    }
  }

  /* ------------------------------------------------------------------
     Events timeline
     ------------------------------------------------------------------ */
  var events = CONFIG.events.slice().sort(function (a, b) {
    return a.start < b.start ? -1 : a.start > b.start ? 1 : 0;
  });

  function rangeLabel(ev) {
    var s = parseISO(ev.start);
    if (!ev.end || ev.end === ev.start) {
      return { main: MONTHS[s.m - 1] + " " + s.d, sub: DAYS[weekday(ev.start)] };
    }
    var e = parseISO(ev.end);
    var main = s.m === e.m
      ? MONTHS[s.m - 1] + " " + s.d + "–" + e.d
      : MONTHS[s.m - 1] + " " + s.d + " – " + MONTHS[e.m - 1] + " " + e.d;
    return { main: main, sub: DAYS_SHORT[weekday(ev.start)] + " – " + DAYS_SHORT[weekday(ev.end)] };
  }

  function renderTimeline() {
    var today = todayISO();
    var list = document.getElementById("timeline");
    var nextStart = null;
    events.forEach(function (ev) {
      if (nextStart === null && ev.start > today) nextStart = ev.start;
    });

    var html = "";
    events.forEach(function (ev) {
      var end = ev.end || ev.start;
      var status, label;
      if (end < today) { status = "completed"; label = "✓ Completed"; }
      else if (ev.start <= today) { status = "today"; label = ev.end && ev.end !== ev.start ? "Happening Now" : "Today"; }
      else if (ev.start === nextStart) { status = "next"; label = "Up Next"; }
      else { status = "upcoming"; label = "Upcoming"; }
      var r = rangeLabel(ev);
      html +=
        '<li class="tl-item is-' + status + '" data-type="' + ev.type + '">' +
          '<div class="tl-marker" aria-hidden="true">' + (status === "completed" ? "✔️" : ev.icon) + "</div>" +
          '<div class="tl-card">' +
            '<p class="tl-date" style="margin:0">' + r.main + "<small>" + r.sub + "</small></p>" +
            '<h3 class="tl-title">' + escapeHTML(ev.title) +
              (ev.pending ? ' <span class="tag tag--pending">Pending confirmation</span>' : "") + "</h3>" +
            '<span class="tl-status">' + label + "</span>" +
          "</div>" +
        "</li>";
    });
    list.innerHTML = html;
  }

  /* ------------------------------------------------------------------
     Calendars
     ------------------------------------------------------------------ */
  var TYPE_PRIORITY = ["christmas", "newyear", "resume", "quarter", "noschool", "break", "school", "notice", "academic"];
  var dayInfo = {};
  var selectedISO = null;

  function buildDayInfo() {
    dayInfo = {};
    function add(iso, item) { (dayInfo[iso] = dayInfo[iso] || { events: [], vacation: false }).events.push(item); }
    events.forEach(function (ev) {
      var end = ev.end || ev.start;
      for (var iso = ev.start; iso <= end; iso = addDays(iso, 1)) {
        var wd = weekday(iso);
        if (ev.weekdaysOnly && (wd === 0 || wd === 6)) continue;
        if (ev.exclude && ev.exclude.indexOf(iso) !== -1) continue;
        add(iso, ev);
      }
    });
    var v = CONFIG.vacation;
    for (var d = v.start; d <= v.end; d = addDays(d, 1)) {
      (dayInfo[d] = dayInfo[d] || { events: [], vacation: false }).vacation = true;
    }
  }

  function primaryType(info) {
    for (var i = 0; i < TYPE_PRIORITY.length; i++) {
      for (var j = 0; j < info.events.length; j++) {
        if (info.events[j].type === TYPE_PRIORITY[i]) return TYPE_PRIORITY[i];
      }
    }
    return info.vacation ? "vacation" : null;
  }

  function renderCalendars() {
    var today = todayISO();
    var wrap = document.getElementById("calendar-months");
    var html = "";
    CONFIG.calendarMonths.forEach(function (cm) {
      var first = new Date(Date.UTC(cm.year, cm.month - 1, 1)).getUTCDay();
      var total = new Date(Date.UTC(cm.year, cm.month, 0)).getUTCDate();
      html += '<div class="cal-month reveal"><h3>' + MONTHS[cm.month - 1] + " <span>" + cm.year + "</span></h3>" +
        '<div class="cal-grid" role="grid" aria-label="' + MONTHS[cm.month - 1] + " " + cm.year + '">';
      DAYS_SHORT.forEach(function (d) { html += '<div class="cal-dow" aria-hidden="true">' + d + "</div>"; });
      for (var i = 0; i < first; i++) html += '<div class="cal-day cal-day--empty" aria-hidden="true"></div>';
      for (var day = 1; day <= total; day++) {
        var iso = isoFrom(cm.year, cm.month, day);
        var info = dayInfo[iso];
        var wd = weekday(iso);
        var cls = ["cal-day"];
        if (wd === 0 || wd === 6) cls.push("cal-day--weekend");
        var isToday = iso === today;
        if (isToday) cls.push("cal-day--today");
        if (iso === selectedISO) cls.push("cal-day--selected");
        if (info) {
          cls.push("has-info", "cal-day--" + primaryType(info));
          var icons = info.events.slice(0, 2).map(function (e) { return e.icon; }).join("");
          var names = info.events.map(function (e) { return e.title; });
          if (info.vacation) names.push(CONFIG.vacation.label);
          html += '<button type="button" class="' + cls.join(" ") + '" data-date="' + iso + '" aria-label="' +
            escapeHTML(longDate(iso) + (isToday ? " (today)" : "") + ": " + names.join(", ")) + '">' +
            "<span>" + day + '</span><span class="cal-icons" aria-hidden="true">' + icons + "</span></button>";
        } else {
          html += '<div class="' + cls.join(" ") + '"' + (isToday ? ' aria-label="' + longDate(iso) + ' (today)"' : "") +
            "><span>" + day + '</span><span class="cal-icons"></span></div>';
        }
      }
      html += "</div></div>";
    });
    wrap.innerHTML = html;
    revealNow(wrap.querySelectorAll(".reveal"));
  }

  function showDetails(iso) {
    var panel = document.getElementById("calendar-details");
    var info = dayInfo[iso];
    if (!iso || !info) {
      panel.innerHTML = '<p class="cal-hint">🎄 Tap or click a highlighted date to see school events and holiday details.</p>';
      return;
    }
    var items = info.events.map(function (e) {
      return "<li><span class=\"ico\" aria-hidden=\"true\">" + e.icon + "</span><div><strong>" + escapeHTML(e.title) +
        (e.pending ? ' <span class="tag tag--pending">Pending confirmation</span>' : "") +
        '</strong><span class="desc">' + escapeHTML(e.details || "") + "</span></div></li>";
    });
    if (info.vacation) {
      items.push('<li><span class="ico" aria-hidden="true">🏡</span><div><strong>' + escapeHTML(CONFIG.vacation.label) +
        '</strong><span class="desc">' + escapeHTML(CONFIG.vacation.details) + "</span></div></li>");
    }
    panel.innerHTML = "<h3>" + longDate(iso) + (iso === todayISO() ? '<span class="tag">Today</span>' : "") + "</h3>" +
      '<ul class="cal-detail-list">' + items.join("") + "</ul>";
  }

  function initCalendar() {
    buildDayInfo();
    var today = todayISO();
    if (dayInfo[today]) selectedISO = today;
    renderCalendars();
    showDetails(selectedISO);
    document.getElementById("calendar-months").addEventListener("click", function (e) {
      var btn = e.target.closest("button.cal-day");
      if (!btn) return;
      selectedISO = btn.getAttribute("data-date");
      document.querySelectorAll(".cal-day--selected").forEach(function (el) { el.classList.remove("cal-day--selected"); });
      btn.classList.add("cal-day--selected");
      showDetails(selectedISO);
      if (window.innerWidth < 820) {
        document.getElementById("calendar-details").scrollIntoView({ block: "nearest", behavior: motionOn() ? "smooth" : "auto" });
      }
    });
  }

  /* ------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------ */
  var revealObserver = null;
  function revealNow(nodes) {
    nodes.forEach(function (n) {
      if (revealObserver) revealObserver.observe(n); else n.classList.add("is-visible");
    });
  }
  function initReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { nodes.forEach(function (n) { n.classList.add("is-visible"); }); return; }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    nodes.forEach(function (n) { revealObserver.observe(n); });
  }

  /* ------------------------------------------------------------------
     Subtle fireworks (New Year section)
     ------------------------------------------------------------------ */
  function initFireworks() {
    var section = document.getElementById("new-year");
    var canvas = document.getElementById("fireworks-canvas");
    var ctx = canvas.getContext("2d");
    var particles = [];
    var w = 0, h = 0, raf = null, visible = false, last = 0, nextBurst = 0;
    var palette = ["255,215,110", "255,245,210", "150,190,255", "255,170,190", "255,200,90"];

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = section.clientWidth; h = section.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function burst() {
      var x = w * (0.12 + Math.random() * 0.76);
      var y = h * (0.12 + Math.random() * 0.35);
      var color = palette[Math.floor(Math.random() * palette.length)];
      var n = w < 640 ? 34 : 54;
      for (var i = 0; i < n; i++) {
        var a = (Math.PI * 2 * i) / n + Math.random() * 0.1;
        var sp = 40 + Math.random() * 70;
        particles.push({ x: x, y: y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: 0.45 + Math.random() * 0.3, color: color });
      }
    }
    function tick(t) {
      var dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      if (t > nextBurst) { burst(); nextBurst = t + 1100 + Math.random() * 1300; }
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        p.px = p.x; p.py = p.y;
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 26 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.strokeStyle = "rgba(" + p.color + "," + (p.life * 0.75).toFixed(3) + ")";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.px - p.vx * 0.04, p.py - p.vy * 0.04);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf && visible && motionOn() && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }

    resize();
    window.addEventListener("resize", resize);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        visible ? start() : stop();
      }).observe(section);
    } else { visible = true; start(); }
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
    onMotionChange(function (on) {
      if (on) start(); else { stop(); particles = []; ctx.clearRect(0, 0, w, h); }
    });
  }

  /* ------------------------------------------------------------------
     Clock loop — refresh countdowns every second and date-based
     highlights when the Pacific date changes.
     ------------------------------------------------------------------ */
  function startClock() {
    var lastDay = todayISO();
    function loop() {
      updateCountdowns();
      var d = todayISO();
      if (d !== lastDay) {
        lastDay = d;
        renderTimeline();
        renderCalendars();
        showDetails(selectedISO);
      }
      setTimeout(loop, 1000 - (Date.now() % 1000) + 5);
    }
    loop();
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initMotionToggle();
    setMotion(motionOn(), false);
    initNav();
    initLights();
    initStars();
    initCountdowns();
    renderTimeline();
    initCalendar();
    initReveal();
    initSnow();
    initFireworks();
    startClock();
  });
})();
