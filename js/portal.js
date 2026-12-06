/* The parent portal: where each child is, what to work on, and how that compares with the 11+ standard. */
var Portal = { kid: 'a', example: false };
var TARGET = 80; // per cent right in mock papers: this app's own goal, not an official mark

var TIPS = {
  'Counting': 'Count stairs, peas and conkers, touching each one.', 'Adding and taking away': 'Roll two dice and add or subtract them. Ask how they worked it out.', 'Number sense': 'Play “I’m thinking of a number” with more and less.', 'Number patterns': 'Count in steps on car journeys, forwards and back.', 'Doubles and halves': 'Share snacks fairly and double the recipe.', 'Shapes': 'Hunt for shapes on a walk and count the sides.', 'Time': 'Use a clock with hands and ask when things start and finish.', 'Money': 'Let them pay with coins and work out the change.', 'Word problems': 'Have them tell you the story back before doing any sum.', 'Missing numbers': 'Cover one number in a sum and ask what is hiding.', 'Times tables': 'Five minutes a day on one table beats an hour at the weekend.', 'Dividing': 'Turn each division round: “how many 6s make 42?”', 'Written multiplying': 'Split the number into tens and ones on paper.', 'Place value': 'Write a long number and ask what each digit is worth.', 'Negative numbers': 'Draw a thermometer and hop up and down it.', 'Fractions': 'Fold paper strips to see which fractions match.', 'Decimals': 'Line up prices in a column and add a shopping list.', 'Percentages': 'Find 10% first, then build everything else from it.', 'Measuring': 'Cook together and swap between g and kg, ml and litres.', 'Area and perimeter': 'Measure a room: skirting board is perimeter, carpet is area.', 'Angles': 'Learn two facts by heart: a line is 180°, a triangle is 180°.', 'Coordinates': 'Play battleships: along first, then up.', 'Charts and tables': 'Ask questions about a football table or timetable.', 'Averages': 'Share out the total equally: that is the mean.', 'Factors and primes': 'Arrange counters into rectangles. Primes only make a line.', 'Order of operations': 'Circle the multiplying and dividing before starting.', 'Algebra': 'Work backwards: undo the last thing first.', 'Ratio': 'Mix squash 1 to 5 and scale it up for a jug.',
  'Spelling': 'Pick five words a week. Look, cover, write, check.', 'Grammar': 'Read the sentence aloud. The ear often spots the slip.', 'Punctuation': 'Read aloud and pause where the commas go.', 'Vocabulary': 'Keep a list of new words from books and use one at dinner.', 'Word forms': 'Take one word and build its family: care, careful, carelessly.', 'Reading': 'Ask “how do you know?” and have them find the line that proves it.',
  'Opposites': 'Swap opposites at teatime: you say one, they say the other.', 'Building words': 'Look for small words hiding inside long ones.', 'Word meanings': 'Talk about words with two meanings, such as novel or grave.', 'Linking ideas': 'Ask them to say the link in a full sentence first.', 'Odd ones out': 'Find three things that go together, then name the group.', 'Letter patterns': 'Write the alphabet along the top of the page and hop along it.', 'Codes': 'Send each other secret notes with every letter moved on one.', 'Number logic': 'Try adding, then multiplying, then “and a bit more”.', 'Logic puzzles': 'Draw a quick line or table rather than holding it all in the head.',
  'Shape codes': 'Find two pictures that share a letter, then spot what else they share.', 'Patterns': 'Make bead or brick patterns and ask what comes next.', 'Same and different': 'Play spot the difference and name each change.', 'Sequences': 'Follow one feature at a time and ignore the rest.', 'Grids': 'Check across the rows, then down the columns.', 'Shape links': 'Say what changed out loud before looking at the answers.', 'Turning shapes': 'Trace the shape and turn the tracing paper.', 'Reflections': 'Use a small mirror on the dashed line.', 'Folding paper': 'Fold and hole-punch real paper, and guess before opening it.', 'Cubes and 3D': 'Build the pile with bricks and walk round it.', 'Nets and cubes': 'Cut up a cereal box and fold it back together.'
};

