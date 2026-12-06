/* Progress: always kept on this device, and also in the artifact's database (inside Claude) or a Google Sheet (as a website, see sheet.js). */
var Store = { kids: {}, family: null, db: null, status: 'local', pending: [] };
var KID_IDS = ['a', 'b']; // the first two, then any a parent adds (see Store.roster). Real names are typed in and never appear in the code
var COLOURS = ['#2f6fc0', '#e0641c', '#8a4fbf', '#0f7f86', '#cf3a78', '#8a5a1e'];
function schoolStart() { var d = new Date(); return d.getFullYear() - (d.getMonth() < 8 ? 1 : 0); }
Store.blank = function (id) {
  var R = id === 'a', l = 1; // everyone starts in the Meadow
  return {
    name: R ? 'Climber 1' : 'Climber 2', y1: schoolStart(), colour: COLOURS[R ? 0 : 1], rev: 0,
    levels: { maths: l, english: l, verbal: l, shapes: l }, best: l,
    n: { maths: 0, english: 0, verbal: 0, shapes: 0 }, last: { maths: [], english: [], verbal: [], shapes: [] },
    skills: {}, seen: {}, wrong: [], rounds: 0, metres: 0, finds: {}, days: {}, hist: {}, mocks: [],
    set: { len: 10, read: true, sound: true, mock: false, pause: 10 } // pause: how many finished climbs keep the reading pause
  };
};
/* The published standard for tests sat in September 2026; a parent can change it when a new one is set. */
Store.blankFamily = function () { return { rev: 0, pin: '', kids: [], pass: { total: 345, min: 111, year: 2026 } }; };
function lsGet(k) { try { return JSON.parse(localStorage.getItem('climb-' + k)); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem('climb-' + k, JSON.stringify(v)); } catch (e) { } }
function withBlank(b, v) { if (!v) return b; var o = Object.assign({}, b, v); if (b.set) o.set = Object.assign({}, b.set, v.set); return o; }
function clone(x) { return JSON.parse(JSON.stringify(x)); }
function wait(p, ms) { return Promise.race([p, new Promise(function (_, no) { setTimeout(function () { no(new Error('timeout')); }, ms); })]); }

Store.loadLocal = function () {
  Store.family = withBlank(Store.blankFamily(), lsGet('family'));
  KID_IDS.concat(Store.family.kids).forEach(function (id) { var d = lsGet(id); if (d || KID_IDS.indexOf(id) >= 0) Store.kids[id] = withBlank(Store.blank(id), d); }); Store.roster();
  Store.pending = (lsGet('pending') || []).filter(function (p) { return Store.kids[p.kid]; });
};
/* Added climbers are listed in family.kids. One is shown only once its record is on this device, so a blank copy can never replace real progress. */
Store.roster = function () { KID_IDS = ['a', 'b'].concat(Store.family.kids.filter(function (id) { return Store.kids[id]; })); };
function union(a, b) { return a.concat((b || []).filter(function (x) { return a.indexOf(x) < 0; })); }
Store.addKid = function (name, y1) {
  var id = 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), k = Store.blank(id);
  k.name = name; k.y1 = y1; k.colour = COLOURS[KID_IDS.length % COLOURS.length]; Store.kids[id] = k;
  Store.family.kids = Store.family.kids.concat([id]); Store.roster(); Store.save(id); Store.save('family'); return id;
};
Store.pullAll = function () { return Promise.all(KID_IDS.concat(['family']).map(Store.pull)); };
Store.connect = async function () {
  var sheet = lsGet('sheet'), inside = window.claude && window.claude.use; if (!inside && !sheet) return;
  Store.status = 'connecting';
  try {
    Store.db = inside ? await wait(window.claude.use('db'), 11000) : Sheet.db(sheet);
    if (!Store.db) { Store.status = 'local'; return; }
    Store.status = 'synced';
    await Store.pullAll();
    Store.flush();
  } catch (e) { Store.status = Store.db ? 'offline' : 'local'; }
};
Store.path = function (id) { return id === 'family' ? 'settings/family' : 'kids/' + id; };
Store.get = function (id) { return id === 'family' ? Store.family : Store.kids[id]; };
Store.take = function (id, d) { if (id === 'family') Store.family = withBlank(Store.blankFamily(), d); else Store.kids[id] = withBlank(Store.blank(id), d); lsSet(id, Store.get(id)); };
/* newest copy wins; anything newer on this device is sent up */
Store.pull = async function (id) {
  if (!Store.db) return;
  var snap = await wait(Store.db.doc(Store.path(id)).get(), 25000), mine = Store.get(id), theirs = snap.exists ? clone(snap.data()) : null;
  if (id === 'family' && theirs) { // climbers added on either device are kept
    var kids = union(theirs.kids || [], mine.kids);
    for (var i = 0; i < kids.length; i++) if (!Store.kids[kids[i]]) { var s = await wait(Store.db.doc(Store.path(kids[i])).get(), 25000); if (s.exists) Store.take(kids[i], clone(s.data())); }
    mine = Store.family; kids = union(kids, mine.kids); // one may have been added while waiting
    if ((theirs.rev || 0) > (mine.rev || 0)) { Store.take(id, theirs); Store.family.kids = kids; Store.roster(); if (kids.length > (theirs.kids || []).length) Store.save(id); else lsSet(id, Store.family); return; }
    mine.kids = kids; Store.roster(); lsSet(id, mine);
    if (kids.length > (theirs.kids || []).length) { Store.save(id); return; }
  }
  if (theirs && (theirs.rev || 0) > (mine.rev || 0)) {
    Store.take(id, theirs);
  } else if (mine.rev && (!theirs || theirs.rev < mine.rev)) Store.push(id);
};
addEventListener('online', function () { if (Store.db && !App.ses) Store.pullAll().then(function () { Store.status = 'synced'; Store.flush(); }, function () { }); });
var chain = Promise.resolve(); // one write at a time
Store.push = function (id) {
  if (!Store.db) return chain;
  var body = clone(Store.get(id)); // as it is now, not when its turn comes
  chain = chain.then(function () { return wait(Store.db.doc(Store.path(id)).set(body), 25000); }).then(function () { Store.status = 'synced'; }, function () { Store.status = 'offline'; });
  return chain;
};
Store.keep = function (id) { Store.get(id).rev = Date.now(); lsSet(id, Store.get(id)); }; // this device only, after every answer
Store.save = function (id) { Store.keep(id); return Store.push(id); };
Store.addSession = function (id, s) {
  Store.pending.push({ kid: id, key: 's' + s.t, s: s });
  if (!Store.db) Store.pending = Store.pending.slice(-120);
  lsSet('pending', Store.pending); return Store.flush();
};
Store.flush = function () {
  if (!Store.db) return chain;
  Store.pending.slice().forEach(function (p) {
    if (p.busy) return; p.busy = true;
    chain = chain.then(function () { return wait(Store.db.doc('kids/' + p.kid + '/sessions/' + p.key).set(clone(p.s)), 25000); }).then(function () {
      Store.pending = Store.pending.filter(function (x) { return x !== p; }); lsSet('pending', Store.pending.map(function (x) { return { kid: x.kid, key: x.key, s: x.s }; }));
    }, function () { p.busy = false; Store.status = 'offline'; });
  });
  return chain;
};
Store.sessions = async function (id) {
  var local = Store.pending.filter(function (p) { return p.kid === id; }).map(function (p) { return p.s; }), out = [];
  if (Store.db) try { out = (await wait(Store.db.collection('kids/' + id + '/sessions').orderBy('t', 'desc').limit(40).get(), 25000)).docs.map(function (d) { return d.data(); }); } catch (e) { Store.status = 'offline'; }
  var ts = out.map(function (s) { return s.t; });
  return out.concat(local.filter(function (s) { return ts.indexOf(s.t) < 0; })).sort(function (a, b) { return b.t - a.t; });
};

