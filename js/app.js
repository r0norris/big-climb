/* The children's side: choosing a climber, base camp, and practice. */
var App = { kid: null, ses: null };
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.from((r || document).querySelectorAll(s)); }
function show(view, html, stage) { document.body.dataset.view = view; document.body.dataset.stage = stage || 0; $('#app').innerHTML = html; window.scrollTo(0, 0); }
function on(sel, fn) { $$(sel).forEach(function (b) { b.addEventListener('click', function (e) { fn(b, e); }); }); }
function K() { return Store.kids[App.kid]; }
function overall(k) { return Math.floor(avgLevel(k)); }
function place(st) { return STAGES[st].at + ' ' + STAGES[st].name; }
function tone(st) { return st <= 2 ? 0 : st <= 4 ? 1 : 2; } // playful, steady, serious
function any(a) { return a[Math.floor(Math.random() * a.length)]; }

App.start = async function () {
  Store.loadLocal(); var c = Store.connect();
  if (window.claude || lsGet('sheet')) await Promise.race([c, new Promise(function (r) { setTimeout(r, 4000); })]);
  App.home(); c.then(function () { if (document.body.dataset.view === 'home') App.home(); });
};

App.home = function () {
  App.kid = null; App.ses = null; hush();
  var marks = KID_IDS.map(function (id) { var k = Store.kids[id]; return { L: k.best, c: k.colour, stage: overall(k) }; });
  show('home', '<header class="top"><h1>The Big Climb</h1><button class="plain" id="parent">Parent portal</button></header><div class="scene">' + mountain(marks, { s: 1.15, label: 'A mountain trail with a goat for each climber' }) + '</div>' +
    '<section class="ground"><h2>Who is climbing today?</h2><div class="signs">' + KID_IDS.map(function (id) {
      var k = Store.kids[id], st = overall(k);
      return '<button class="sign" data-kid="' + id + '" style="--c:' + esc(k.colour) + '">' + goatSvg({ c: esc(k.colour), stage: st }) + '<span><b>' + esc(k.name) + '</b><small>Level ' + levelNo(avgLevel(k)) + ', ' + place(st) + '</small></span></button>';
    }).join('') + '</div>' + (KID_IDS.every(function (id) { return Store.kids[id].name === Store.blank(id).name; }) ? '<p class="hello">Grown-ups: add names, school years and a place to save progress in the parent portal.</p>' : '') + voiceHtml() + '<p class="addkid"><button class="plain" id="addkid">Add climber</button></p></section>'); bindVoice();
  on('[data-kid]', async function (b) {
    var id = App.kid = b.dataset.kid; App.camp();
    if (Store.db) try { var r = K().rev; await Store.pull(id); if (App.kid === id && K().rev !== r && document.body.dataset.view === 'camp') App.camp(); } catch (e) { }
  });
  on('#parent', function () { Portal.gate(); }); on('#addkid', function () { Portal.gate(function () { Portal.add(App.home); }); });
};