/* ---------- getting in ---------- */
Portal.gate = function (next) { // next: what to do once the PIN is right, if not open the portal
  var f = Store.family, set = !f.pin;
  dialog('<h2>' + (set ? 'Choose a parent PIN' : 'Parent PIN') + '</h2><p>' + (set ? 'Four digits, to keep small climbers out. It is not strong security.' : 'Enter your four digits.') + '</p><form id="pinform"><input id="pin" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="Four-digit PIN"><p class="err" id="pinerr" role="alert"></p><p class="row"><button class="big">' + (set ? 'Save and open' : 'Open') + '</button><button type="button" class="plain" data-close>Cancel</button></p></form>' + (set ? '' : '<button class="link" id="forgot">Forgotten it?</button>'));
  $('#pinform').addEventListener('submit', function (e) {
    e.preventDefault(); var v = $('#pin').value;
    if (!/^\d{4}$/.test(v)) { $('#pinerr').textContent = 'Use exactly four digits.'; return; }
    if (set) { f.pin = v; Store.save('family'); } else if (v !== f.pin) { $('#pinerr').textContent = 'That is not the right PIN.'; $('#pin').select(); return; }
    closeDialog(); (next || Portal.open)();
  });
  on('#forgot', function () {
    var a = 23 + Math.floor(Math.random() * 60), b = 17 + Math.floor(Math.random() * 60);
    dialog('<h2>Set a new PIN</h2><p>To show you are the grown-up, what is ' + a + ' × ' + b + '?</p><form id="sumform"><input id="sum" inputmode="numeric" autocomplete="off" aria-label="Answer"><p class="err" id="sumerr" role="alert"></p><p class="row"><button class="big">Continue</button><button type="button" class="plain" data-close>Cancel</button></p></form>');
    $('#sumform').addEventListener('submit', function (e) { e.preventDefault(); if (+$('#sum').value.replace(/,/g, '') === a * b) { Store.family.pin = ''; Portal.gate(next); } else $('#sumerr').textContent = 'Not quite. A calculator is allowed.'; });
  });
};
Portal.open = async function () {
  if (App.kid) Portal.kid = App.kid; Portal.example = false; App.kid = null; Portal.draw();
  if (Store.db) { try { await Store.pullAll(); } catch (e) { Store.status = 'offline'; } if (document.body.dataset.view === 'portal' && !Portal.busy) Portal.draw(); }
};

