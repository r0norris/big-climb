/* Shared helpers and the question-bank registry.
   Every question is re-creatable from its id, "<type>:<stage>:<seed>", so the
   app can bring a missed question back later and show it to a parent. */
var Bank = { types: [], byId: {} };

var SUBJECTS = {
  maths:   { name: 'Maths',   long: 'Maths' },
  english: { name: 'English', long: 'English' },
  verbal:  { name: 'Words & logic', long: 'Verbal reasoning' },
  shapes:  { name: 'Shapes & patterns', long: 'Non-verbal and spatial reasoning' }
};
var SUBJECT_KEYS = ['maths', 'english', 'verbal', 'shapes'];

/* type: {id, subject, skill, stages:[..], make(r, stage, d)} or {.., items:{stage:[..]}, make(r, stage, d, item)} */
Bank.add = function (type) { Bank.types.push(type); Bank.byId[type.id] = type; };

/* ---------- seeded random ---------- */
function Rng(seed) {
  var s = (seed * 2654435761) >>> 0 || 1;
  function next() { // mulberry32
    s = (s + 0x6D2B79F5) >>> 0;
    var t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  var r = {
    f: next,
    int: function (a, b) { return a + Math.floor(next() * (b - a + 1)); },
    pick: function (a) { return a[Math.floor(next() * a.length)]; },
    shuffle: function (a) {
      a = a.slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(next() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    },
    some: function (a, n) { return r.shuffle(a).slice(0, n); },
    chance: function (p) { return next() < p; }
  };
  return r;
}

/* ---------- building questions ---------- */
function optCount(stage) { return stage <= 1 ? 3 : stage <= 4 ? 4 : 5; }

/* options from a right answer and wrong ones; wrong ones are de-duplicated and topped up */
function choose(r, stage, right, wrongs, o) {
  o = o || {};
  var n = o.n || optCount(stage), list = [], seen = {};
  seen[String(right)] = 1;
  wrongs.forEach(function (w) { if (w !== null && w !== undefined && !seen[String(w)] && list.length < n - 1) { seen[String(w)] = 1; list.push(w); } });
  var all = r.shuffle([right].concat(list));
  return { opts: all.map(String), ans: [all.indexOf(right)] };
}

/* numeric options: likely slips first, then near misses */
function numOpts(r, stage, right, slips, o) {
  o = o || {};
  var fmt = o.fmt || function (x) { return comma(x); }, min = o.min === undefined ? 0 : o.min;
  var n = o.n || optCount(stage), step = o.step || 1, pool = [], seen = {};
  function ok(x) { return isFinite(x) && x >= min && (o.max === undefined || x <= o.max) && !seen[fmt(x)] && (!o.whole || x === Math.floor(x)); }
  seen[fmt(right)] = 1;
  r.shuffle(slips || []).forEach(function (x) { x = fix(x); if (pool.length < n - 1 && ok(x)) { seen[fmt(x)] = 1; pool.push(x); } });
  var k = 1, guard = 0;
  while (pool.length < n - 1 && guard++ < 200) {
    var c = fix(right + (r.chance(.5) ? 1 : -1) * k * step);
    if (ok(c)) { seen[fmt(c)] = 1; pool.push(c); }
    if (guard % 2 === 0) k++;
  }
  var all = pool.concat([right]).sort(function (a, b) { return a - b; });
  return { opts: all.map(fmt), ans: [all.indexOf(right)] };
}

function fix(x) { return Math.round(x * 1e6) / 1e6; }
function comma(x) {
  var s = String(Math.abs(fix(x))).split('.');
  s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (x < 0 ? '−' : '') + s.join('.');
}
function money(p) { return p < 100 ? p + 'p' : '£' + comma(Math.floor(p / 100)) + '.' + String(p % 100).padStart(2, '0'); }
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function lcm(a, b) { return a * b / gcd(a, b); }
function frac(n, d) { var g = gcd(n, d); return d / g === 1 ? String(n / g) : n / g + '/' + d / g; }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
/* text to HTML: escapes, then draws a/b as a stacked fraction and ___ as a gap */
function rich(s) {
  return esc(s)
    .replace(/(^|[^\d/])(\d+)\/(\d+)(?![\d/])/g, '$1<span class="fr"><span>$2</span><span>$3</span></span>')
    .replace(/_{3,}/g, '<span class="gap" aria-label="blank"></span>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\n/g, '<br>');
}
function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
/* a number between a and b that grows with d (0..1), with a little spread */
function grow(r, d, a, b) { var mid = a + (b - a) * d, s = (b - a) * .3; return Math.round(clamp(mid + (r.f() - .5) * 2 * s, a, b)); }

/* ---------- making and picking ---------- */
Bank.make = function (id, d) {
  var p = id.split(':'), type = Bank.byId[p[0]], stage = +p[1], seed = +p[2];
  if (!type) return null;
  if (p[3] !== undefined) d = +p[3] / 10;
  if (d === undefined) d = .5;
  d = Math.round(d * 10) / 10;
  var r = Rng(seed * 31 + stage * 7 + hash(type.id)), item;
  if (type.items) {
    var list = type.items[stage];
    if (!list || !list.length) return null;
    item = list[seed % 1000 % list.length]; // the last three digits are the item, so lists can grow
  }
  var q = type.make(r, stage, d, item);
  q.id = type.id + ':' + stage + ':' + seed + ':' + Math.round(d * 10);
  q.subject = type.subject; q.skill = q.skill || type.skill; q.stage = stage;
  q.need = q.ans.length;
  return q;
};
function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h % 100003; }

Bank.typesFor = function (subject, stage) {
  return Bank.types.filter(function (t) { return t.subject === subject && (t.items ? t.items[stage] && t.items[stage].length : t.stages.indexOf(stage) >= 0); });
};

/* a fresh question. seen: {typeKey: [item indexes already used]} is updated for written items */
Bank.draw = function (subject, stage, d, o) {
  o = o || {};
  var types = Bank.typesFor(subject, stage).filter(function (t) { return !t.passage || o.passages; });
  var recent = o.recent || [];
  var fresh = types.filter(function (t) { return recent.indexOf(t.id) < 0; });
  if (!fresh.length) fresh = types;
  var weight = o.weight || function () { return 1; }, total = 0, w = fresh.map(function (t) { var x = weight(t); total += x; return x; });
  var pick = Math.random() * total, i = 0;
  while (i < fresh.length - 1 && (pick -= w[i]) > 0) i++;
  return Bank.drawType(fresh[i], stage, d, o.seen);
};
Bank.drawType = function (t, stage, d, seen) {
  var seed;
  if (t.items) {
    var key = t.id + stage, n = t.items[stage].length, used = (seen && seen[key]) || [], left = [];
    for (var i = 0; i < n; i++) if (used.indexOf(i) < 0) left.push(i);
    if (!left.length) { used = used.slice(-Math.floor(n / 3)); for (i = 0; i < n; i++) if (used.indexOf(i) < 0) left.push(i); }
    var idx = left[Math.floor(Math.random() * left.length)];
    if (seen) seen[key] = used.concat([idx]);
    seed = idx + 1000 * Math.floor(Math.random() * 50);
  } else seed = Math.floor(Math.random() * 1e6) + 1;
  return Bank.make(t.id + ':' + stage + ':' + seed, d);
};