/* ---------- base camp ---------- */
App.camp = function () {
  var k = K(), st = overall(k), T = tone(st), now = Date.now(), wk = weekKey(now), today = k.days[dayKey(now)], due = dueReviews(k).length; App.ses = null; hush();
  var week = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(function (l, i) { var d = new Date(wk + 'T12:00'); d.setDate(d.getDate() + i); return '<li class="' + (k.days[dayKey(d)] ? 'on' : '') + (dayKey(d) === dayKey(now) ? ' today' : '') + '">' + l + '</li>'; }).join('');
  var got = FINDS.filter(function (f) { return k.finds[f[0]]; }).length, mock = k.set.mock || avgLevel(k) >= 5.5;
  var extra = (due ? '<button class="plain" id="review">Try ' + plural(due, 'tricky one') + ' again</button>' : '') + (st >= 3 ? '<button class="plain" id="mini">10-minute test</button>' : '') + (mock ? '<button class="plain" data-paper="1">Mock paper 1: English and maths</button><button class="plain" data-paper="2">Mock paper 2: Reasoning</button>' : '');
  show('camp', '<header class="top"><button class="plain" id="home">Change climber</button><p class="metres"><b>' + comma(k.metres) + '</b> metres climbed</p></header><div class="scene">' + mountain([{ L: k.best, c: k.colour, stage: st }], { s: 1.5, label: 'A goat on the mountain trail, ' + place(st) }) + '</div><section class="ground"><div class="campgrid"><div class="go"><h1>' + esc(k.name) + ', you are ' + place(st) + (T ? '' : '!') + '</h1><p class="lvl">Level ' + levelNo(avgLevel(k)) + ' of ' + LEVELS + '</p>' +
    '<button class="big" id="daily">' + (today ? (T < 2 ? 'Climb some more' : 'Another practice set') : (T < 2 ? 'Start today’s climb' : 'Start today’s practice')) + '</button><p class="sub">' + k.set.len + ' questions, a mix of everything</p><ul class="week" aria-label="Days practised this week">' + week + '</ul></div>' +
    '<div class="subjects">' + SUBJECT_KEYS.map(function (s) { var L = k.levels[s], f = Math.floor(L); return '<button class="subj s-' + s + '" data-s="' + s + '"><b>' + SUBJECTS[s].name + '</b><span class="bar"><i style="width:' + Math.max(4, Math.round(((L - 1) * 10 + 1e-6) % 1 * 100)) + '%"></i></span><small>Level ' + levelNo(L) + ', ' + STAGES[f].name + '</small></button>'; }).join('') + '</div></div>' +
    (extra ? '<div class="extras">' + extra + '</div>' : '') +
    '<div class="finds"><h2>' + (T < 2 ? 'Things you have found' : 'Collection') + ' <small>' + got + ' of ' + FINDS.length + '</small></h2><ul>' + FINDS.map(function (f) { var n = k.finds[f[0]]; return '<li>' + findSvg(f[0], !n) + '<span>' + (n ? f[2] + (n > 1 ? ' ×' + n : '') : '?') + '</span></li>'; }).join('') + '</ul></div></section>', st);
  on('#home', App.home); on('#daily', function () { App.begin('daily'); }); on('[data-s]', function (b) { App.begin('subject', b.dataset.s); }); on('#review', function () { App.begin('review'); });
  on('#mini', function () { Exam.mini(); }); on('[data-paper]', function (b) { Exam.paper(+b.dataset.paper); });
};
function cap(s) { return s[0].toUpperCase() + s.slice(1); }
function dueReviews(k) { var t = Date.now(); return k.wrong.filter(function (w) { return t - w.t > 12 * 36e5 && Bank.byId[w.id.split(':')[0]]; }); }