Portal.add = function (done) {
  dialog('<h2>Add a climber</h2><form id="addform"><div class="stack"><label for="a-name">Name<input id="a-name" maxlength="20" autocomplete="off"></label><label for="a-y1">Starts or started Year 1<select id="a-y1">' + yearOpts(schoolStart()).map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === schoolStart() ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label></div><p class="note">Everyone starts in the Meadow. For an older child, choose higher levels in the parent portal’s settings.</p><p class="err" id="adderr" role="alert"></p><p class="row"><button class="big">Add climber</button><button type="button" class="plain" data-close>Cancel</button></p></form>');
  $('#addform').addEventListener('submit', function (e) {
    e.preventDefault(); var n = $('#a-name').value.trim(), same = KID_IDS.some(function (id) { return Store.kids[id].name.toLowerCase() === n.toLowerCase(); });
    if (!n || same) { $('#adderr').textContent = n ? 'There is already a climber called ' + n + '.' : 'Type a name first.'; $('#a-name').focus(); return; }
    var id = Store.addKid(n, +$('#a-y1').value); closeDialog(); done(id);
  });
};

/* ---------- an example child, so the page can be seen full ---------- */
Portal.sample = function (id) {
  var k = Store.blank(id), now = Date.now(), ses = []; k.name = Store.kids[id].name; k.y1 = schoolStart() - (id === 'a' ? 1 : 0); k.set.len = 10;
  var gift = { maths: .9, english: .74, verbal: .84, shapes: .87 };
  for (var d = 83; d >= 0; d--) {
    var t = now - d * 864e5; if ((d * 7 + 3) % 10 < 4) continue;
    var S = { recent: [] }, items = [], right = 0;
    for (var i = 0; i < k.set.len; i++) {
      var s = SUBJECT_KEYS[i % 4], q = drawFor(k, s, S); S.recent.push(q.id.split(':')[0]);
      var p = gift[s] - .05 * (k.levels[s] - 2) * (id === 'a' ? 1 : 0) - (/Time|Spelling|Codes|Reflections/.test(q.skill) ? .28 : 0), ok = Math.random() < p, c = ok ? q.ans : [(q.ans[0] + 1) % q.opts.length];
      applyAnswer(k, q, ok, 15 + Math.random() * 30, t, c); if (ok) right++; items.push({ q: q.id, c: c, ok: ok ? 1 : 0, s: 20 });
    }
    ses.unshift({ t: t, end: t + 5 * 6e4, kind: 'daily', n: items.length, right: right, items: items });
  }
  return { k: k, ses: ses.slice(0, 40) };
};

/* ---------- reading the numbers ---------- */
function since(k, from, to) { var a = [0, 0, 0, 0]; Object.keys(k.days).forEach(function (d) { var t = new Date(d + 'T12:00').getTime(); if (t >= from && t < to) { a[0] += k.days[d][0]; a[1] += k.days[d][1]; a[2] += k.days[d][2]; a[3]++; } }); return a; }
function skillList(k) { return Object.keys(k.skills).map(function (x) { var p = x.split('|'), s = k.skills[x]; return { subject: p[0], skill: p[1], a: s.a, pct: Math.round(rate(s.r) * 100), n: s.r.length, st: s.st }; }).filter(function (s) { return s.n >= 5; }); }
function levelName(L) { var f = Math.floor(L), d = L - f; return (d < .34 ? 'early ' : d < .67 ? 'middle of ' : 'end of ') + (f === 6 ? '11+ level' : STAGES[f].year); }
function headline(k) {
  var tot = SUBJECT_KEYS.reduce(function (a, s) { return a + k.n[s]; }, 0), N = k.name; if (!tot) return N + ' has not started climbing yet'; if (tot < 40) return 'Still finding ' + N + '’s level: ' + plural(tot, 'answer') + ' so far';
  var by = SUBJECT_KEYS.slice().sort(function (a, b) { return k.levels[b] - k.levels[a]; }), y = Math.max(1, schoolYears(k)), top = by[0], low = by[3], gap = k.levels[top] - k.levels[low];
  var A = avgLevel(k) - y, w = A > .6 ? 'ahead of' : A > -.35 ? 'in line with' : 'behind';
  return N + ' is ' + w + ' ' + (schoolYears(k) < 1 ? 'the start of Year 1' : yearName(k)) + (gap > .3 ? ', strongest in ' + SUBJECTS[top].long.toLowerCase().replace('english', 'English') + ' with ' + SUBJECTS[low].long.toLowerCase().replace('english', 'English') + ' to work on' : ' and level across all four subjects');
}

/* ---------- the page ---------- */
Portal.draw = async function () {
  var ex = Portal.example ? Portal.sample(Portal.kid) : null, k = ex ? ex.k : Store.kids[Portal.kid], now = Date.now(), W = 7 * 864e5, f = Store.family, start = new Date(weekKey(now) + 'T00:00').getTime();
  var tw = since(k, start, start + W), lw = since(k, start - W, start), m4 = since(k, now - 4 * W, now + 864e5), yr = schoolYears(k), pc = pace(k), left = new Date(testYear(k), 8, 10) - now, ly = Math.floor(left / (365.25 * 864e5)), lm = Math.round(left / (30.44 * 864e5)) % 12;
  var st = { synced: Sheet.offered() ? 'Saved to your Google Sheet' : 'Saved to your Claude account', connecting: 'Connecting…', offline: 'Cannot reach your ' + (Sheet.offered() ? 'Google Sheet' : 'account') + '. Saved on this device and will sync later.', local: 'Saved on this device only' }[Store.status];
  var pos = function (L) { return clamp((L - 1) / 6 * 100, 0, 100); };
  var sk = skillList(k), weak = sk.filter(function (s) { return s.pct < 75; }).sort(function (a, b) { return a.pct - b.pct; }).slice(0, 6), strong = sk.filter(function (s) { return s.pct >= 85; }).sort(function (a, b) { return b.pct - a.pct || b.a - a.a; }).slice(0, 6);
  show('portal', '<header class="ptop"><div class="tabs" role="group" aria-label="Choose a child">' + KID_IDS.map(function (id) { return '<button data-kid="' + id + '" aria-pressed="' + (id === Portal.kid) + '">' + esc(Store.kids[id].name) + '</button>'; }).join('') + '<button id="addkid">Add climber</button></div><p class="sync">' + st + (Sheet.offered() && Store.status === 'local' ? '. <a href="#sheet" id="tosheet">Set up saving</a>' : '') + '</p><button class="plain" id="out">Back to the climb</button></header>' +
    (ex ? '<p class="exbar">This is made-up data to show a full page. Nothing here is saved. <button class="link" id="exoff">Show real progress</button></p>' : '') +
    '<div class="pwrap"><h1>' + esc(headline(k)) + '</h1>' + (!ex && !Object.keys(k.days).length ? '<p class="lead">This page fills in as ' + esc(k.name) + ' practises. <button class="link" id="exon">See an example</button></p>' : '') +
    '<dl class="stats"><div><dt>This week</dt><dd>' + plural(tw[0], 'question') + '<small>' + plural(tw[3], 'day') + ', ' + Math.round(tw[2] / 60) + ' min. Last week ' + lw[0] + '</small></dd></div><div><dt>Right first time</dt><dd>' + (m4[0] ? Math.round(m4[1] / m4[0] * 100) + '%' : 'None yet') + '<small>Last 4 weeks. 70 to 85% is the sweet spot</small></dd></div><div><dt>Overall level</dt><dd>' + cap(levelName(avgLevel(k))) + '<small>Level ' + levelNo(avgLevel(k)) + ' of ' + LEVELS + '. At school: ' + yearName(k) + '</small></dd></div><div><dt>Until the test</dt><dd>' + (left > 0 ? (ly ? plural(ly, 'year') + ' ' : '') + plural(lm, 'month') : 'Passed') + '<small>September ' + testYear(k) + ', start of Year 6</small></dd></div></dl>' +

    '<section><h2>Working level in each subject</h2><div class="ladder"><div class="lhead"><span><span class="yphone">Year</span></span><div>' + [1, 2, 3, 4, 5, 6].map(function (s) { return '<span>' + STAGES[s].year.replace('Year ', '<span class="ywide">Year </span>') + '</span>'; }).join('') + '</div></div>' + SUBJECT_KEYS.map(function (s) {
      var L = k.levels[s]; return '<div class="lrow" tabindex="0" data-tip="' + esc(SUBJECTS[s].long + ': ' + levelName(L) + '. ' + plural(k.n[s], 'answer') + ', ' + (k.last[s].length ? Math.round(rate(k.last[s]) * 100) + '% of the last ' + k.last[s].length + ' right' : 'just starting this level')) + '"><span>' + SUBJECTS[s].long + '</span><div class="track"><i style="width:' + Math.max(1, pos(L)) + '%"></i><em class="school" style="left:' + pos(yr) + '%"></em><em class="pace" style="left:' + pos(pc) + '%"></em></div></div>';
    }).join('') + '<p class="key"><span><i class="kb"></i>Working level</span><span><i class="ks"></i>School year today</span><span><i class="kp"></i>Steady 11+ pace</span></p></div><p class="note">The test comes at the very start of Year 6, so 11+ work has to run a little ahead of school. The pace line is this app’s guide to a steady climb, not an official measure.</p></section>' +

    '<section class="two"><div><h2>Work on next</h2>' + (weak.length ? '<ul class="skills">' + weak.map(function (s) { return skillRow(s, true); }).join('') + '</ul>' : '<p class="note">' + (sk.length ? 'Nothing is below 75% at the moment.' : 'Topics appear here after five answers each.') + '</p>') + '</div><div><h2>Going well</h2>' + (strong.length ? '<ul class="skills">' + strong.map(function (s) { return skillRow(s); }).join('') + '</ul>' : '<p class="note">Topics at 85% or better appear here.</p>') + '</div></section>' +
    (sk.length ? '<details class="all"><summary>All ' + sk.length + ' topics practised</summary><div class="scroll"><table><thead><tr><th>Topic</th><th>Subject</th><th>Level</th><th>Answers</th><th>Recent</th></tr></thead><tbody>' + sk.sort(function (a, b) { return a.subject.localeCompare(b.subject) || a.pct - b.pct; }).map(function (s) { return '<tr><td>' + esc(s.skill) + '</td><td>' + SUBJECTS[s.subject].name + '</td><td>' + STAGES[s.st].year + '</td><td>' + s.a + '</td><td>' + s.pct + '%</td></tr>'; }).join('') + '</tbody></table></div></details>' : '') +

    '<section class="two"><div><h2>Questions answered each week</h2><div class="chart" id="weeks"></div></div><div><h2>Overall level, week by week</h2><div class="chart" id="line"></div></div></section>' +

    '<section class="standard"><h2>The standard to reach</h2><div class="two"><div><p class="bigfig"><b>' + esc(f.pass.total) + '</b> in total, with no score below <b>' + esc(f.pass.min) + '</b></p><p>That was the Kent grammar school standard for tests sat in September ' + esc(f.pass.year) + '. There are three scores: English, maths and reasoning.' + (f.pass.year === 2026 ? ' The year before, it was 332 and 108. It is reset every year, so expect it to move before ' + testYear(k) + '.' : '') + '</p>' + scale(f.pass) + '</div><div><h3>Mock papers</h3>' + mocks(k) + '</div></div>' +
    '<ul class="facts"><li>Scores are adjusted for age, so no app or practice paper can tell you a child’s real score. Use ' + TARGET + '% in every part of a mock as a working goal. It is this app’s target, not an official one.</li><li>A weak subject cannot be hidden. Some children above the total miss out because one score is too low.</li><li>The company writing the test changes for September 2028 entry, to Quest Assessments. The mocks here follow its sample booklet: English 25 minutes, maths 25, verbal reasoning 20, then shape puzzles in 4 to 5 minute bursts.</li><li>There is also a 40-minute writing task, 10 of them for planning. It is unmarked but can be looked at in borderline cases. This app does not cover it.</li><li>If you live outside Kent, check each school’s rules for families from other counties. A pass does not guarantee a place.</li></ul><p class="note">Check the latest at <a href="https://www.kent.gov.uk/education-and-children/schools/school-places/kent-test" target="_blank" rel="noopener">Kent County Council</a> and <a href="https://twgsb.org.uk/join-us/student-admissions/year-7-admission-faqs" target="_blank" rel="noopener">Tunbridge Wells Grammar School for Boys</a>.</p></section>' +

    '<section><h2>Questions to go over together</h2><div id="wrongs"></div></section><section><h2>Recent sessions</h2><div id="sessions"><p class="note">Loading…</p></div></section>' + (ex ? '' : Sheet.html() + settings(k, f)) + '</div>');

  on('[data-kid]', function (b) { Portal.kid = b.dataset.kid; Portal.draw(); }); on('#out', App.home); on('#exon', function () { Portal.example = true; Portal.draw(); }); on('#exoff', function () { Portal.example = false; Portal.draw(); });
  weeksChart(k); lineChart(k); wrongs(k, 4); tips(); on('#addkid', function () { Portal.add(function (id) { Portal.kid = id; Portal.example = false; Portal.busy = false; Portal.draw(); }); }); if (!ex) { bindSettings(k); Sheet.bind(); } on('#tosheet', function (b, e) { e.preventDefault(); if (Portal.example) { Portal.example = false; Portal.draw(); } $('#sheet').scrollIntoView(); });
  var id = Portal.kid, list = ex ? ex.ses : await Store.sessions(id); if (Portal.kid !== id || !$('#sessions')) return;
  $('#sessions').innerHTML = list.length ? '<div class="scroll"><table><thead><tr><th>When</th><th>What</th><th>Right first time</th><th>Time</th></tr></thead><tbody>' + list.slice(0, 12).map(function (s) { return '<tr><td>' + day(s.t) + '</td><td>' + (KINDS[s.kind] || 'Practice') + (SUBJECTS[s.subject] ? ': ' + SUBJECTS[s.subject].name : '') + '</td><td>' + Number(s.right) + ' of ' + Number(s.n) + '</td><td>' + Math.max(1, Math.round((s.end - s.t) / 6e4)) + ' min</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="note">No sessions yet.</p>';
};
function day(t) { return new Date(t).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
function skillRow(s, tip) { return '<li><div><b>' + esc(s.skill) + '</b><span>' + SUBJECTS[s.subject].name + ', ' + STAGES[s.st].year + '</span></div><div class="bar"><i style="width:' + s.pct + '%"></i></div><b class="pct">' + s.pct + '%</b>' + (tip && TIPS[s.skill] ? '<p>' + TIPS[s.skill] + '</p>' : '') + '</li>'; }
/* 69 to 141: the range each paper is marked on */
function scale(p) {
  var x = function (v) { return (v - 69) / 72 * 100; }, av = Math.round(p.total / 3);
  return '<div class="scale" role="img" aria-label="Each paper is scored from 69 to 141. 100 is average, ' + esc(p.min) + ' is the minimum and the total needs an average of ' + av + '"><div class="sbar"><i style="left:' + x(p.min) + '%"></i></div><span class="up" style="left:' + x(av) + '%"><b>' + av + '</b> average needed</span><span style="left:0">69</span><span style="left:' + x(100) + '%">100 typical</span><span style="left:' + (x(p.min) + 4) + '%">' + esc(p.min) + ' min</span><span class="end">141</span><em style="left:' + x(av) + '%"></em></div>';
}
function mocks(k) {
  var m = k.mocks.filter(function (x) { return /^paper/.test(x.kind); }).slice(-6).reverse(); if (!m.length) return '<p class="note">No full mocks yet. They unlock for ' + esc(k.name) + ' near 11+ level, or you can switch them on in the settings below. There is no hurry: Year 5 is a sensible time to begin.</p>';
  return '<div class="scroll"><table><thead><tr><th>Date</th><th>Part</th><th>Score</th><th>Goal</th></tr></thead><tbody>' + m.map(function (x) { return Object.keys(x.parts).map(function (s) { var v = x.parts[s], p = Math.round(v[0] / v[1] * 100); return '<tr><td>' + day(x.t) + '</td><td>' + SUBJECTS[s].long + '</td><td>' + v[0] + '/' + v[1] + ' (' + p + '%)</td><td>' + (p >= TARGET ? 'Met' : TARGET - p + ' points to go') + '</td></tr>'; }).join(''); }).join('') + '</tbody></table></div>';
}
function wrongs(k, n) {
  var all = k.wrong.slice().reverse(), list = all.slice(0, n).map(function (w) { var q = Bank.make(w.id); return q ? reviewHtml(q, w.c, SUBJECTS[q.subject].name + ', ' + esc(q.skill) + ', ' + day(w.t)) : ''; });
  $('#wrongs').innerHTML = all.length ? '<p class="note">These come back in the daily climb until they are answered correctly.</p><div class="revs">' + list.join('') + '</div>' + (all.length > n ? '<button class="plain" id="morew">Show more (' + (all.length - n) + ')</button>' : '') : '<p class="note">Nothing to go over.</p>';
  on('#morew', function () { wrongs(k, n + 8); });
}

/* ---------- charts ---------- */
function weekList(n) { var out = [], d = new Date(weekKey(Date.now()) + 'T12:00'); d.setDate(d.getDate() - 7 * (n - 1)); for (var i = 0; i < n; i++) { out.push(dayKey(d)); d.setDate(d.getDate() + 7); } return out; }
function short(d) { return new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }
function draw(el, f) { var go = function () { if (el.clientWidth) { el.innerHTML = f(el.clientWidth, 220); tips(); } }; go(); var ro = new ResizeObserver(function () { if (el.isConnected) { if (el._w !== el.clientWidth) { el._w = el.clientWidth; go(); } } else ro.disconnect(); }); ro.observe(el); }
function weeksChart(k) {
  var ws = weekList(10), v = ws.map(function (w) { var t = new Date(w + 'T00:00').getTime(); return since(k, t, t + 7 * 864e5 + 36e5 * 2); }), max = Math.max.apply(0, v.map(function (x) { return x[0]; })); if (!max) { $('#weeks').innerHTML = '<p class="note">No practice in the last ten weeks.</p>'; return; }
  var step = [5, 10, 20, 50, 100, 200].filter(function (s) { return max / s <= 4; })[0] || 500, top = Math.ceil(max / step) * step;
  draw($('#weeks'), function (W, H) {
    var l = 34, b = 28, t = 10, iw = (W - l) / 10, y = function (n) { return t + (H - t - b) * (1 - n / top); }, s = ''; for (var g = 0; g <= top; g += step) s += '<path d="M' + l + ' ' + y(g) + 'H' + W + '" stroke="#e1e5ea"/><text x="' + (l - 6) + '" y="' + (y(g) + 4) + '" text-anchor="end">' + g + '</text>';
    v.forEach(function (x, i) { var X = l + i * iw + iw * .2, w = iw * .6, h = y(0) - y(x[0]); if (h) s += '<path d="M' + X + ' ' + y(0) + 'v' + -Math.max(0, h - 4) + 'q0-4 4-4h' + (w - 8) + 'q4 0 4 4V' + y(0) + 'z" fill="#2569a8"/>'; s += '<rect x="' + (l + i * iw) + '" y="0" width="' + iw + '" height="' + H + '" fill="transparent" tabindex="0" data-tip="Week of ' + short(ws[i]) + ': ' + plural(x[0], 'question') + (x[0] ? ', ' + Math.round(x[1] / x[0] * 100) + '% right, ' + plural(x[3], 'day') : '') + '"/>'; if (i % 3 === 0) s += '<text x="' + (X + w / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + short(ws[i]) + '</text>'; });
    return '<svg width="' + W + '" height="' + H + '" role="img" aria-label="Questions answered in each of the last ten weeks">' + s + '</svg>';
  });
}
function lineChart(k) {
  var keys = Object.keys(k.hist).sort().slice(-26); if (keys.length < 2) { $('#line').innerHTML = '<p class="note">Needs two weeks of practice.</p>'; return; }
  var pts = keys.map(function (w) { return { w: w, t: new Date(w + 'T12:00').getTime(), L: rate(k.hist[w]) }; }), P = pts.map(function (p) { return Math.max(1, pace(k, p.t)); }), all = pts.map(function (p) { return p.L; }).concat(P), lo = Math.floor(Math.min.apply(0, all) * 2) / 2, hi = Math.ceil(Math.max.apply(0, all) * 2 + .1) / 2; if (hi - lo < 1) hi = lo + 1;
  draw($('#line'), function (W, H) {
    var l = 52, r = 12, t = 12, b = 28, x = function (p) { return l + (W - l - r) * (p.t - pts[0].t) / (pts[pts.length - 1].t - pts[0].t); }, y = function (v) { return t + (H - t - b) * (1 - (v - lo) / (hi - lo)); }, s = '';
    for (var g = Math.ceil(lo); g <= hi; g++) if (g < 7) s += '<path d="M' + l + ' ' + y(g) + 'H' + W + '" stroke="#e1e5ea"/><text x="' + (l - 6) + '" y="' + (y(g) + 4) + '" text-anchor="end">' + STAGES[g].year + '</text>';
    s += '<path d="M' + pts.map(function (p, i) { return x(p).toFixed(1) + ' ' + y(P[i]).toFixed(1); }).join('L') + '" fill="none" stroke="#b3541e" stroke-width="2" stroke-dasharray="5 5"/><path d="M' + pts.map(function (p) { return x(p).toFixed(1) + ' ' + y(p.L).toFixed(1); }).join('L') + '" fill="none" stroke="#2569a8" stroke-width="2.5" stroke-linejoin="round"/>';
    pts.forEach(function (p, i) { s += '<circle cx="' + x(p) + '" cy="' + y(p.L) + '" r="4" fill="#2569a8" stroke="#fff" stroke-width="2"/><circle cx="' + x(p) + '" cy="' + y(p.L) + '" r="14" fill="transparent" tabindex="0" data-tip="Week of ' + short(p.w) + ': ' + levelName(p.L) + '"/>'; if (i === 0 || i === pts.length - 1) s += '<text x="' + x(p) + '" y="' + (H - 8) + '" text-anchor="' + (i ? 'end' : 'start') + '">' + short(p.w) + '</text>'; });
    return '<svg width="' + W + '" height="' + H + '" role="img" aria-label="Average working level each week against the steady 11+ pace">' + s + '</svg><p class="key"><span><i class="kb"></i>Working level</span><span><i class="kp"></i>Steady 11+ pace</span></p>';
  });
}
function tips() {
  var tip = $('#tip'); if (!tip) { tip = document.createElement('div'); tip.id = 'tip'; tip.hidden = true; document.body.appendChild(tip); }
  $$('[data-tip]').forEach(function (e) { if (e._t) return; e._t = 1; var s = function () { var r = e.getBoundingClientRect(); tip.textContent = e.dataset.tip; tip.hidden = false; tip.style.left = clamp(r.left + r.width / 2 - tip.offsetWidth / 2, 8, innerWidth - tip.offsetWidth - 8) + 'px'; tip.style.top = Math.max(8, r.top - tip.offsetHeight - 6) + 'px'; }, h = function () { tip.hidden = true; }; e.addEventListener('pointerenter', s); e.addEventListener('focus', s); e.addEventListener('pointerleave', h); e.addEventListener('blur', h); });
}
addEventListener('scroll', function () { var t = $('#tip'); if (t) t.hidden = true; }, { passive: true });

/* ---------- settings ---------- */
function yearOpts(v) { var ys = [], y = new Date().getFullYear(); for (var i = y - 5; i <= y + 3; i++) ys.push([i, 'September ' + i]); if (!ys.some(function (a) { return a[0] === v; })) ys.unshift([v, 'September ' + v]); return ys; }
function settings(k, f) {
  var sel = function (id, label, opts, v) { return '<label for="' + id + '">' + label + '<select id="' + id + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>'; }, chk = function (id, label, v) { return '<label class="chk" for="' + id + '"><input type="checkbox" id="' + id + '"' + (v ? ' checked' : '') + '>' + label + '</label>'; };
  return '<section class="settings"><h2>Settings for ' + esc(k.name) + '</h2><form id="setform"><div class="fields"><label for="f-name">Name<input id="f-name" maxlength="20" value="' + esc(k.name) + '"></label>' + sel('f-y1', 'Starts or started Year 1', yearOpts(k.y1), k.y1) + sel('f-len', 'Questions in each climb', [5, 6, 8, 10, 12, 15, 20, 25, 30].map(function (n) { return [n, n]; }), k.set.len) + sel('f-pause', HOLD + '-second reading pause', [[10, 'For the first 10 climbs'], [9999, 'Always'], [0, 'Off']], k.set.pause) +
    SUBJECT_KEYS.map(function (s) { return sel('f-' + s, SUBJECTS[s].long + ' level', [['', 'Leave at ' + levelName(k.levels[s])]].concat([1, 2, 3, 4, 5, 6].map(function (n) { return [n, 'Move to start of ' + (n === 6 ? '11+' : STAGES[n].year)]; })), ''); }).join('') + '</div>' +
    chk('f-read', 'Read questions aloud automatically (Year 1 and 2 levels, when the voice is on)', k.set.read) + chk('f-sound', 'Play a sound for right answers', k.set.sound) + chk('f-mock', 'Show the full mock papers now', k.set.mock) +
    '<h3>Published standard (all climbers)</h3><div class="fields"><label for="f-tot">Total score needed<input id="f-tot" type="number" min="207" max="423" value="' + esc(f.pass.total) + '"></label><label for="f-min">Lowest single score<input id="f-min" type="number" min="69" max="141" value="' + esc(f.pass.min) + '"></label><label for="f-yr">For tests sat in<input id="f-yr" type="number" min="2020" max="2040" value="' + esc(f.pass.year) + '"></label></div><p class="row"><button class="big">Save settings</button><span id="saved" role="status"></span></p></form><p class="row"><button class="plain" id="newpin">Change PIN</button><button class="plain danger" id="reset">Clear ' + esc(k.name) + '’s progress</button></p></section>';
}
function bindSettings(k) {
  $('#setform').addEventListener('input', function () { Portal.busy = true; $('#saved').textContent = ''; });
  $('#setform').addEventListener('submit', async function (e) {
    e.preventDefault(); var id = Portal.kid, f = Store.family; k = Store.kids[id];
    k.name = $('#f-name').value.trim() || k.name; k.y1 = +$('#f-y1').value; k.set = { len: +$('#f-len').value, read: $('#f-read').checked, sound: $('#f-sound').checked, mock: $('#f-mock').checked, pause: +$('#f-pause').value };
    SUBJECT_KEYS.forEach(function (s) { var v = +$('#f-' + s).value; if (v) { k.levels[s] = v; k.last[s] = []; k.n[s] = 0; } }); k.best = avgLevel(k);
    f.pass = { total: +$('#f-tot').value || 345, min: +$('#f-min').value || 111, year: +$('#f-yr').value || 2026 }; Portal.busy = false;
    await Promise.all([Store.save(id), Store.save('family')]); var y = scrollY; Portal.draw(); scrollTo(0, y); $('#saved').textContent = Store.status === 'synced' ? 'Saved' : 'Saved on this device';
  });
  on('#newpin', function () { Store.family.pin = ''; Portal.gate(); });
  on('#reset', function () {
    dialog('<h2>Clear all of ' + esc(k.name) + '’s progress?</h2><p>Levels, topics, finds and questions to go over will start again. The list of past sessions is kept. This cannot be undone.</p><p class="row"><button class="big danger" id="sure">Clear progress</button><button class="plain" data-close>Keep it</button></p>');
    on('#sure', function () { var id = Portal.kid, o = Store.kids[id], b = Store.blank(id); b.name = o.name; b.y1 = o.y1; b.set = o.set; b.colour = o.colour; Store.kids[id] = b; Store.save(id); closeDialog(); Portal.draw(); });
  });
}
