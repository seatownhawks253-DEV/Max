(function () {
  "use strict";

  var CFG = window.NCS_HOLIDAY;
  if (!CFG) {
    return;
  }

  var TZ = CFG.timeZone || "America/Los_Angeles";
  var MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  var WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var selectedMonthIndex = 0;
  var snowFrame = 0;
  var countdownTimer = 0;

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function ymdFromParts(p) {
    return p.year + "-" + pad(p.month) + "-" + pad(p.day);
  }

  function parseYmd(iso) {
    var bits = String(iso).split("-");
    return { year: +bits[0], month: +bits[1], day: +bits[2] };
  }

  function getPacificParts(date) {
    var parts = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      hour12: false,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).formatToParts(date || new Date()).forEach(function (part) {
      if (part.type !== "literal") parts[part.type] = part.value;
    });
    return {
      year: +parts.year,
      month: +parts.month,
      day: +parts.day,
      hour: +parts.hour % 24,
      minute: +parts.minute,
      second: +parts.second
    };
  }

  function tzOffsetMs(ms) {
    var formatted = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      hour12: false,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).formatToParts(new Date(ms)).forEach(function (part) {
      if (part.type !== "literal") formatted[part.type] = part.value;
    });
    var asUtc = Date.UTC(
      +formatted.year,
      +formatted.month - 1,
      +formatted.day,
      +formatted.hour % 24,
      +formatted.minute,
      +formatted.second
    );
    return asUtc - ms;
  }

  function pacificStartMs(isoDate) {
    var p = parseYmd(isoDate);
    var asUtc = Date.UTC(p.year, p.month - 1, p.day, 0, 0, 0);
    var first = asUtc - tzOffsetMs(asUtc);
    return asUtc - tzOffsetMs(first);
  }

  function formatLongDate(isoDate) {
    var p = parseYmd(isoDate);
    return MONTH_NAMES[p.month - 1] + " " + p.day + ", " + p.year;
  }

  function formatRange(start, end) {
    end = end || start;
    var a = parseYmd(start);
    var b = parseYmd(end);
    if (start === end) {
      return formatLongDate(start);
    }
    if (a.year === b.year && a.month === b.month) {
      return MONTH_NAMES[a.month - 1] + " " + a.day + "–" + b.day + ", " + a.year;
    }
    return formatLongDate(start) + " – " + formatLongDate(end);
  }

  function eventDates(event) {
    var start = event.useConcertDate ? CFG.concert.date : event.start;
    var end = event.end || start;
    return { start: start, end: end };
  }

  function resolvedEvents() {
    return (CFG.events || []).map(function (event) {
      var dates = eventDates(event);
      return {
        id: event.id,
        title: event.title,
        start: dates.start,
        end: dates.end,
        time: event.time,
        note: event.note
      };
    });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function animationsWanted() {
    return document.documentElement.getAttribute("data-animations") !== "off";
  }

  function setAnimations(on) {
    document.documentElement.setAttribute("data-animations", on ? "on" : "off");
    try {
      localStorage.setItem(CFG.animations.storageKey, on ? "on" : "off");
    } catch (err) {}
    var btn = $("anim-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", on ? "false" : "true");
      btn.textContent = on ? "Turn off animations" : "Turn on animations";
    }
    if (on) {
      startSnow();
    } else {
      stopSnow();
    }
  }

  function initAnimationSetting() {
    var stored = null;
    try {
      stored = localStorage.getItem(CFG.animations.storageKey);
    } catch (err) {}
    var on;
    if (stored === "on") on = true;
    else if (stored === "off") on = false;
    else on = CFG.animations.enabledByDefault !== false && !prefersReducedMotion();
    setAnimations(on);
  }

  function fillText(id, value) {
    var node = $(id);
    if (node) node.textContent = value || "";
  }

  function fillParagraphs(container, lines) {
    if (!container) return;
    container.textContent = "";
    (lines || []).forEach(function (line) {
      container.appendChild(el("p", "", line));
    });
  }

  function populateStatic() {
    document.title = CFG.pageTitle + " | " + CFG.schoolName;
    fillText("brand-name", CFG.schoolName);
    fillText("hero-kicker", CFG.hero.kicker);
    fillText("hero-title", CFG.hero.title);
    fillParagraphs($("hero-copy"), CFG.hero.paragraphs);

    fillText("vocab-heading", CFG.vocabulary.heading);
    fillParagraphs($("vocab-copy"), CFG.vocabulary.messages);

    fillText("break-heading", CFG.breakSection.heading);
    fillText("break-lead", CFG.breakSection.lead);
    fillText("break-body", CFG.breakSection.body);

    fillText("nativity-heading", CFG.nativity.heading);
    fillText("verse-text", "“" + CFG.verse.text + "”");
    fillText("verse-cite", "— " + CFG.verse.citation);
    fillText("nativity-message", CFG.nativity.message);

    fillText("newyear-heading", CFG.newYear.heading);
    fillParagraphs($("newyear-copy"), CFG.newYear.paragraphs);

    fillText("footer-greeting", CFG.footer.greeting);
    fillText("footer-blurb", CFG.footer.blurb);
    fillText("footer-disclaimer", CFG.footer.disclaimer);

    var link = $("footer-school-link");
    if (link) {
      link.href = CFG.schoolUrl;
      link.textContent = CFG.schoolUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
    }
  }

  function populateConcert() {
    var concert = CFG.concert;
    var facts = $("concert-facts");
    var dress = $("concert-dress");
    var pending = $("concert-pending");
    if (!facts || !dress) return;

    facts.textContent = "";
    [
      ["Grades", concert.grades],
      ["Date", formatLongDate(concert.date)],
      ["Student arrival", concert.arrival],
      ["Concert begins", concert.start]
    ].forEach(function (row) {
      var wrap = el("div");
      wrap.appendChild(el("dt", "", row[0]));
      wrap.appendChild(el("dd", "", row[1]));
      facts.appendChild(wrap);
    });

    dress.textContent = "";
    (concert.dress || []).forEach(function (item) {
      var li = el("li");
      li.appendChild(el("strong", "", item.group));
      li.appendChild(document.createTextNode(item.detail));
      dress.appendChild(li);
    });

    if (pending) {
      if (concert.pendingConfirmation) {
        pending.hidden = false;
        pending.textContent = concert.pendingNote;
      } else {
        pending.hidden = true;
      }
    }
  }

  function populateReminders() {
    var grid = $("reminder-grid");
    if (!grid) return;
    grid.textContent = "";
    (CFG.reminders || []).forEach(function (item) {
      var card = el("article", "reminder-card");
      card.appendChild(el("h3", "", item.title));
      card.appendChild(el("p", "reminder-date", item.dateLabel));
      card.appendChild(el("p", "", item.body));
      grid.appendChild(card);
    });
  }

  function remainingParts(targetMs) {
    var diff = targetMs - Date.now();
    if (diff <= 0) return null;
    var total = Math.floor(diff / 1000);
    return {
      days: Math.floor(total / 86400),
      hours: Math.floor(total % 86400 / 3600),
      minutes: Math.floor(total % 3600 / 60),
      seconds: total % 60
    };
  }

  function renderCountdowns() {
    var grid = $("countdown-grid");
    if (!grid) return;
    (CFG.countdowns || []).forEach(function (item) {
      var card = grid.querySelector('[data-countdown="' + item.id + '"]');
      if (!card) {
        card = el("article", "countdown-card theme-" + item.theme);
        card.setAttribute("data-countdown", item.id);
        card.appendChild(el("h3", "", item.title));
        card.appendChild(el("p", "countdown-date", formatLongDate(item.date)));
        var row = el("div", "time-row");
        ["Days", "Hours", "Minutes", "Seconds"].forEach(function (label, index) {
          var box = el("div", "time-box");
          box.appendChild(el("strong", "", "0"));
          box.appendChild(el("span", "", label));
          box.setAttribute("data-unit", String(index));
          row.appendChild(box);
        });
        card.appendChild(row);
        card.appendChild(el("p", "complete-message"));
        grid.appendChild(card);
      }

      var left = remainingParts(pacificStartMs(item.date));
      var rowEl = card.querySelector(".time-row");
      var done = card.querySelector(".complete-message");
      if (!left) {
        rowEl.hidden = true;
        done.hidden = false;
        done.textContent = item.completeMessage;
      } else {
        rowEl.hidden = false;
        done.hidden = true;
        var values = [left.days, left.hours, left.minutes, left.seconds];
        card.querySelectorAll(".time-box strong").forEach(function (node, index) {
          node.textContent = String(values[index]);
        });
      }
    });
  }

  function daysInMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }

  function firstWeekday(year, month) {
    return new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  }

  function eventsOnDate(iso, events) {
    return events.filter(function (event) {
      return iso >= event.start && iso <= event.end;
    });
  }

  function populateMonthSwitch() {
    var wrap = $("month-switch");
    if (!wrap) return;
    wrap.textContent = "";
    (CFG.calendar.months || []).forEach(function (month, index) {
      var btn = el("button", "", month.label);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", index === selectedMonthIndex ? "true" : "false");
      btn.addEventListener("click", function () {
        selectedMonthIndex = index;
        populateMonthSwitch();
        renderCalendar();
      });
      wrap.appendChild(btn);
    });
  }

  function renderCalendar() {
    var root = $("calendar");
    if (!root) return;
    var monthCfg = CFG.calendar.months[selectedMonthIndex];
    var year = monthCfg.year;
    var month = monthCfg.month;
    var today = ymdFromParts(getPacificParts());
    var events = resolvedEvents();
    var breakRange = CFG.calendar.break;
    var highlights = CFG.calendar.highlights || {};

    root.textContent = "";
    WEEKDAYS.forEach(function (name) {
      root.appendChild(el("div", "cal-dow", name));
    });

    var blanks = firstWeekday(year, month);
    var total = daysInMonth(year, month);
    var i;
    for (i = 0; i < blanks; i += 1) {
      root.appendChild(el("div", "cal-day empty"));
    }
    for (i = 1; i <= total; i += 1) {
      var iso = year + "-" + pad(month) + "-" + pad(i);
      var cell = el("div", "cal-day");
      cell.appendChild(el("span", "num", String(i)));
      if (iso >= breakRange.start && iso <= breakRange.end) cell.classList.add("is-break");
      if (iso === highlights.christmas || iso === highlights.newYear) cell.classList.add("is-holy");
      if (iso === highlights.backToSchool) cell.classList.add("is-school");
      if (iso === today) cell.classList.add("is-today");
      var marks = eventsOnDate(iso, events);
      if (marks.length) {
        var label = el("div", "cal-marks", marks[0].title);
        cell.appendChild(label);
      }
      root.appendChild(cell);
    }
  }

  function renderTimeline() {
    var list = $("timeline");
    if (!list) return;
    var today = ymdFromParts(getPacificParts());
    var events = resolvedEvents().slice().sort(function (a, b) {
      if (a.start === b.start) return a.title.localeCompare(b.title);
      return a.start < b.start ? -1 : 1;
    });

    var nextId = null;
    events.forEach(function (event) {
      if (!nextId && event.end >= today) nextId = event.id;
    });

    list.textContent = "";
    events.forEach(function (event) {
      var item = el("li");
      if (event.end < today) item.classList.add("is-past");
      else if (event.start <= today && event.end >= today) item.classList.add("is-now");
      if (event.id === nextId) item.classList.add("is-next");

      var when = el("div", "when", formatRange(event.start, event.end));
      var whatWrap = el("div");
      var title = event.title + (event.time ? " – " + event.time : "");
      whatWrap.appendChild(el("div", "what", title));
      if (event.note) whatWrap.appendChild(el("div", "note", event.note));
      item.appendChild(when);
      item.appendChild(whatWrap);
      list.appendChild(item);
    });
  }

  function buildLights() {
    var row = $("lights");
    if (!row) return;
    var colors = ["#c41e3a", "#f4d06a", "#2f9e5b", "#f7f1e4", "#4da3ff"];
    var count = 28;
    var i;
    for (i = 0; i < count; i += 1) {
      var bulb = el("span", "bulb");
      bulb.style.color = colors[i % colors.length];
      bulb.style.background = colors[i % colors.length];
      bulb.style.animationDelay = (i * 0.11) + "s";
      row.appendChild(bulb);
    }
  }

  function buildStars() {
    var field = $("starfield");
    if (!field) return;
    var i;
    for (i = 0; i < 42; i += 1) {
      var star = el("span", "star");
      star.style.left = (Math.random() * 100) + "%";
      star.style.top = (Math.random() * 55) + "%";
      star.style.animationDelay = (Math.random() * 3) + "s";
      star.style.width = star.style.height = (1.5 + Math.random() * 2.2) + "px";
      field.appendChild(star);
    }
  }

  function buildFireworks() {
    var root = $("fireworks");
    if (!root) return;
    var i;
    for (i = 0; i < 16; i += 1) {
      var spark = el("span", "spark");
      spark.style.left = (8 + Math.random() * 84) + "%";
      spark.style.top = (12 + Math.random() * 50) + "%";
      spark.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
      spark.style.setProperty("--dy", (-20 - Math.random() * 70) + "px");
      spark.style.animationDelay = (Math.random() * 2.4) + "s";
      spark.style.background = i % 2 ? "#f4d06a" : "#f7f1e4";
      root.appendChild(spark);
    }
  }

  var snow = {
    canvas: null,
    ctx: null,
    flakes: [],
    running: false
  };

  function resizeSnow() {
    if (!snow.canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    snow.canvas.width = Math.floor(window.innerWidth * dpr);
    snow.canvas.height = Math.floor(window.innerHeight * dpr);
    snow.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeFlakes() {
    var count = Math.min(CFG.animations.snowCount || 50, 80);
    snow.flakes = [];
    var i;
    for (i = 0; i < count; i += 1) {
      snow.flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2.4,
        s: 0.4 + Math.random() * 1.1,
        d: Math.random() * Math.PI * 2
      });
    }
  }

  function drawSnow() {
    if (!snow.running || !snow.ctx) return;
    var ctx = snow.ctx;
    var w = window.innerWidth;
    var h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    snow.flakes.forEach(function (flake) {
      flake.y += flake.s;
      flake.x += Math.sin(flake.d + flake.y * 0.01) * 0.6;
      if (flake.y > h) {
        flake.y = -4;
        flake.x = Math.random() * w;
      }
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
    });
    snowFrame = window.requestAnimationFrame(drawSnow);
  }

  function startSnow() {
    snow.canvas = $("snow-canvas");
    if (!snow.canvas || !snow.canvas.getContext) return;
    snow.ctx = snow.canvas.getContext("2d");
    resizeSnow();
    if (!snow.flakes.length) makeFlakes();
    if (!snow.running) {
      snow.running = true;
      drawSnow();
    }
  }

  function stopSnow() {
    snow.running = false;
    if (snowFrame) window.cancelAnimationFrame(snowFrame);
    if (snow.ctx) snow.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  function initNav() {
    var toggle = $("menu-toggle");
    var bar = document.querySelector(".nav-bar");
    var nav = $("site-nav");
    if (toggle && bar) {
      toggle.addEventListener("click", function () {
        var open = bar.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.querySelector(".visually-hidden").textContent = open ? "Close menu" : "Open menu";
      });
    }
    if (nav) {
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          if (bar) {
            bar.classList.remove("is-open");
            if (toggle) toggle.setAttribute("aria-expanded", "false");
          }
        });
      });
    }

    var animBtn = $("anim-toggle");
    if (animBtn) {
      animBtn.addEventListener("click", function () {
        setAnimations(!animationsWanted());
      });
    }
  }

  function defaultMonth() {
    var today = getPacificParts();
    var months = CFG.calendar.months || [];
    var i;
    for (i = 0; i < months.length; i += 1) {
      if (months[i].year === today.year && months[i].month === today.month) {
        selectedMonthIndex = i;
        return;
      }
    }
    selectedMonthIndex = 0;
  }

  function start() {
    populateStatic();
    populateConcert();
    populateReminders();
    defaultMonth();
    populateMonthSwitch();
    renderCalendar();
    renderTimeline();
    renderCountdowns();
    buildLights();
    buildStars();
    buildFireworks();
    initNav();
    initAnimationSetting();
    countdownTimer = window.setInterval(renderCountdowns, 1000);
    window.addEventListener("resize", function () {
      if (animationsWanted()) resizeSnow();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