/* ---------- a practice session ---------- */
var HOLD = 5; // seconds to read before answering, in a child's first climbs
App.begin = function (kind, subject) {
  var k = K(), due = dueReviews(k), n = kind === 'review' ? Math.min(due.length, 10) : k.set.len, plan = [], i;
  if (kind === 'daily') { // every subject gets a turn; the one furthest behind gets any spare places
    var order = SUBJECT_KEYS.slice().sort(function (a, b) { return k.levels[a] - k.levels[b]; });
    for (i = 0; i < n; i++) plan.push(order[i % 4]);
    due.slice(0, Math.floor(n / 4)).forEach(function (w, j) { plan[Math.min(n - 1, 2 + j * 4)] = w; });
  } else if (kind === 'review') plan = due.slice(0, n); else for (i = 0; i < n; i++) plan.push(subject);
  App.ses = { kind: kind, subject: subject || null, t: Date.now(), n: n, i: 0, plan: plan, right: 0, metres: 0, items: [], recent: [], queue: [], ups: [], from: Object.assign({}, k.levels), past: [], hold: (k.rounds || 0) < k.set.pause ? HOLD : 0 };
  if (kind === 'subject' && subject === 'english' && Math.random() < .6) App.ses.queue = passageSet(k, Math.floor(k.levels.english), n - 1);
  App.next();
};
/* all the questions on one passage, preferring one not read yet */
function passageSet(k, st, max) {
  var sets = Bank.passages[st], used = k.seen.passages || [], left = [];
  sets.forEach(function (_, i) { if (used.indexOf(st + '.' + i) < 0) left.push(i); });
  if (!left.length) { used = used.filter(function (u) { return u.indexOf(st + '.') !== 0; }); left = sets.map(function (_, i) { return i; }); }
  var p = any(left); k.seen.passages = used.concat([st + '.' + p]);
  return sets[p].slice(0, max).map(function (ix) { return Bank.make('e-read:' + st + ':' + ix, .5); });
}
function drawFor(k, s, S) {
  var L = k.levels[s], st = Math.floor(L), d = L - st, x = Math.random(), use = st;
  if (x < .12 && st > 1) { use = st - 1; d = .8; } else if (x > .85 && d > .7 && st < 6) { use = st + 1; d = .1; } // an easier one now and then, and a stretch near the top
  return Bank.draw(s, use, d, { seen: k.seen, recent: S.recent.slice(-4), weight: function (t) { var sk = k.skills[s + '|' + t.skill]; return sk ? .6 + 2.2 * (1 - rate(sk.r)) : 1.6; } });
}
App.next = function () {
  var S = App.ses, k = K(); if (!S) return; if (S.i >= S.n) return App.finish();
  if (S.q) S.past.push({ q: S.q, sel: S.items[S.items.length - 1].c, st: S.stage });
  var p = S.plan[S.i], q = null; S.review = false;
  if (S.queue.length) q = S.queue.shift(); else if (p.id) { q = Bank.make(p.id); S.review = !!q; }
  if (!q) q = drawFor(k, typeof p === 'string' ? p : 'maths', S);
  S.recent.push(q.id.split(':')[0]); S.q = q; S.tries = 0; S.sel = []; S.at = S.tryAt = Date.now(); S.away = 0; S.stage = Math.floor(k.levels[q.subject]); App.ask();
};

/* shared by practice and tests */
function optionsHtml(q, letters) {
  var b = function (o, i) { return '<button class="opt" data-i="' + i + '" aria-pressed="false"' + (q.pic ? ' aria-label="Picture ' + 'ABCDEF'[i] + '"' : '') + '>' + (letters ? '<span class="let">' + 'ABCDEF'[i] + '</span>' : '') + (q.pic ? o : '<span>' + rich(o) + '</span>') + '</button>'; };
  if (q.split) return '<div class="opts split"><div role="group" aria-label="First group">' + q.opts.slice(0, q.split).map(b).join('') + '</div><div role="group" aria-label="Second group">' + q.opts.slice(q.split).map(function (o, i) { return b(o, i + q.split); }).join('') + '</div></div>';
  var long = q.opts.reduce(function (m, o) { return Math.max(m, q.pic ? 0 : o.length); }, 0);
  return '<div class="opts ' + (q.pic ? 'pics' : q.wide || long > 18 ? 'wide' : long > 9 ? 'mid' : 'short') + '">' + q.opts.map(b).join('') + '</div>';
}
function passageHtml(p) { return '<article class="passage"><h2>' + esc(p.title) + '</h2>' + p.text.split('\n').map(function (x) { return '<p>' + rich(x) + '</p>'; }).join('') + '</article>'; }
function questionHtml(q, letters) {
  return (q.passage ? passageHtml(q.passage) : '') + '<div class="ask' + (q.big ? ' sum' : '') + '"><h1>' + rich(q.q) + '</h1></div>' + (q.fig ? '<div class="figure">' + q.fig + '</div>' : '') + optionsHtml(q, letters);
}
/* One answer replaces the last; two answers toggle, one per group where the choices are grouped */
function pick(q, sel, i) {
  var up = function (a, b) { return a - b; };
  if (q.need === 1) return [i]; if (sel.indexOf(i) >= 0) return sel.filter(function (x) { return x !== i; });
  if (q.split) return sel.filter(function (x) { return (x < q.split) !== (i < q.split); }).concat([i]).sort(up);
  return (sel.length < q.need ? sel : sel.slice(1)).concat([i]).sort(up);
}
function isRight(q, sel) { return sel.length === q.ans.length && q.ans.every(function (a) { return sel.indexOf(a) >= 0; }); }

