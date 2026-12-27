/* Tap-through story. No scrolling: one screen at a time, buttons move you on. */
(function () {
  var cfg = window.CONFIG;
  var screensEl = document.getElementById('screens');
  var muteBtn = document.getElementById('mute');

  /* ---------- sounds ---------- */
  var muted = false;
  var sounds = {
    tap: new Audio('assets/audio/tap.mp3'),
    pop: new Audio('assets/audio/pop.mp3'),
    tease: new Audio('assets/audio/tease.mp3')
  };
  Object.keys(sounds).forEach(function (k) {
    sounds[k].preload = 'auto';
    sounds[k].volume = k === 'pop' ? 0.28 : (k === 'tease' ? 0.3 : 0.22);
  });
  function play(name) {
    if (muted) return;
    var s = sounds[name];
    if (!s) return;
    try { s.currentTime = 0; } catch (e) {}
    var p = s.play();
    if (p && p.catch) p.catch(function () {});
  }
  if (muteBtn) {
    muteBtn.addEventListener('click', function () {
      muted = !muted;
      muteBtn.classList.toggle('is-muted', muted);
      muteBtn.setAttribute('aria-pressed', String(!muted));
      muteBtn.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
      if (!muted) play('pop');
    });
  }

  /* ---------- text ---------- */
  function get(path) {
    return path.split('.').reduce(function (o, k) {
      return o && o[k] !== undefined ? o[k] : '';
    }, cfg);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-bind]'), function (el) {
    var v = get('screens.' + el.getAttribute('data-bind'));
    if (v) el.textContent = v;
  });
  document.title = cfg.site.title;

  /* ---------- letter ---------- */
  var paras = cfg.letter.paragraphs.slice();
  var split = cfg.letter.splitAt || Math.ceil(paras.length / 2);
  var sig = cfg.letter.signature ? '<p class="note__sign">' + cfg.letter.signature + '</p>' : '';
  var part1 = paras.slice(0, split);
  var part2 = paras.slice(split);

  function fillLetter(el, list, withSig) {
    if (!el) return;
    el.innerHTML = list.map(function (t) { return '<p>' + t + '</p>'; }).join('') + (withSig ? sig : '');
    el.classList.toggle('note__body--lead', !withSig);
  }
  fillLetter(document.querySelector('[data-letter="1"]'), part1, false);
  fillLetter(document.querySelector('[data-letter="2"]'), part2, true);

  /* ---------- photos ---------- */
  var preload = [];
  function setPhoto(key, data) {
    var img = document.querySelector('[data-photo="' + key + '"]');
    var cap = document.querySelector('[data-caption="' + key + '"]');
    if (img) { img.src = data.src; img.alt = data.alt || ''; }
    if (cap) cap.textContent = data.caption || '';
    preload.push(data.src);
  }
  setPhoto('charm1', cfg.photos.charm1);
  setPhoto('charm2', cfg.photos.charm2);

  var wall = document.getElementById('wall');
  if (wall) {
    cfg.photos.wall.forEach(function (p, i) {
      var fig = document.createElement('figure');
      fig.className = 'polaroid polaroid--' + (i + 1);
      fig.innerHTML =
        '<span class="peg" aria-hidden="true"></span>' +
        '<img src="' + p.src + '" alt="' + (p.alt || '') + '">' +
        '<figcaption>' + (p.caption || '') + '</figcaption>';
      wall.appendChild(fig);
      preload.push(p.src);
    });
  }
  preload.forEach(function (src) { var i = new Image(); i.src = src; });

  /* ---------- screens ---------- */
  var current = 'opener';

  function screenEl(name) {
    return document.querySelector('[data-screen="' + name + '"]');
  }
  function show(name) {
    if (name === current) return;
    var from = screenEl(current);
    var to = screenEl(name);
    if (!to) return;
    if (from) from.classList.remove('is-active');
    to.classList.add('is-active');
    current = name;
    if (name === 'quiz') { quizStage = 0; paintQuiz(); }
    var pill = to.querySelector('.pill');
    if (pill && pill.focus) pill.focus({ preventScroll: true });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (btn) {
    btn.addEventListener('click', function () {
      play('tap');
      show(btn.getAttribute('data-go'));
    });
  });

  /* ---------- the joke ---------- */
  var quizStage = 0;
  var quizLine = document.querySelector('[data-quiz-line]');
  var quizBtn = document.querySelector('[data-quiz-btn]');
  function paintQuiz() {
    if (!quizLine || !quizBtn) return;
    var q = cfg.screens.quiz;
    quizLine.textContent = quizStage === 0 ? q.question : q.answer;
    quizBtn.textContent = quizStage === 0 ? q.ask : q.next;
    quizLine.classList.toggle('is-answer', quizStage === 1);
  }
  if (quizBtn) {
    quizBtn.addEventListener('click', function () {
      if (quizStage === 0) { quizStage = 1; paintQuiz(); play('pop'); }
      else { play('tap'); show('close'); }
    });
  }
  paintQuiz();

  /* ---------- the don't-touch tag ---------- */
  function hearts(el) {
    var r = el.getBoundingClientRect();
    for (var i = 0; i < 7; i++) {
      var h = document.createElement('span');
      h.className = 'heart-pop';
      h.textContent = '\u2665';
      h.style.left = (r.left + r.width / 2) + 'px';
      h.style.top = (r.top + r.height / 2) + 'px';
      h.style.setProperty('--dx', (Math.random() * 92 - 46).toFixed(0) + 'px');
      h.style.animationDelay = (i * 28) + 'ms';
      document.body.appendChild(h);
      (function (node) { setTimeout(function () { node.remove(); }, 1250); })(h);
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-prank]'), function (wrap) {
    var btn = wrap.querySelector('.tag');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      play('tease');
      hearts(btn);
    });
  });

  /* ---------- start ---------- */
  var first = screenEl('opener');
  if (first) first.classList.add('is-active');

  /* keyboard, for whoever opens it on a laptop */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      var active = screenEl(current);
      var pill = active && active.querySelector('.pill');
      if (pill) { e.preventDefault(); pill.click(); }
    }
    if (e.key === 'ArrowLeft') {
      var back = { yes: 'opener', greet: 'yes', envelope: 'greet', letter1: 'envelope', letter2: 'letter1', wall: 'letter2', gift: 'wall', quiz: 'gift', close: 'quiz' }[current];
      if (back) { e.preventDefault(); show(back); }
    }
  });
})();
