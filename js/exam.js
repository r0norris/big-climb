/* Timed tests: a 10-minute test at the child's own level, and mock papers laid out like the Kent Test.
   Section timings follow the 2028-entry familiarisation booklet. Question numbers are this app's choice: they are not published. */
var Exam = { x: null, timer: null };

function examPick(subject, stage, n, k, only) {
  var out = [], recent = [], types = {}; // spread the question types as widely as possible
  for (var i = 0; i < n; i++) {
    var q = only ? Bank.drawType(Bank.byId[only[i % only.length]], stage, .5 + Math.random() * .5, k.seen) : Bank.draw(subject, stage, .5 + Math.random() * .5, { seen: k.seen, recent: recent.slice(-6), weight: function (t) { return 1 / (1 + 3 * (types[t.id] || 0)); } });
    var id = q.id.split(':')[0]; recent.push(id); types[id] = (types[id] || 0) + 1; out.push(q);
  }
  return out;
}
Exam.mini = function () {
  var k = K(), qs = []; SUBJECT_KEYS.forEach(function (s) { qs = qs.concat(examPick(s, Math.floor(k.levels[s]), 3, k)); });
  Exam.begin({ kind: 'mini', title: '10-minute test', parts: [{ name: 'A mix of everything', min: 10, qs: qs }] });
};
Exam.paper = function (p) {
  var k = K(), parts;
  if (p === 1) parts = [{ name: 'English', key: 'english', min: 25, qs: passageSet(k, 6, 7).concat(passageSet(k, 6, 7), examPick('english', 6, 11, k)) }, { name: 'Maths', key: 'maths', min: 25, qs: examPick('maths', 6, 25, k) }];
  else parts = [{ name: 'Verbal reasoning', key: 'verbal', min: 20, qs: examPick('verbal', 6, 20, k) },
    { name: 'Shapes: sequences and differences', key: 'shapes', min: 5, qs: examPick('shapes', 6, 6, k, ['s-seq', 's-oddrule']) }, { name: 'Shapes: grids and links', key: 'shapes', min: 5, qs: examPick('shapes', 6, 6, k, ['s-grid', 's-changes']) },
    { name: 'Shapes: reflecting, turning and folding', key: 'shapes', min: 5, qs: examPick('shapes', 6, 6, k, ['s-reflect', 's-rotate', 's-fold']) }, { name: 'Shapes: cubes and nets', key: 'shapes', min: 5, qs: examPick('shapes', 6, 6, k, ['s-nets', 's-views']) }];
  Exam.begin({ kind: 'paper' + p, title: 'Mock paper ' + p + ': ' + (p === 1 ? 'English and maths' : 'Reasoning'), parts: parts });
};
Exam.begin = function (x) { x.t = Date.now(); x.p = 0; x.parts.forEach(function (p) { p.sel = p.qs.map(function () { return []; }); p.sec = p.qs.map(function () { return 0; }); p.flag = {}; }); Exam.x = x; Exam.intro(); };
Exam.intro = function () {
  var x = Exam.x, p = x.parts[x.p];
  show('exam', '<section class="paper intro"><p class="sub">' + x.title + (x.parts.length > 1 ? ', part ' + (x.p + 1) + ' of ' + x.parts.length : '') + '</p><h1>' + p.name + '</h1><p><b>' + p.qs.length + '</b> questions, <b>' + p.min + '</b> minutes.</p><ul><li>You will not be told which answers are right until the end.</li><li>If you get stuck, flag the question and move on. You can go back.</li><li>Answer everything. There are no marks off for a wrong answer, so make your best choice.</li><li>Some questions ask for two answers. Read carefully.</li></ul><p class="row"><button class="big" id="go">Start the clock</button><button class="plain" id="leave">Not now</button></p></section>', 6);
  on('#go', function () { p.i = 0; p.end = Date.now() + p.min * 6e4; p.at = Date.now(); Exam.draw(); clearInterval(Exam.timer); Exam.timer = setInterval(Exam.tick, 500); });
  on('#leave', function () { if (x.p) Exam.finish(); else { Exam.x = null; App.camp(); } });
};
Exam.tick = function () {
  var x = Exam.x; if (!x) return clearInterval(Exam.timer); var p = x.parts[x.p], left = Math.max(0, Math.ceil((p.end - Date.now()) / 1000)), el = $('#clock');
  if (el) { el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); el.classList.toggle('low', left <= 60); } if (!left) Exam.next();
};
Exam.leaveQ = function () { var p = Exam.x.parts[Exam.x.p]; p.sec[p.i] += (Date.now() - p.at) / 1000; p.at = Date.now(); };
Exam.go = function (i) { Exam.leaveQ(); Exam.x.parts[Exam.x.p].i = i; Exam.draw(); };
Exam.sheet = function (p) { return p.qs.map(function (q, i) { return '<button data-go="' + i + '" class="' + (p.sel[i].length === q.need ? 'done' : '') + (p.flag[i] ? ' flag' : '') + (i === p.i ? ' now' : '') + '" aria-label="Question ' + (i + 1) + (p.flag[i] ? ', flagged' : '') + '">' + (i + 1) + '</button>'; }).join(''); };
Exam.draw = function () {
  var x = Exam.x, p = x.parts[x.p], q = p.qs[p.i], last = p.i === p.qs.length - 1;
  show('exam', '<header class="exambar"><p>' + p.name + '</p><p id="clock" role="timer"></p><button class="plain" id="end">Finish part</button></header><section class="paper' + (q.passage ? ' reading' : '') + '"><p class="sub">Question ' + (p.i + 1) + ' of ' + p.qs.length + '</p>' + questionHtml(q, true) + '<p class="row"><button class="plain" id="prev"' + (p.i ? '' : ' disabled') + '>Back</button><button class="plain" id="flag" aria-pressed="' + !!p.flag[p.i] + '">' + (p.flag[p.i] ? 'Flagged' : 'Flag it') + '</button><button class="big" id="fwd">' + (last ? 'Check and finish' : 'Next') + '</button></p></section><nav class="sheet" aria-label="Answer sheet">' + Exam.sheet(p) + '</nav>', 6);
  var mark = function () { $$('.opt').forEach(function (o) { o.setAttribute('aria-pressed', p.sel[p.i].indexOf(+o.dataset.i) >= 0); }); }, nav = function () { $('.sheet').innerHTML = Exam.sheet(p); on('[data-go]', function (b) { Exam.go(+b.dataset.go); }); };
  mark(); nav(); Exam.tick(); on('.opt', function (b) { p.sel[p.i] = pick(q, p.sel[p.i], +b.dataset.i); mark(); nav(); });
  on('#prev', function () { Exam.go(p.i - 1); }); on('#fwd', function () { if (last) Exam.confirm(); else Exam.go(p.i + 1); }); on('#end', Exam.confirm);
  on('#flag', function (b) { p.flag[p.i] = !p.flag[p.i]; b.textContent = p.flag[p.i] ? 'Flagged' : 'Flag it'; b.setAttribute('aria-pressed', p.flag[p.i]); nav(); });
};
Exam.confirm = function () {
  var p = Exam.x.parts[Exam.x.p], miss = p.qs.filter(function (q, i) { return p.sel[i].length !== q.need; }).length, fl = Object.keys(p.flag).filter(function (i) { return p.flag[i]; }).length;
  dialog('<h2>Finish this part?</h2><p>' + (miss ? plural(miss, 'question') + ' without a full answer. ' : 'Every question is answered. ') + (fl ? plural(fl, 'question') + ' flagged. ' : '') + 'You cannot come back to it.</p><p class="row"><button class="big" id="yes">Finish</button><button class="plain" data-close>Keep working</button></p>');
  on('#yes', function () { closeDialog(); Exam.next(); });
};
Exam.next = function () { var x = Exam.x; clearInterval(Exam.timer); closeDialog(); Exam.leaveQ(); x.p++; if (x.p < x.parts.length) Exam.intro(); else Exam.finish(); };
Exam.finish = function () {
  var x = Exam.x, k = K(), now = Date.now(), items = [], right = 0, parts = {}, miss = []; clearInterval(Exam.timer); Exam.x = null;
  x.parts.slice(0, x.p).forEach(function (p) {
    p.qs.forEach(function (q, i) {
      var ok = isRight(q, p.sel[i]), P = parts[q.subject] || (parts[q.subject] = [0, 0]); P[1]++; if (ok) { P[0]++; right++; } else miss.push([q, p.sel[i]]);
      applyAnswer(k, q, ok, p.sec[i], now, p.sel[i], { test: true }); items.push({ q: q.id, c: p.sel[i], ok: ok ? 1 : 0, s: Math.round(p.sec[i]) });
    });
  });
  var full = x.p === x.parts.length, m = right * 10; k.metres += m; if (full) { k.mocks = k.mocks.concat([{ t: now, kind: x.kind, parts: parts }]).slice(-60); prize(k); }
  saveSession({ t: x.t, kind: x.kind, subject: null, right: right, items: items });
  show('exam', '<section class="paper"><p class="sub">' + x.title + '</p><h1>' + right + ' out of ' + items.length + '</h1><div class="parts">' + SUBJECT_KEYS.filter(function (s) { return parts[s]; }).map(function (s) { var v = parts[s], c = Math.round(v[0] / v[1] * 100); return '<div class="prow"><span>' + SUBJECTS[s].long + '</span><span class="bar"><i style="width:' + c + '%"></i></span><b>' + v[0] + '/' + v[1] + '</b></div>'; }).join('') + '</div><p>You kept going against the clock, and that is a skill in itself. Going over the ones you missed is the most useful thing to do next.</p><p class="row"><button class="big" id="camp">Back to base camp</button></p>' +
    (miss.length ? '<h2>Questions to go over</h2>' + miss.map(function (w) { return reviewHtml(w[0], w[1]); }).join('') : '') + '</section>', 6);
  on('#camp', App.camp);
};
/* a question with the answer given and the right answer; used here and in the portal */
function reviewHtml(q, sel, meta) {
  var list = function (a) { return a.length ? a.map(function (i) { return q.pic ? '<span class="cell">' + q.opts[i] + '</span>' : '<b>' + rich(q.opts[i] || '') + '</b>'; }).join(q.pic ? '' : ' and ') : '<b>no answer</b>'; };
  return '<article class="rev">' + (meta ? '<p class="sub">' + meta + '</p>' : '') + (q.passage ? '<details><summary>Read “' + esc(q.passage.title) + '”</summary>' + passageHtml(q.passage) + '</details>' : '') + '<p class="rq">' + rich(q.q) + '</p>' + (q.fig ? '<div class="figure">' + q.fig + '</div>' : '') + '<div class="ans"><div><span>Answered</span> ' + list(sel || []) + '</div><div><span>Right answer</span> ' + list(q.ans) + '</div></div><p>' + rich(q.why) + '</p></article>';
}

/* ---------- dialogs ---------- */
var backTo = null;
function dialog(html) {
  backTo = document.activeElement; var d = $('#dialog'); d.innerHTML = '<div class="shade"><div class="box" role="dialog" aria-modal="true" tabindex="-1">' + html + '</div></div>';
  $$('[data-close]', d).forEach(function (b) { b.addEventListener('click', closeDialog); }); ($('input', d) || $('.box', d)).focus();
}
function closeDialog() { $('#dialog').innerHTML = ''; if (backTo && backTo.isConnected) backTo.focus(); backTo = null; }
document.addEventListener('keydown', function (e) {
  var b = $('#dialog .box'); if (!b) return; if (e.key === 'Escape') return closeDialog();
  if (e.key === 'Tab') { var f = $$('button,input,select', b); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
});