App.ask = function () {
  var S = App.ses, k = K(), q = S.q, st = S.stage, tap = q.need === 1 && st < 5;
  show('play', '<header class="trail">' + band(st) + '<div class="run"><div class="walker" style="left:' + (S.i / S.n * 100) + '%">' + goatSvg({ c: esc(k.colour), stage: st }) + '</div></div><button class="plain" id="quit">Stop</button><p class="count">' + (S.i + 1) + ' of ' + S.n + '</p></header>' +
    '<section id="live" class="card' + (q.passage ? ' reading' : '') + '"><div class="cardtop">' + (S.past.length ? '<button class="plain" id="back">Back</button>' : '') + (S.review ? '<p class="tag">You found this one tricky before</p>' : q.stage > st ? '<p class="tag">Challenge question</p>' : '') + (canSpeak() && voiceKind() !== 'off' && st <= 4 ? '<button class="plain say" id="say">Read it to me</button>' : '') + '</div>' + questionHtml(q, st >= 4) + (tap ? '' : '<button class="big" id="check" disabled>Check</button>') + '<div id="fb" aria-live="polite"></div></section>', st);
  on('#quit', function () { App.stop(); }); on('#back', function () { App.look(S.past.length - 1); }); on('#say', function () { speak(q, true); });
  on('.opt', function (b) {
    if (b.disabled || S.done === q) return; S.sel = pick(q, S.sel, +b.dataset.i); if (tap) return App.answer();
    $$('.opt').forEach(function (o) { o.setAttribute('aria-pressed', S.sel.indexOf(+o.dataset.i) >= 0); }); $('#check').disabled = S.sel.length !== q.need;
  });
  on('#check', function () { App.answer(); }); if (S.hold) App.hold(q); if (k.set.read && st <= 2) speak(q);
};
/* the reading pause: choices can be read but not tapped until the time is up */
App.hold = function (q) {
  var S = App.ses, live = $('#live'), T = tone(S.stage), box = document.createElement('div'); box.className = 'wait';
  box.innerHTML = '<p role="status">' + (T < 2 ? 'Read the question and all the answers first.' : 'Read the question and every option first.') + '</p><p class="secs" aria-hidden="true"></p><span class="bar"><i></i></span>';
  $('.opts', live).before(box); live.classList.add('waiting'); $$('.opt', live).forEach(function (o) { o.disabled = true; });
  (function tick() {
    if (App.ses !== S || S.q !== q || !live.isConnected) return;
    if (!S.away) {
      var left = S.hold - (Date.now() - S.at) / 1000;
      if (left <= 0) {
        box.style.minHeight = box.offsetHeight + 'px'; // so the choices do not jump as a finger comes down
        live.classList.remove('waiting'); $$('.opt', live).forEach(function (o) { o.disabled = false; }); box.classList.add('ready');
        $('p', box).textContent = T < 2 ? 'Ready! Choose your answer.' : 'You can answer now.'; $('.secs', box).textContent = ''; $('i', box).style.width = '100%'; return;
      }
      $('.secs', box).textContent = Math.ceil(left); $('i', box).style.width = (1 - left / S.hold) * 100 + '%';
    }
    setTimeout(tick, 200);
  })();
};
/* Back: earlier questions in this climb, to look at but not change. The clock stops meanwhile. */
App.look = function (n) {
  var S = App.ses, p = S.past[n], live = $('#live'), old = $('#past'); if (old) old.remove(); hush();
  if (!p) { // return to the question being worked on
    var gone = Date.now() - S.away; S.at += gone; S.tryAt += gone; S.away = 0; live.hidden = false;
    $('.trail .count').textContent = (S.past.length + 1) + ' of ' + S.n; $('#back').focus({ preventScroll: true }); window.scrollTo(0, 0); return;
  }
  if (!S.away) S.away = Date.now(); live.hidden = true; $('.trail .count').textContent = (n + 1) + ' of ' + S.n;
  var q = p.q, el = document.createElement('section'), ok = isRight(q, p.sel); el.id = 'past'; el.className = 'card' + (q.passage ? ' reading' : ''); el.tabIndex = -1;
  el.innerHTML = '<div class="cardtop">' + (n ? '<button class="plain" id="earlier">Back</button>' : '') + '<p class="tag">' + (ok ? 'You got this one right' : 'You missed this one first time') + '</p><button class="plain say" id="later">' + (n === S.past.length - 1 ? 'Return to question ' + (S.past.length + 1) : 'Forward') + '</button></div>' + questionHtml(q, p.st >= 4) + '<div class="msg ' + (ok ? 'good' : 'bad') + '"><p>' + rich(q.why) + '</p></div>';
  live.before(el);
  $$('.opt', el).forEach(function (o) { var i = +o.dataset.i; o.disabled = true; if (q.ans.indexOf(i) >= 0) o.classList.add('yes'); else if (p.sel.indexOf(i) >= 0) o.classList.add('no'); });
  on('#earlier', function () { App.look(n - 1); }); on('#later', function () { App.look(n + 1); }); el.focus({ preventScroll: true }); window.scrollTo(0, 0);
};
/* how long it should take just to read this question and its choices, in seconds */
function readTime(q, S) {
  var last = S.past[S.past.length - 1], words = function (t) { return t.split(/\s+/).length; }, per = [.5, .35, .25][tone(S.stage)];
  var t = 2 + per * (words(q.q) + (q.pic ? q.opts.length * 2 : words(q.opts.join(' ')))); t = Math.max(5, Math.min(12, t));
  if (q.passage && !(last && last.q.passage && last.q.passage.title === q.passage.title)) t += Math.min(40, per * .6 * words(q.passage.text));
  return S.hold ? Math.max(t, S.hold + 3) : t; // with the pause on, a tap within three seconds of it ending is a rush
}
var RUSH = ['Whoa, speedy hooves! Read the whole question. Then read every answer before you choose.', 'That was quick. Read the whole question, then read every answer before you choose.', 'You answered quickly. Read the question in full, then every option, before you choose.'];
var SAY = {
  yes: [['High hoof! That’s right!', 'Bleat-iful work!', 'Yes! You goat it!', 'Boing! Spot on!', 'Right! The goat does a wiggle.'], ['Spot on.', 'Yes, well worked out.', 'That’s it. Onwards.', 'Exactly right.'], ['Correct.', 'Correct. Good method.', 'Yes, that is right.']],
  again: [['Ooh, not that one. Have another go!', 'Nearly! Try again.', 'Oops-a-daisy. One more go!'], ['Not this time. Look again and have one more try.', 'Close. Check it and try once more.']],
  no: [['That was a tricky one. Look:', 'Never mind! Here’s how it works:'], ['Not quite. Here’s how it works:', 'A hard one. Here’s the way to do it:'], ['Not correct. Read the method:', 'Incorrect. Here is the working:']]
};
App.answer = function () {
  var S = App.ses, k = K(), q = S.q, st = S.stage, ok = isRight(q, S.sel), T = tone(st); if (S.done === q) return;
  if (!S.tries) { // only the first try counts towards progress
    S.first = ok; S.right += ok ? 1 : 0;
    var sec = (Date.now() - S.at) / 1000, r = applyAnswer(k, q, ok, sec, Date.now(), S.sel, { review: S.review });
    if (r.up) S.ups.push([q.subject, r.up]); S.items.push({ q: q.id, c: S.sel, ok: ok ? 1 : 0, s: Math.round(Math.min(sec, 600)) });
  }
  var rushed = !ok && (Date.now() - S.tryAt) / 1000 < (S.tries ? 4 : readTime(q, S)), slow = rushed ? '<p class="rush">' + RUSH[T] + '</p>' : '';
  S.tries++; S.tryAt = Date.now(); if (rushed && k.set.read && st <= 2) say(RUSH[T]);
  if (!ok && S.tries === 1 && T < 2 && q.opts.length > 2) { // one more go for the younger stages
    if (q.need === 1) { var b = $('.opt[data-i="' + S.sel[0] + '"]'); b.disabled = true; b.classList.add('no'); }
    else { $$('.opt').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); }); $('#check').disabled = true; }
    S.sel = []; Store.keep(App.kid); $('#fb').innerHTML = '<div class="msg again"><p><b>' + any(SAY.again[T]) + '</b></p>' + slow + '</div>'; $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return;
  }
  S.done = q; var m = ok ? (S.first ? (q.stage > st ? 15 : 10) : 4) : 1; S.metres += m; k.metres += m; S.i++; Store.keep(App.kid); if (!rushed) hush();
  $$('.opt').forEach(function (o) { var i = +o.dataset.i; o.disabled = true; if (q.ans.indexOf(i) >= 0) o.classList.add('yes'); else if (S.sel.indexOf(i) >= 0) o.classList.add('no'); });
  var c = $('#check'), w = $('.walker'); if (c) c.remove();
  if (ok) { w.classList.add('hop'); if (k.set.sound && st < 5) chime(); } w.style.left = (S.i / S.n * 100) + '%';
  $('#fb').innerHTML = '<div class="msg ' + (ok ? 'good' : 'bad') + '"><p><b>' + (ok ? any(SAY.yes[T]) : any(SAY.no[T])) + '</b></p>' + slow + '<p>' + rich(q.why) + '</p></div><button class="big" id="next">' + (S.i >= S.n ? 'Finish' : 'Next') + '</button>';
  var n = $('#next'); n.addEventListener('click', App.next); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
};
function saveSession(S, extra) {
  if (S.items.length) Store.addSession(App.kid, Object.assign({ t: S.t, end: Date.now(), kind: S.kind, subject: S.subject, n: S.items.length, right: S.right, items: S.items }, extra));
  return Store.save(App.kid);
}
App.stop = function () { var S = App.ses; if (S && S.items.length) saveSession(S); App.camp(); };
function prize(k) {
  var st = overall(k), pool = FINDS.filter(function (f) { return f[1] <= st; }), fresh = pool.filter(function (f) { return !k.finds[f[0]]; }), f = any(fresh.length ? fresh : pool);
  k.finds[f[0]] = (k.finds[f[0]] || 0) + 1; return f;
}
App.finish = function () {
  var S = App.ses, k = K(), st = overall(k), T = tone(st), f = prize(k), pct = S.right / S.n; hush(); k.rounds = (k.rounds || 0) + 1; saveSession(S);
  var line = pct === 1 ? ['Every single one right!', 'Full marks.', 'Full marks.'][T] : pct >= .7 ? ['What a climb!', 'Strong climbing today.', 'A good set.'][T] : ['Phew, that was steep! Well done for sticking at it.', 'A steep one today, and you kept going.', 'A demanding set. Go over the ones you missed.'][T];
  show('done', '<div class="scene">' + mountain([{ L: k.best, c: k.colour, stage: st }], { s: 1.5 }) + '</div><section class="ground"><div class="result"><h1>' + line + '</h1><p class="score"><b>' + S.right + '</b> of ' + S.n + ' right first time. <b>' + S.metres + '</b> metres climbed.</p>' +
    S.ups.map(function (u) { return '<p class="up">' + SUBJECTS[u[0]].name + ' has reached ' + STAGES[u[1]].name + (T < 2 ? '!' : '.') + '</p>'; }).join('') +
    SUBJECT_KEYS.filter(function (s) { return levelNo(k.levels[s]) > levelNo(S.from[s]) && !S.ups.some(function (u) { return u[0] === s; }); }).map(function (s) { return '<p class="up">' + SUBJECTS[s].name + ': up to level ' + levelNo(k.levels[s]) + (T < 2 ? '!' : '.') + '</p>'; }).join('') +
    '<div class="prize">' + findSvg(f[0]) + '<p>' + (T < 2 ? 'You found something: ' : 'Added to your collection: ') + '<b>' + f[2] + '</b></p></div><button class="big" id="camp">Back to base camp</button></div></section>', st);
  App.ses = null; on('#camp', App.camp);
};