/* ---------- learning model ---------- */
function dayKey(t) { var d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function weekKey(t) { var d = new Date(t); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return dayKey(d); }
function avgLevel(k) { return SUBJECT_KEYS.reduce(function (a, s) { return a + k.levels[s]; }, 0) / 4; }
function rate(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
/* o: {review, test}. Moves the level and returns what changed, so the page can celebrate it.
   The first 20 answers in a subject move quickly to find the right level; after that a stage takes at least 125 right answers, and usually 300 or more in all. */
var LEVELS = 60; // ten numbered levels in each of the six stages
function levelNo(L) { return clamp(Math.floor((L - 1) * 10 + 1e-6) + 1, 1, LEVELS); }
function applyAnswer(k, q, ok, sec, now, chosen, o) {
  o = o || {}; var s = q.subject, L = k.levels[s], st = Math.floor(L), res = {}, key = s + '|' + q.skill;
  var sk = k.skills[key] || (k.skills[key] = { a: 0, c: 0, r: [], t: 0 });
  sk.a++; if (ok) sk.c++; sk.r = sk.r.concat([ok ? 1 : 0]).slice(-12); sk.t = now; sk.st = q.stage;
  var dk = dayKey(now), d = k.days[dk] || (k.days[dk] = [0, 0, 0]);
  d[0]++; if (ok) d[1]++; d[2] += Math.min(180, Math.round(sec));
  if (!ok) { k.wrong = k.wrong.filter(function (w) { return w.id !== q.id; }); k.wrong.push({ id: q.id, c: chosen || [], t: now }); k.wrong = k.wrong.slice(-80); }
  else if (o.review) k.wrong = k.wrong.filter(function (w) { return w.id !== q.id; });
  if (!o.review && !o.test) {
    k.n[s]++; var settling = k.n[s] <= 20, up = settling ? .05 : .008, down = settling ? .08 : .02;
    if (q.stage > st) { if (ok) L += up * 1.5; }
    else { k.last[s] = k.last[s].concat([ok ? 1 : 0]).slice(-20); L += ok ? (q.stage < st ? up / 2 : up) : -down; }
    if (L >= st + 1) { if (st < 6 && k.last[s].length >= 10 && rate(k.last[s]) >= .8) { res.up = st + 1; k.last[s] = []; } else L = st + .99; }
    else if (L < st) { if (st > 1 && k.last[s].length >= 12 && rate(k.last[s]) < .45) { L = st - .3; k.last[s] = []; res.down = 1; } else L = st; }
    k.levels[s] = Math.round(L * 1000) / 1000;
  }
  k.best = Math.max(k.best || 1, avgLevel(k));
  k.hist[weekKey(now)] = SUBJECT_KEYS.map(function (x) { return Math.round(k.levels[x] * 100) / 100; });
  return res;
}
/* school calendar: 2.3 means a third of the way through Year 2 */
function schoolYears(k, t) { return (new Date(t || Date.now()) - new Date(k.y1, 8, 1)) / (365.25 * 864e5) + 1; }
function yearName(k, t) { var y = Math.floor(schoolYears(k, t)); return y < 0 ? 'Pre-school' : y < 1 ? 'Reception' : 'Year ' + y; }
function testYear(k) { return k.y1 + 5; }
/* A steady climb from the start of Year 1 to most of the way through 11+ work by the test. This app's own guide. */
function pace(k, t) { return 1 + 5.7 * (schoolYears(k, t) - 1) / 5.03; }
