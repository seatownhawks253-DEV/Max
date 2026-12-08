/* Renders the published teacher worksheet. Content comes from worksheets.js only. */
(function () {
  "use strict";

  var SCORE_KEY = "maxTeacherWorksheetPractice";
  var BLANK = "______";
  var pack = window.TEACHER_WORKSHEETS;
  var sectionIndex = 0;
  var armedId = "";
  var formNote = "";
  var store = loadStore();

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text) {
      node.textContent = text;
    }
    return node;
  }

  function sections() {
    return pack && Array.isArray(pack.sections) ? pack.sections : [];
  }

  function currentSection() {
    return sections()[sectionIndex] || null;
  }

  function weekBucket() {
    var weekId = pack && pack.weekId ? pack.weekId : "current";
    if (!store.weeks || typeof store.weeks !== "object") {
      store.weeks = {};
    }
    if (!store.weeks[weekId] || typeof store.weeks[weekId] !== "object") {
      store.weeks[weekId] = { savedAt: new Date().toISOString(), sections: {} };
    }
    if (!store.weeks[weekId].sections || typeof store.weeks[weekId].sections !== "object") {
      store.weeks[weekId].sections = {};
    }
    return store.weeks[weekId];
  }

  function recordFor(section) {
    var bucket = weekBucket();
    if (!bucket.sections[section.id] || typeof bucket.sections[section.id] !== "object") {
      bucket.sections[section.id] = { answers: {}, submitted: false };
    }
    if (!bucket.sections[section.id].answers || typeof bucket.sections[section.id].answers !== "object") {
      bucket.sections[section.id].answers = {};
    }
    return bucket.sections[section.id];
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(SCORE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { weeks: {} };
      }
      if (!parsed.weeks || typeof parsed.weeks !== "object") {
        parsed.weeks = {};
      }
      return parsed;
    } catch (error) {
      return { weeks: {} };
    }
  }

  function saveStore() {
    try {
      var weekId = pack && pack.weekId ? pack.weekId : "current";
      var bucket = weekBucket();
      bucket.savedAt = new Date().toISOString();
      var ids = Object.keys(store.weeks);
      if (ids.length > 12) {
        ids.sort(function (a, b) {
          var aTime = Date.parse(store.weeks[a].savedAt || 0) || 0;
          var bTime = Date.parse(store.weeks[b].savedAt || 0) || 0;
          return aTime - bTime;
        });
        ids.forEach(function (id) {
          if (id !== weekId && Object.keys(store.weeks).length > 12) {
            delete store.weeks[id];
          }
        });
      }
      localStorage.setItem(SCORE_KEY, JSON.stringify(store));
    } catch (error) {
      // Practice can continue if this browser cannot store scores.
    }
  }

  function sameText(left, right) {
    return String(left || "").trim().toLowerCase() === String(right || "").trim().toLowerCase();
  }

  function questionsOf(section) {
    return section && Array.isArray(section.questions) ? section.questions : [];
  }

  function scoreOf(section, record) {
    var questions = questionsOf(section);
    var correct = 0;
    questions.forEach(function (question) {
      if (sameText(record.answers[question.id], question.answer)) {
        correct += 1;
      }
    });
    return { correct: correct, total: questions.length };
  }

  function say(message) {
    var live = $("worksheets-live");
    if (live) {
      live.textContent = message || "";
    }
  }

  function chooseVoice() {
    if (!window.speechSynthesis) {
      return null;
    }
    var voices = window.speechSynthesis.getVoices();
    var i;
    for (i = 0; i < voices.length; i += 1) {
      var lang = (voices[i].lang || "").toLowerCase();
      if (lang.indexOf("en") === 0 && voices[i].localService) {
        return voices[i];
      }
    }
    for (i = 0; i < voices.length; i += 1) {
      if ((voices[i].lang || "").toLowerCase().indexOf("en") === 0) {
        return voices[i];
      }
    }
    return null;
  }

  function speakWord(text) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance !== "function" || !text) {
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
      var utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      var voice = chooseVoice();
      if (voice) {
        utterance.voice = voice;
      }
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (error) {
      return false;
    }
  }

  function setOpen(open) {
    var tile = $("dash-tiles");
    var verse = document.querySelector(".verse-card");
    var practiceTabs = document.querySelector(".tabs");
    var practice = document.querySelector("main");
    var view = $("teacher-worksheets");
    if (tile) {
      tile.hidden = open;
    }
    if (verse) {
      verse.hidden = open;
    }
    if (practiceTabs) {
      practiceTabs.hidden = open;
    }
    if (practice) {
      practice.hidden = open;
    }
    if (view) {
      view.hidden = !open;
    }
    window.scrollTo(0, 0);
  }

  function paintHeading() {
    var unit = $("worksheets-unit");
    var date = $("worksheets-date");
    var meta = $("dash-tile-meta");
    if (!pack) {
      if (unit) {
        unit.textContent = "";
      }
      if (date) {
        date.textContent = "";
      }
      return;
    }
    if (unit) {
      unit.textContent = pack.unitTitle || "";
    }
    if (date) {
      date.textContent = pack.quizDate || pack.weekDate || "";
    }
    if (meta) {
      meta.textContent = [pack.unitTitle, pack.quizDate || pack.weekDate].filter(Boolean).join(" · ");
    }
  }

  function renderNav() {
    var nav = $("worksheets-nav");
    if (!nav) {
      return;
    }
    nav.textContent = "";
    sections().forEach(function (section, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "tab";
      button.id = "ws-tab-" + section.id;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", "worksheets-stage");
      button.setAttribute("aria-selected", index === sectionIndex ? "true" : "false");
      button.tabIndex = index === sectionIndex ? 0 : -1;
      var label = section.label || section.title || "Worksheet";
      if (section.type !== "definitions") {
        var record = recordFor(section);
        if (record.submitted) {
          var score = scoreOf(section, record);
          label += " (" + score.correct + "/" + score.total + ")";
        }
      }
      button.textContent = label;
      button.addEventListener("click", function () {
        sectionIndex = index;
        armedId = "";
        formNote = "";
        say("");
        renderNav();
        renderStage(false);
        window.scrollTo(0, 0);
      });
      nav.append(button);
    });
  }

  function renderStage(keepScroll) {
    var stage = $("worksheets-stage");
    if (!stage) {
      return;
    }
    var y = window.scrollY;
    stage.textContent = "";
    var section = currentSection();
    if (!pack || !section) {
      var empty = el("div", "panel-card");
      empty.append(el("h2", "", "Teacher Worksheets"));
      empty.append(el("p", "instructions", "This week's worksheet is not available yet."));
      stage.append(empty);
      return;
    }
    if (section.type === "definitions") {
      stage.append(renderDefinitions(section));
    } else if (section.type === "sentence-completion") {
      stage.append(renderSentences(section));
    } else if (section.type === "yes-no") {
      stage.append(renderYesNo(section));
    } else {
      var pending = el("div", "panel-card");
      pending.append(el("h2", "", section.title || "Worksheet"));
      pending.append(el("p", "instructions", "This activity will appear when the worksheet page is updated."));
      stage.append(pending);
    }
    var active = document.getElementById("ws-tab-" + section.id);
    if (active) {
      stage.setAttribute("aria-labelledby", active.id);
    }
    if (keepScroll) {
      window.scrollTo(0, y);
    }
  }

  function renderDefinitions(section) {
    var card = el("div", "panel-card");
    card.append(el("h2", "", section.title || "Vocabulary Definitions"));
    if (section.directions) {
      card.append(el("p", "instructions", section.directions));
    }
    if (Array.isArray(section.roots) && section.roots.length) {
      var board = el("section", "root-board");
      board.append(el("h3", "", "Root Words"));
      var table = document.createElement("table");
      table.className = "root-table";
      var head = document.createElement("thead");
      var headRow = document.createElement("tr");
      ["Root Word", "Meaning", "Origin"].forEach(function (label) {
        headRow.append(el("th", "", label));
      });
      head.append(headRow);
      var body = document.createElement("tbody");
      section.roots.forEach(function (root) {
        var row = document.createElement("tr");
        row.append(el("td", "", root.root || ""));
        row.append(el("td", "", root.meaning || ""));
        row.append(el("td", "", root.origin || ""));
        body.append(row);
      });
      table.append(head, body);
      board.append(table);
      card.append(board);
    }
    var words = Array.isArray(section.words) ? section.words : [];
    var speechNote = el("p", "speech-note");
    speechNote.id = "ws-speech-note";
    speechNote.setAttribute("role", "status");
    var grid = el("div", "study-grid");
    words.forEach(function (item, index) {
      var study = el("article", "study-card");
      study.append(el("p", "study-kicker", "Word " + (index + 1) + " of " + words.length));
      study.append(el("h3", "study-word", item.word || ""));
      if (item.speech) {
        study.append(el("p", "study-say", "Part of speech: " + item.speech));
      }
      study.append(el("p", "study-definition", item.definition || ""));
      if (item.example) {
        study.append(el("p", "study-example", "Example: " + item.example));
      }
      var hear = document.createElement("button");
      hear.type = "button";
      hear.className = "btn btn-ghost";
      hear.textContent = "Hear Word";
      hear.setAttribute("aria-label", "Hear word " + (item.word || ""));
      hear.addEventListener("click", function () {
        if (speakWord(item.word)) {
          speechNote.textContent = "";
        } else {
          speechNote.textContent = "Hearing words is not available in this browser. You can still read them.";
        }
      });
      study.append(hear);
      grid.append(study);
    });
    card.append(speechNote);
    card.append(grid);
    return card;
  }

  function usedWords(section, record) {
    var used = {};
    questionsOf(section).forEach(function (question) {
      var word = record.answers[question.id];
      if (word) {
        used[String(word).toLowerCase()] = question.id;
      }
    });
    return used;
  }

  function firstOpenQuestion(section, record) {
    var questions = questionsOf(section);
    for (var i = 0; i < questions.length; i += 1) {
    if (!record.answers[questions[i].id]) {
      return questions[i].id;
    }
  }
  return "";
}

  function splitPrompt(prompt) {
    var text = String(prompt || "");
    var at = text.indexOf(BLANK);
    if (at === -1) {
      return { before: text, after: "" };
    }
    return { before: text.slice(0, at), after: text.slice(at + BLANK.length) };
  }

  function renderSentences(section) {
    var record = recordFor(section);
    var wrap = document.createElement("div");
    var intro = el("div", "panel-card");
    intro.append(el("h2", "", section.title || "Sentence Completion"));
    intro.append(el("p", "instructions", section.directions || "Choose a word for each sentence."));
    intro.append(el("p", "instructions", "Choose a word in each sentence, or tap a word in the word box. Each word is used once."));
    wrap.append(intro);

    if (record.submitted) {
      wrap.append(renderFinish(section, record, ""));
    } else {
      wrap.append(renderWordBox(section, record));
    }

    var list = el("div", "challenge-list");
    questionsOf(section).forEach(function (question, index) {
      list.append(renderSentenceCard(section, record, question, index));
    });
    wrap.append(list);
    if (!record.submitted) {
      wrap.append(renderFinish(section, record, "Choose a word for every sentence before you submit."));
    }
    return wrap;
  }

  function renderWordBox(section, record) {
    var used = usedWords(section, record);
    var box = el("div", "panel-card ws-bank");
    box.append(el("p", "word-bank-label", "Word Box"));
    var list = el("div", "word-bank-list");
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", "Vocabulary word box");
    (section.wordBank || []).forEach(function (word) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "word-bank-word";
      button.textContent = word;
      var taken = Boolean(used[String(word).toLowerCase()]);
      button.disabled = taken;
      button.setAttribute("aria-pressed", "false");
      if (taken) {
        button.classList.add("is-used");
        button.setAttribute("aria-label", word + ", already used");
      }
      button.addEventListener("click", function () {
        placeWord(section, word);
      });
      list.append(button);
    });
    box.append(list);
    return box;
  }

  function placeWord(section, word) {
    var record = recordFor(section);
    if (record.submitted) {
      return;
    }
    var questions = questionsOf(section);
    var target = armedId;
    var known = questions.some(function (question) {
      return question.id === target && !record.answers[question.id];
    });
    if (!known) {
      target = firstOpenQuestion(section, record);
    }
    if (!target || record.answers[target]) {
      say("Clear a blank first. Each word can be used only once.");
      return;
    }
    var used = usedWords(section, record);
    if (used[String(word).toLowerCase()]) {
      return;
    }
    record.answers[target] = word;
    armedId = firstOpenQuestion(section, record);
    formNote = "";
    saveStore();
    renderNav();
    renderStage(true);
  }

  function renderSentenceCard(section, record, question, index) {
    var chosen = record.answers[question.id] || "";
    var graded = Boolean(record.submitted);
    var correct = graded && sameText(chosen, question.answer);
    var card = el("article", "question-card");
    card.id = "ws-q-" + question.id;
    if (graded && correct) {
      card.classList.add("is-correct");
    } else if (graded) {
      card.classList.add("is-wrong");
    } else if (armedId === question.id || (!armedId && !chosen && question.id === firstOpenQuestion(section, record))) {
      card.classList.add("is-armed");
    }
    var head = el("div", "question-head");
    head.append(el("span", "q-num", String(index + 1)));
    var text = el("p", "sentence-text");
    var parts = splitPrompt(question.prompt);
    text.append(document.createTextNode(parts.before));
    var blank;
    if (graded) {
      blank = document.createElement("span");
      blank.className = "ws-blank" + (correct ? " is-correct" : " is-wrong");
      blank.textContent = chosen || "—";
    } else {
      var used = usedWords(section, record);
      blank = document.createElement("select");
      blank.className = "ws-blank" + (chosen ? " has-word" : "");
      var placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "choose";
      blank.append(placeholder);
      (section.wordBank || []).forEach(function (word) {
        var owner = used[String(word).toLowerCase()];
        if (owner && owner !== question.id) {
          return;
        }
        var option = document.createElement("option");
        option.value = word;
        option.textContent = word;
        if (sameText(chosen, word)) {
          option.selected = true;
        }
        blank.append(option);
      });
      blank.setAttribute("aria-label", "Sentence " + (index + 1) + ", choose a word");
      blank.addEventListener("focus", function () {
        armedId = question.id;
      });
      blank.addEventListener("change", function () {
        if (!blank.value) {
          delete record.answers[question.id];
        } else {
          record.answers[question.id] = blank.value;
        }
        armedId = firstOpenQuestion(section, record);
        formNote = "";
        saveStore();
        renderNav();
        renderStage(true);
      });
    }
    text.append(blank, document.createTextNode(parts.after));
    head.append(text);
    card.append(head);
    if (graded && !correct) {
      card.append(el("p", "quiz-feedback is-incorrect", "Correct answer: " + question.answer));
    } else if (graded) {
      card.append(el("p", "quiz-feedback is-correct", "Correct"));
    }
    return card;
  }

  function renderYesNo(section) {
    var record = recordFor(section);
    var wrap = document.createElement("div");
    var intro = el("div", "panel-card");
    intro.append(el("h2", "", section.title || "Yes or No"));
    intro.append(el("p", "instructions", section.directions || "Choose Yes or No for each statement."));
    wrap.append(intro);
    if (record.submitted) {
      wrap.append(renderFinish(section, record, ""));
    }
    var list = el("div", "challenge-list");
    var choices = Array.isArray(section.choices) && section.choices.length ? section.choices : ["Yes", "No"];
    questionsOf(section).forEach(function (question, index) {
      list.append(renderYesNoCard(section, record, question, index, choices));
    });
    wrap.append(list);
    if (!record.submitted) {
      wrap.append(renderFinish(section, record, "Choose Yes or No for every statement before you submit."));
    }
    return wrap;
  }

  function renderYesNoCard(section, record, question, index, choices) {
    var chosen = record.answers[question.id] || "";
    var graded = Boolean(record.submitted);
    var correct = graded && sameText(chosen, question.answer);
    var card = el("article", "question-card");
    card.id = "ws-q-" + question.id;
    if (graded && correct) {
      card.classList.add("is-correct");
    } else if (graded) {
      card.classList.add("is-wrong");
    }
    var head = el("div", "question-head");
    head.append(el("span", "q-num", String(index + 1)));
    head.append(el("p", "definition", question.prompt || ""));
    card.append(head);
    var group = el("div", "ws-yesno");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Statement " + (index + 1) + ", Yes or No");
    choices.forEach(function (choice) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "choice-btn";
      button.textContent = choice;
      button.setAttribute("aria-pressed", sameText(chosen, choice) ? "true" : "false");
      if (!graded && sameText(chosen, choice)) {
        button.classList.add("is-picked");
      }
      if (graded && sameText(choice, question.answer)) {
        button.classList.add("is-correct");
      } else if (graded && sameText(chosen, choice)) {
        button.classList.add("is-wrong");
      }
      button.disabled = graded;
      button.addEventListener("click", function () {
        record.answers[question.id] = choice;
        formNote = "";
        saveStore();
        renderNav();
        renderStage(true);
      });
      group.append(button);
    });
    card.append(group);
    if (graded && !correct) {
      card.append(el("p", "quiz-feedback is-incorrect", "Correct answer: " + question.answer));
    } else if (graded) {
      card.append(el("p", "quiz-feedback is-correct", "Correct"));
    }
    return card;
  }

  function renderFinish(section, record, emptyMessage) {
    var box = el("div", "panel-card ws-finish");
    var questions = questionsOf(section);
    if (record.submitted) {
      var score = scoreOf(section, record);
      var summary = el("p", "stat-line", "Score");
      summary.append(el("strong", "", score.correct + "/" + score.total));
      box.append(summary);
      var note = el(
        "p",
        "instructions",
        score.correct === score.total
          ? "Outstanding work! Every answer is correct."
          : "Review the answers marked in red, then press Retry to try again."
      );
      box.append(note);
      var retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn btn-primary";
      retry.textContent = "Retry";
      retry.addEventListener("click", function () {
        record.answers = {};
        record.submitted = false;
        armedId = "";
        formNote = "";
        saveStore();
        say("Worksheet reset. Choose new answers, then submit.");
        renderNav();
        renderStage(false);
        window.scrollTo(0, 0);
      });
      box.append(retry);
      return box;
    }
    var submit = document.createElement("button");
    submit.type = "button";
    submit.className = "btn btn-check";
    submit.textContent = "Submit Answers";
    var feedback = el("p", "quiz-feedback");
    if (formNote) {
      feedback.className = "quiz-feedback is-empty";
      feedback.textContent = formNote;
    }
    submit.addEventListener("click", function () {
      var missing = questions.filter(function (question) {
        return !record.answers[question.id];
      });
      if (missing.length) {
        formNote = emptyMessage;
        armedId = missing[0].id;
        say(emptyMessage);
        renderNav();
        renderStage(true);
        var card = document.getElementById("ws-q-" + missing[0].id);
        if (card && card.scrollIntoView) {
          card.scrollIntoView({ block: "center" });
        }
        return;
      }
      formNote = "";
      record.submitted = true;
      saveStore();
      var score = scoreOf(section, record);
      say("Score " + score.correct + " out of " + score.total + ".");
      renderNav();
      renderStage(false);
      window.scrollTo(0, 0);
    });
    box.append(submit, feedback);
    return box;
  }

  function boot() {
    paintHeading();
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
    var openButton = $("open-worksheets");
    var backButton = $("worksheets-back");
    var nav = $("worksheets-nav");
    if (openButton) {
      openButton.addEventListener("click", function () {
        setOpen(true);
        renderNav();
        renderStage();
        var title = $("worksheets-title");
        if (title) {
          title.tabIndex = -1;
          title.focus();
        }
      });
    }
    if (backButton) {
      backButton.addEventListener("click", function () {
        setOpen(false);
        say("");
        if (openButton) {
          openButton.focus();
        }
      });
    }
    if (nav) {
      nav.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
          return;
        }
        var list = sections();
        if (!list.length) {
          return;
        }
        event.preventDefault();
        var step = event.key === "ArrowRight" ? 1 : -1;
        sectionIndex = (sectionIndex + step + list.length) % list.length;
        armedId = "";
        formNote = "";
        renderNav();
        renderStage(false);
        window.scrollTo(0, 0);
        var next = document.getElementById("ws-tab-" + list[sectionIndex].id);
        if (next) {
          next.focus();
        }
      });
    }
  }

  function init() {
    try {
      boot();
    } catch (error) {
      // The vocabulary page stays available if the worksheet tile cannot start.
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