/* ---------- sound ---------- */
function canSpeak() { return 'speechSynthesis' in window; }
function hush() { try { speechSynthesis.cancel(); } catch (e) { } }
function spoken(t) { return t.replace(/\*\*/g, '').replace(/_{3,}/g, ' something ').replace(/−/g, ' take away ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/ = \?/g, ' equals what?').replace(/\+/g, ' add ').replace(/, \?/g, ', what?').replace(/…/g, ' what?'); }
function speak(q, asked) {
  if (!canSpeak()) return;
  var t = (q.passage && asked && q.stage <= 2 ? q.passage.title + '. ' + q.passage.text + ' … ' : '') + (q.say ? q.say + '?' : spoken(q.q));
  if (!q.pic && !q.hideRead && (!q.passage || q.stage === 1)) t += ' … ' + q.opts.join('. ');
  say(t);
}
function say(t) {
  if (!canSpeak() || voiceKind() === 'off') return; hush();
  var p = pickVoice(voiceKind());
  // one sentence at a time, because Chrome cuts off long speech
  (t.match(/(?:[^.!?…]|\.(?=\d))+[.!?…]*[”"’)]*\s*/g) || [t]).forEach(function (part) {
    if (!/[a-z0-9]/i.test(part)) return;
    var u = new SpeechSynthesisUtterance(part.trim()); u.lang = 'en-GB'; u.rate = .9; u.pitch = p.pitch; if (p.voice) u.voice = p.voice; speechSynthesis.speak(u);
  });
}
/* The voice is chosen on the home screen and kept on this device, because each device has its own voices. */
var LADY = /\b(female|kate|serena|stephanie|martha|sonia|libby|maisie|hazel|susan|abbi|bella|hollie|olivia|amy|emma|flo|shelley|sandy)\b/i, MAN = /\b(male|daniel|oliver|jamie|arthur|malcolm|ryan|thomas|george|alfie|elliot|ethan|noah|brian|reed|eddy|rocko)\b/i;
function voiceKind() { var v = lsGet('voice'); return v === 'man' || v === 'off' ? v : 'lady'; }
function pickVoice(kind) {
  var want = kind === 'man' ? MAN : LADY, other = kind === 'man' ? LADY : MAN;
  var all = speechSynthesis.getVoices().filter(function (v) { return /^en[-_]GB/i.test(v.lang) && !/grand(ma|pa)/i.test(v.name) && (v.localService || navigator.onLine); });
  var score = function (v) { // the most natural-sounding first, the robotic ones last
    var n = v.name + ' ' + v.voiceURI;
    return /premium|natural|neural/i.test(n) ? 8 : /enhanced/i.test(n) ? 6 : /\b(martha|arthur)\b/i.test(n) ? 5 : /google/i.test(n) ? 4 : /\b(flo|shelley|sandy|reed|eddy|rocko)\b/i.test(n) ? 0 : 3;
  };
  var best = function (a) { return a.slice().sort(function (x, y) { return score(y) - score(x); })[0]; };
  var v = best(all.filter(function (x) { return want.test(x.name); }));
  if (v) return { voice: v, pitch: 1.05 };
  // no such voice here: use another British one, pitched higher or lower
  v = best(all.filter(function (x) { return !other.test(x.name); })) || best(all);
  return { voice: v || null, pitch: kind === 'man' ? .75 : 1.35 };
}
function voiceHtml() {
  return canSpeak() ? '<div class="voice" role="group" aria-label="Reading voice"><span>Reading voice</span>' + [['lady', 'Lady'], ['man', 'Man'], ['off', 'Off']].map(function (o) { return '<button data-voice="' + o[0] + '" aria-pressed="' + (voiceKind() === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>' : '';
}
function bindVoice() {
  on('[data-voice]', function (b) {
    lsSet('voice', b.dataset.voice); hush(); $$('[data-voice]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    say('Hello! Shall we go for a climb?');
  });
}
if (canSpeak()) speechSynthesis.getVoices(); // browsers load the list only once asked
var ac;
function chime() {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    [[660, 0], [880, .1]].forEach(function (n) { var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + n[1]; o.type = 'triangle'; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .28); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .3); });
  } catch (e) { }
}
