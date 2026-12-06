/* Maths. Stages 1 to 5 follow the National Curriculum for Years 1 to 5; stage 6 is 11+ standard. */
(function () {
  function M(id, skill, stages, make) { Bank.add({ id: 'm-' + id, subject: 'maths', skill: skill, stages: stages, make: make }); }
  var NAMES = ['Ava', 'Ben', 'Chloe', 'Dev', 'Ella', 'Finn', 'Grace', 'Hari', 'Isla', 'Jack', 'Kira', 'Leo', 'Maya', 'Noah', 'Orla', 'Priya', 'Sam', 'Zara'];
  var things = ['apple', 'fish', 'ladybird', 'acorn', 'mushroom', 'star', 'sock'];
  function q(text, o, why, extra) { var x = { q: text, opts: o.opts, ans: o.ans, why: why }; if (extra) for (var k in extra) x[k] = extra[k]; return x; }

  /* ---- Year 1 ---- */
  M('count', 'Counting', [1], function (r, s, d) {
    var n = grow(r, d, 3, 18), t = r.pick(things);
    return q('How many ' + SPRITES[t][1] + ' are there?', numOpts(r, s, n, [n - 1, n + 1, n + 2], { min: 1 }), 'Touch each one as you count. There are ' + n + '.', { fig: spriteRow(t, n, 5), hideRead: 1 });
  });
  M('add20', 'Adding and taking away', [1], function (r, s, d) {
    var top = d < .4 ? 10 : 20, a = r.int(1, top - 2), b = r.int(1, Math.min(top - a, 9)), t = r.pick(things);
    var fig = a + b <= 10 ? svg((a + b) * 44 + 34, 46, Array.from({ length: a + b }, function (_, i) { return sprite(t, i * 44 + (i >= a ? 32 : 0), 3); }).join('') + T(a * 44 + 15, 23, '+', { s: 30 }), { label: a + ' and ' + b + ' more', max: 480 }) : '';
    return q(a + ' + ' + b + ' = ?', numOpts(r, s, a + b, [a + b - 1, a + b + 1, Math.abs(a - b)]), 'Start at ' + Math.max(a, b) + ' and count on ' + Math.min(a, b) + ' more. You land on ' + (a + b) + '.', { fig: fig, big: 1, say: a + ' add ' + b });
  });
  M('sub20', 'Adding and taking away', [1], function (r, s, d) {
    var a = grow(r, d, 4, 20), b = r.int(1, Math.min(a - 1, 9)), t = r.pick(things);
    return q(a + ' − ' + b + ' = ?', numOpts(r, s, a - b, [a - b + 1, a - b - 1, a + b]), 'Start at ' + a + ' and count back ' + b + '. You land on ' + (a - b) + '.', { fig: a <= 10 ? spriteRow(t, a, 5, { crossed: b, label: a + ' with ' + b + ' crossed out' }) : '', big: 1, say: a + ' take away ' + b });
  });
  M('moreless', 'Number sense', [1], function (r, s, d) {
    var n = grow(r, d, 3, 98), more = r.chance(.5), by = d > .6 ? r.pick([1, 10]) : 1;
    if (!more && n - by < 0) more = true;
    var a = more ? n + by : n - by;
    return q('What is ' + by + ' ' + (more ? 'more' : 'less') + ' than ' + n + '?', numOpts(r, s, a, [more ? n - by : n + by, n, a + 1]), by + ' ' + (more ? 'more than ' : 'less than ') + n + ' is ' + a + '.');
  });
  M('bonds', 'Number sense', [1, 2], function (r, s, d) {
    var tot = s === 1 ? (d < .5 ? 10 : 20) : (d < .5 ? 20 : 100), a = s === 2 && tot === 100 ? r.int(1, d > .8 ? 19 : 9) * (d > .8 ? 5 : 10) : r.int(1, tot - 1), b = tot - a;
    return q(a + ' + ? = ' + tot, numOpts(r, s, b, [b + 1, b - 1, b + 10, tot], { step: tot === 100 ? 5 : 1 }), a + ' and ' + b + ' make ' + tot + '.', { big: 1, say: a + ' add what makes ' + tot });
  });
  M('seq1', 'Number patterns', [1, 2], function (r, s, d) {
    var st = s === 1 ? r.pick(d < .4 ? [1, 2] : [2, 5, 10]) : r.pick([2, 3, 5, 10]), a = st * r.int(s === 1 ? 0 : 1, s === 1 ? 4 : 8), l = [0, 1, 2, 3].map(function (i) { return a + i * st; }), n = a + 4 * st;
    return q('What number comes next?\n' + l.join(', ') + ', ?', numOpts(r, s, n, [n - 1, n + 1, n + st]), 'The numbers go up in ' + st + 's, so next is ' + n + '.');
  });
  M('doubles', 'Doubles and halves', [1], function (r, s, d) {
    var n = grow(r, d, 1, 10);
    if (r.chance(.5)) return q('Double ' + n + ' is…', numOpts(r, s, 2 * n, [n + 2, 2 * n + 1, 2 * n - 1, n]), 'Double means two lots. ' + n + ' + ' + n + ' = ' + 2 * n + '.');
    return q('Half of ' + 2 * n + ' is…', numOpts(r, s, n, [n + 1, n - 1, 2 * n]), 'Share ' + 2 * n + ' into two equal groups. Each group has ' + n + '.');
  });
  var SH = [['triangle', 3], ['square', 4], ['pentagon', 5], ['hexagon', 6], ['circle', 0], ['rectangle', 4], ['octagon', 8]];
  M('shape', 'Shapes', [1, 2], function (r, s, d) {
    var set = s === 1 ? SH.filter(function (x) { return ['triangle', 'square', 'circle', 'rectangle'].indexOf(x[0]) >= 0 || d > .6 && x[0] === 'hexagon'; }) : SH, t = r.pick(set);
    var body = t[0] === 'circle' ? '<circle cx="80" cy="80" r="62" ' : t[0] === 'rectangle' ? '<rect x="12" y="42" width="136" height="76" ' : t[0] === 'square' ? '<rect x="24" y="24" width="112" height="112" ' : '<polygon points="' + polyPts(t[1], 80, t[1] === 3 ? 90 : 80, 68, t[1] === 8 ? 22.5 : 0) + '" ';
    var fig = svg(160, 160, body + 'fill="' + r.pick(['#f2b02e', '#5aa9e0', '#7cc05a', '#ee7f6a']) + '" stroke="' + INK + '" stroke-width="3"/>', { label: 'A shape' });
    if (s === 2 && t[1] > 2 && r.chance(.5)) return q('How many sides does this shape have?', numOpts(r, s, t[1], [t[1] + 1, t[1] - 1], { min: 1 }), 'It is a ' + t[0] + ', which has ' + t[1] + ' sides.', { fig: fig });
    return q('What is this shape called?', choose(r, s, t[0], r.shuffle(set.filter(function (x) { return x !== t && !(t[0] === 'square' && x[0] === 'rectangle'); }).map(function (x) { return x[0]; }))), t[0] === 'circle' ? 'A circle is perfectly round.' : 'It has ' + t[1] + ' sides, so it is a ' + t[0] + '.', { fig: fig });
  });
  M('clock', 'Time', [1, 2, 3], function (r, s, d) {
    var h = r.int(1, 12), m = s === 1 ? (d < .5 ? 0 : r.pick([0, 30])) : s === 2 ? r.pick(d < .5 ? [0, 15, 30, 45] : [5, 10, 15, 20, 25, 35, 40, 45, 50, 55]) : r.int(1, 59);
    function say(h, m) {
      h = (h - 1 + 12) % 12 + 1; var nx = h % 12 + 1;
      if (s === 3) return h + ':' + String(m).padStart(2, '0');
      return m === 0 ? h + " o'clock" : m === 30 ? 'half past ' + h : m === 15 ? 'quarter past ' + h : m === 45 ? 'quarter to ' + nx : m < 30 ? m + ' past ' + h : (60 - m) + ' to ' + nx;
    }
    var other = Math.floor(m / 5) || 12, w = [say(h + 1, m), say(h - 1, m), say(h, s === 1 ? (m ? 0 : 30) : (60 - m) % 60), say(other, h * 5 % 60), say(h + 2, m)];
    return q('What time does the clock show?', choose(r, s, say(h, m), r.shuffle(w)), 'The short red hand shows the hour and the long hand shows the minutes: ' + say(h, m) + '.', { fig: clockFig(h, m) });
  });
  M('coins', 'Money', [1, 2], function (r, s, d) {
    var set = s === 1 ? (d < .5 ? [1, 2, 5] : [1, 2, 5, 10]) : [1, 2, 5, 10, 20, 50], n = s === 1 ? r.int(2, 3) : r.int(3, 5), c = Array.from({ length: n }, function () { return r.pick(set); }).sort(function (a, b) { return b - a; }), t = c.reduce(function (a, b) { return a + b; }, 0), x = 4;
    var b = c.map(function (v) { var R = { 1: 22, 2: 27, 5: 21, 10: 26, 20: 25, 50: 29 }[v], o = '<circle cx="' + (x + R) + '" cy="33" r="' + R + '" fill="' + (v < 3 ? '#d08a52' : '#cfd6dc') + '" stroke="' + (v < 3 ? '#8f5527' : '#77838d') + '" stroke-width="2.500"/>' + T(x + R, 34, v + 'p', { s: 16, w: 700 }); x += 2 * R + 8; return o; }).join('');
    return q('How much money is here?', numOpts(r, s, t, [t - 1, t + 1, n, t + 5, t - c[n - 1], t + 10], { min: 1, fmt: money }), c.join('p + ') + 'p = ' + money(t) + '. Start with the biggest coin.', { fig: svg(x, 66, b, { label: 'Coins', max: x * 1.3 }) });
  });
  M('compare', 'Number sense', [1, 2, 3, 4], function (r, s, d) {
    var digits = [0, 2, 2, 3, 4][s], hi = Math.pow(10, digits) - 1, n = optCount(s), base = r.int(Math.pow(10, digits - 1), hi), set = {};
    while (Object.keys(set).length < n) {
      var v = r.chance(.6) ? +r.shuffle(String(base).split('')).join('') : clamp(base + r.int(-30, 30), 10, hi);
      if (s === 1) v = r.int(1, d < .5 ? 20 : 99);
      if (v > 0) set[v] = 1; if (r.chance(.15)) set[r.int(Math.pow(10, digits - 1), hi)] = 1;
    }
    var l = Object.keys(set).map(Number).slice(0, n), big = r.chance(.5), a = (big ? Math.max : Math.min).apply(0, l), o = r.shuffle(l);
    return q('Which number is the ' + (big ? 'biggest' : 'smallest') + '?', { opts: o.map(comma), ans: [o.indexOf(a)] }, 'Compare the digits from the left. ' + comma(a) + ' is the ' + (big ? 'biggest' : 'smallest') + '.');
  });
  M('story1', 'Word problems', [1], function (r, s, d) {
    var t = r.pick(things), N = r.pick(NAMES), a = grow(r, d, 4, 15), b = r.int(1, Math.min(5, a - 1));
    if (r.chance(.5)) return q(N + ' has ' + a + ' ' + SPRITES[t][1] + '. ' + N + ' finds ' + b + ' more. How many now?', numOpts(r, s, a + b, [a - b, a + b + 1, a + b - 1]), a + ' + ' + b + ' = ' + (a + b) + '.', { fig: spriteRow(t, 1) });
    return q('There are ' + a + ' ' + SPRITES[t][1] + '. A goat eats ' + b + '! How many are left?', numOpts(r, s, a - b, [a + b, a - b + 1, a - b - 1]), a + ' − ' + b + ' = ' + (a - b) + '.', { fig: spriteRow(t, 1) });
  });

  /* ---- adding and subtracting, Years 2 to 5 ---- */
  M('addbig', 'Adding and taking away', [2, 3, 4, 5], function (r, s, d) {
    var hi = [0, 0, d < .5 ? 50 : 99, d < .5 ? 400 : 999, 9999, 99999][s], lo = [0, 0, 11, 101, 1001, 10001][s], a = r.int(lo, hi), b = s === 2 && d < .4 ? r.int(2, 9) : r.int(s === 2 ? 11 : lo, hi), t = a + b;
    return q(comma(a) + ' + ' + comma(b) + ' = ?', numOpts(r, s, t, [t - 10, t + 10, t - 100, t + 1, t + 100], { step: 1 }), 'Add the ones first, then the tens, and carry when you reach ten: ' + comma(t) + '.', { big: 1 });
  });
  M('subbig', 'Adding and taking away', [2, 3, 4, 5], function (r, s, d) {
    var hi = [0, 0, 99, 999, 9999, 99999][s], lo = [0, 0, 20, 200, 2000, 20000][s], a = r.int(lo, hi), b = s === 2 && d < .4 ? r.int(2, 9) : r.int(Math.round(lo / 2), a - 1), t = a - b;
    return q(comma(a) + ' − ' + comma(b) + ' = ?', numOpts(r, s, t, [t + 10, t - 10, t + 1, t + 100, t - 100, t + 2]), 'Check by adding back: ' + comma(t) + ' + ' + comma(b) + ' = ' + comma(a) + '.', { big: 1 });
  });
  M('missing', 'Missing numbers', [2, 3, 4, 5, 6], function (r, s, d) {
    var hi = [0, 0, 60, 500, 5000, 9999, 9999][s], lo = Math.round(hi / 10), a = r.int(lo, hi), b = r.int(lo, hi), t = a + b;
    if (r.chance(.5)) return q(comma(t) + ' − ? = ' + comma(b), numOpts(r, s, a, [t + b, a + 10, a - 10, a + 100, a - 100]), 'Take ' + comma(b) + ' away from ' + comma(t) + ' to find the gap: ' + comma(a) + '.', { big: 1 });
    return q('? − ' + comma(a) + ' = ' + comma(b), numOpts(r, s, t, [Math.abs(a - b), t + 10, t - 10, t + 100, t - 100]), 'Work backwards with adding: ' + comma(b) + ' + ' + comma(a) + ' = ' + comma(t) + '.', { big: 1 });
  });

  /* ---- multiplying and dividing ---- */
  var TAB = { 2: [2, 5, 10], 3: [2, 3, 4, 5, 8, 10], 4: [3, 4, 6, 7, 8, 9, 11, 12], 5: [6, 7, 8, 9, 11, 12] };
  M('tables', 'Times tables', [2, 3, 4, 5], function (r, s, d) {
    var a = r.pick(TAB[s]), b = r.int(2, s < 3 ? 10 : 12), t = a * b, W = ['', 'lots of', 'groups of'];
    if (s === 2 && d < .4) { var th = r.pick(things), g = r.int(2, 4), e = r.pick([2, 5]); return q('How many ' + SPRITES[th][1] + ' altogether? ' + g + ' rows of ' + e + '.', numOpts(r, s, g * e, [g + e, g * e + e, g * e - 1]), 'Count in ' + e + 's, ' + g + ' times: ' + g * e + '.', { fig: spriteRow(th, g * e, e) }); }
    return q(a + ' × ' + b + ' = ?', numOpts(r, s, t, [t + a, t - a, t + b, t - b, a + b]), a + ' × ' + b + ' = ' + t + '. Stuck? Use a fact you know: ' + a + ' × ' + (b - 1) + ' = ' + a * (b - 1) + ', then add ' + a + '.', { big: 1, say: a + ' times ' + b });
  });
  M('divide', 'Dividing', [2, 3, 4, 5], function (r, s, d) {
    var a = r.pick(TAB[s]), b = r.int(2, s < 3 ? 10 : 12);
    return q(a * b + ' ÷ ' + a + ' = ?', numOpts(r, s, b, [b + 1, b - 1, b + 2, a], { min: 1 }), 'Ask: how many ' + a + 's make ' + a * b + '? ' + a + ' × ' + b + ' = ' + a * b + ', so it is ' + b + '.', { big: 1, say: a * b + ' divided by ' + a });
  });
  M('mult', 'Written multiplying', [3, 4, 5, 6], function (r, s, d) {
    var a, b; if (s === 3) { a = r.int(12, d < .5 ? 30 : 49); b = r.pick([2, 3, 4, 5]); } else if (s === 4) { a = r.int(23, d < .5 ? 99 : 499); b = r.int(3, 9); } else if (s === 5) { a = r.int(23, d < .5 ? 99 : 299); b = r.int(12, 29); } else { a = r.int(123, 899); b = r.int(13, 68); }
    var t = a * b, tens = Math.floor(b / 10) * 10;
    return q(comma(a) + ' × ' + b + ' = ?', numOpts(r, s, t, [t + a, t - a, t + 10, t - 10, t + 100, t - 100], { step: 10 }), b > 9 ? 'Split it: ' + a + ' × ' + tens + ' = ' + comma(a * tens) + ' and ' + a + ' × ' + (b - tens) + ' = ' + comma(a * (b - tens)) + '. Together: ' + comma(t) + '.' : 'Split it: ' + (a - a % 10) + ' × ' + b + ' = ' + comma((a - a % 10) * b) + ' and ' + a % 10 + ' × ' + b + ' = ' + (a % 10) * b + '. Together: ' + comma(t) + '.', { big: 1 });
  });
  M('longdiv', 'Dividing', [4, 5, 6], function (r, s, d) {
    var b = s === 6 ? r.pick([5, 6, 7, 8, 9, 12, 14, 15]) : r.int(3, 9), a = r.int(s === 4 ? 12 : 45, s === 4 ? 60 : s === 5 ? 280 : 480), n = a * b;
    return q(comma(n) + ' ÷ ' + b + ' = ?', numOpts(r, s, a, [a + 10, a - 10, a + 1, a - 1, a + 4, a - 4]), 'Check by multiplying: ' + a + ' × ' + b + ' = ' + comma(n) + '.', { big: 1 });
  });
  M('remain', 'Dividing', [4, 5, 6], function (r, s, d) {
    var b = r.pick(s === 4 ? [4, 5, 6, 8] : [6, 7, 8, 9, 12]), a = r.int(6, s === 4 ? 14 : 35), k = r.int(1, b - 1), n = a * b + k, up = r.chance(.6);
    if (up) return q(n + ' children are going on a trip. Each minibus holds ' + b + ' children. How many minibuses are needed?', numOpts(r, s, a + 1, [a, a + 2, a - 1]), n + ' ÷ ' + b + ' = ' + a + ' remainder ' + k + '. The last ' + k + ' still need a minibus, so ' + (a + 1) + '.');
    return q('Eggs are packed in boxes of ' + b + '. How many full boxes can be made from ' + n + ' eggs?', numOpts(r, s, a, [a + 1, a - 1, a + 2]), n + ' ÷ ' + b + ' = ' + a + ' remainder ' + k + '. Only ' + a + ' boxes are full.');
  });

  /* ---- place value and number ---- */
  M('place', 'Place value', [2, 3, 4, 5], function (r, s, d) {
    var k = [0, 0, 2, 3, 4, 5][s], ds = r.some([1, 2, 3, 4, 5, 6, 7, 8, 9], k), n = +ds.join(''), i = r.int(0, k - 1), v = ds[i] * Math.pow(10, k - 1 - i);
    return q('What is the digit ' + ds[i] + ' worth in ' + comma(n) + '?', choose(r, s, comma(v), [0, 1, 2, 3, 4, 5].map(function (p) { return comma(ds[i] * Math.pow(10, p)); }).concat([comma(v + ds[(i + 1) % k])]).filter(function (x) { return x !== comma(v); }).slice(0, 5)), 'The ' + ds[i] + ' is in the ' + ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands'][k - 1 - i] + ' column, so it is worth ' + comma(v) + '.');
  });
  M('round', 'Place value', [4, 5, 6], function (r, s, d) {
    if (s === 6 || s === 5 && d > .6) { var n = r.int(1001, 9999), dp = r.int(0, 1), x = n / 1000, p = Math.pow(10, dp), a = Math.round(x * p + 1e-9) / p; if (n % (1000 / p) === 500 / p) return q('Round ' + (n + 1) / 1000 + ' to ' + (dp ? 'one decimal place' : 'the nearest whole number') + '.', numOpts(r, s, Math.round((n + 1) / 1000 * p) / p, [], { step: 1 / p, fmt: function (z) { return z.toFixed(dp); } }), 'Look at the next digit along. 5 or more rounds up.'); return q('Round ' + x + ' to ' + (dp ? 'one decimal place' : 'the nearest whole number') + '.', numOpts(r, s, a, [], { step: 1 / p, fmt: function (z) { return z.toFixed(dp); } }), 'Look at the next digit along. 5 or more rounds up, 4 or less rounds down: ' + a.toFixed(dp) + '.'); }
    var m = r.int(1001, s === 4 ? 9999 : 99999), u = r.pick([10, 100, 1000]), t = Math.round(m / u) * u;
    return q('Round ' + comma(m) + ' to the nearest ' + comma(u) + '.', numOpts(r, s, t, [t + u, t - u, Math.floor(m / u) * u, Math.round(m / (u / 10 || 1)) * (u / 10 || 1)], { step: u }), comma(m) + ' is closest to ' + comma(t) + '.');
  });
  M('roman', 'Place value', [4, 5], function (r, s, d) {
    var n = r.int(4, s === 4 ? 100 : 900), R = function (n) { return [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce(function (o, p) { while (n >= p[0]) { o += p[1]; n -= p[0]; } return o; }, ''); };
    return q('What number is ' + R(n) + ' in Roman numerals?', numOpts(r, s, n, [n + 10, n - 10, n + 2, n - 2, n + 5], { min: 1 }), 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500. A smaller letter in front is taken away. ' + R(n) + ' = ' + n + '.');
  });
  M('neg', 'Negative numbers', [4, 5, 6], function (r, s, d) {
    var a = r.int(2, 12), b = -r.int(1, 12);
    if (r.chance(.5)) return q('At noon it was ' + a + '°C. By midnight it was ' + comma(b) + '°C. How many degrees did the temperature fall?', numOpts(r, s, a - b, [Math.abs(a + b), a - b + 1, a - b - 1, a]), 'It falls ' + a + ' to reach zero, then ' + -b + ' more: ' + (a - b) + ' degrees.');
    var drop = a + r.int(1, 10); return q('The temperature was ' + a + '°C. It fell by ' + drop + ' degrees. What is it now?', numOpts(r, s, a - drop, [drop - a, a - drop - 1, a - drop + 1, -(a + drop)], { min: -99, fmt: function (x) { return comma(x) + '°C'; } }), a + ' takes you to zero, then ' + (drop - a) + ' more below: ' + comma(a - drop) + '°C.');
  });
  M('seqn', 'Number patterns', [3, 4, 5, 6], function (r, s, d) {
    var a = r.int(1, 30), st = r.int(3, s * 4), l, n, why;
    if (s >= 5 && r.chance(.6)) {
      var k = r.int(0, 2);
      if (k === 0) { l = [a]; for (var i = 1; i < 6; i++) l.push(l[i - 1] + st + i); why = 'The gap grows by 1 each time.'; }
      else if (k === 1) { a = r.int(1, 4); var m = r.pick([2, 3]); l = [a]; for (i = 1; i < 6; i++) l.push(l[i - 1] * m); why = 'Each number is ' + m + ' times the one before.'; }
      else { a = r.int(2, 9); l = [a, r.int(2, 9)]; for (i = 2; i < 6; i++) l.push(l[i - 1] + l[i - 2]); why = 'Add the two numbers before to get the next.'; }
    } else { var dn = r.chance(.4); if (dn) a = st * 6 + r.int(1, 20); l = [0, 1, 2, 3, 4, 5].map(function (i) { return a + (dn ? -1 : 1) * i * st; }); why = 'The numbers go ' + (dn ? 'down' : 'up') + ' by ' + st + ' each time.'; }
    n = l[5]; return q('What number comes next?\n' + l.slice(0, 5).map(comma).join(', ') + ', ?', numOpts(r, s, n, [n + 1, n - 1, l[4] + (l[4] - l[3]), n + 2, n + 10]), why + ' Next is ' + comma(n) + '.');
  });

  /* ---- fractions, decimals, percentages ---- */
  M('fracshade', 'Fractions', [1, 2, 3], function (r, s, d) {
    if (s === 1) { var h = r.pick([2, 4]); return q('How much of the bar is orange?', choose(r, s, h === 2 ? 'a half' : 'a quarter', [h === 2 ? 'a quarter' : 'a half', 'all of it']), 'There are ' + h + ' equal parts and 1 is orange. That is ' + (h === 2 ? 'a half' : 'a quarter') + '.', { fig: fracFig(1, h) }); }
    var den = s === 2 ? r.pick([2, 3, 4]) : r.pick([3, 5, 6, 8, 10]), n = r.int(1, den - 1);
    return q('What fraction of the bar is orange?', choose(r, s, n + '/' + den, [(den - n) + '/' + den, n + '/' + (den + 1), (n + 1) + '/' + den, den + '/' + (n + den), n + '/' + (den - n + 5)].filter(function (x) { var p = x.split('/'); return p[0] * den !== n * p[1]; })), n + ' out of ' + den + ' equal parts are orange: ' + n + '/' + den + '.', { fig: fracFig(n, den) });
  });
  M('fracof', 'Fractions', [2, 3, 4, 5, 6], function (r, s, d) {
    var den = s === 2 ? r.pick([2, 4, 3]) : s === 3 ? r.pick([3, 4, 5, 8]) : r.pick([5, 6, 7, 8, 9, 12]), num = s < 4 && d < .6 ? 1 : r.int(1, den - 1), u = r.int(2, s === 2 ? 6 : s < 5 ? 12 : 25), n = den * u;
    if (gcd(num, den) > 1) num = 1; if (s === 6 && num > 1) return q(num + '/' + den + ' of a number is ' + num * u + '. What is the number?', numOpts(r, s, n, [num * num * u, n + u, n - u, num * u * den], { whole: 1 }), 'One ' + '1/' + den + ' is ' + num * u + ' ÷ ' + num + ' = ' + u + '. The whole is ' + u + ' × ' + den + ' = ' + n + '.');
    return q('What is ' + num + '/' + den + ' of ' + n + '?', numOpts(r, s, num * u, [u, num * u + u, num * u + 1, num * u - 1, n - num * u], { min: 1 }), 'Divide ' + n + ' by ' + den + ' to get ' + u + (num > 1 ? ', then multiply by ' + num + ': ' + num * u : '') + '.');
  });
  M('fraceq', 'Fractions', [3, 4, 5], function (r, s, d) {
    var den = r.int(2, s === 3 ? 5 : 9), num = r.int(1, den - 1), k = r.int(2, s === 3 ? 4 : 7); while (gcd(num, den) > 1) num--;
    var wrong = [[num + k, den + k], [num * k + 1, den * k], [num * k, den * k + 1], [num * (k + 1), den * k], [num * k, den * (k + 1)], [num + 1, den + 1]].filter(function (f) { return f[0] * den !== f[1] * num; }).map(function (f) { return f[0] + '/' + f[1]; });
    return q('Which fraction is equal to ' + num + '/' + den + '?', choose(r, s, num * k + '/' + den * k, wrong), 'Multiply the top and bottom by the same number, ' + k + ': ' + num * k + '/' + den * k + '.');
  });
  M('fracadd', 'Fractions', [3, 4, 5, 6], function (r, s, d) {
    var den = r.pick([5, 7, 8, 9, 11]), a = r.int(1, den - 2), b = r.int(1, den - 1 - a), d2 = den;
    if (s >= 5) { var p = s === 5 ? r.pick([[2, 4], [3, 6], [2, 8], [5, 10], [4, 12], [3, 9]]) : r.pick([[3, 4], [2, 5], [3, 5], [4, 5], [4, 6], [6, 8]]); d2 = p[0]; den = p[1]; a = r.int(1, d2 - 1); b = r.int(1, den - 1); while (gcd(a, d2) > 1) a--; while (gcd(b, den) > 1) b--; }
    var L = lcm(d2, den), n = a * L / d2 + b * L / den, ans = s >= 5 ? (n > L && n % L ? Math.floor(n / L) + ' ' + frac(n % L, L) : frac(n, L)) : n + '/' + L;
    var alt = function (n, L) { return s >= 5 ? (n > L && n % L ? Math.floor(n / L) + ' ' + frac(n % L, L) : frac(n, L)) : n + '/' + L; };
    var val = function (t) { return t.split(' ').reduce(function (z, x) { var p = x.split('/'); return z + p[0] / (p[1] || 1); }, 0); };
    var wr = [s >= 5 ? frac(a + b, d2 + den) : (a + b) + '/' + 2 * den, alt(n + 1, L), alt(Math.max(1, n - 1), L), alt(n + 2, L), alt(n, L + 1), alt(n + 3, L)].filter(function (x) { return Math.abs(val(x) - n / L) > 1e-9; });
    return q(a + '/' + d2 + ' + ' + b + '/' + den + ' = ?', choose(r, s, ans, wr), s >= 5 ? 'Change both to ' + (L === 10 ? 'tenths' : 'the same bottom number, ' + L) + ': ' + a * L / d2 + '/' + L + ' + ' + b * L / den + '/' + L + ' = ' + n + '/' + L + (ans !== n + '/' + L ? ', which is ' + ans : '') + '.' : 'The bottom numbers match, so just add the tops: ' + ans + '.', { big: 1 });
  });
  M('decadd', 'Decimals', [4, 5, 6], function (r, s, d) {
    var p = s === 4 ? 10 : 100, a = r.int(p + 1, p * 12) / p, b = r.int(2, p * 9) / (s === 5 && r.chance(.4) ? 10 : p), sub = r.chance(.5) && a > b, t = fix(sub ? a - b : a + b);
    return q(a + (sub ? ' − ' : ' + ') + fix(b) + ' = ?', numOpts(r, s, t, [t + 1, t - 1, t + .1, t - .1, t + 10 / p], { step: 1 / p }), 'Line up the decimal points first. The answer is ' + t + '.', { big: 1 });
  });
  M('dec10', 'Decimals', [4, 5, 6], function (r, s, d) {
    var a = r.int(11, 999) / r.pick([10, 100]), p = r.pick(s === 4 ? [10, 100] : [10, 100, 1000]), div = r.chance(.5), t = fix(div ? a / p : a * p);
    return q(a + (div ? ' ÷ ' : ' × ') + comma(p) + ' = ?', numOpts(r, s, t, [t * 10, t / 10, t * 100, t / 100, a], {}), 'Move every digit ' + plural(String(p).length - 1, 'place') + ' to the ' + (div ? 'right' : 'left') + ': ' + comma(t) + '.', { big: 1 });
  });
  M('fdp', 'Percentages', [5, 6], function (r, s, d) {
    var t = r.pick([['1/2', '0.5', '50%'], ['1/4', '0.25', '25%'], ['3/4', '0.75', '75%'], ['1/5', '0.2', '20%'], ['2/5', '0.4', '40%'], ['3/5', '0.6', '60%'], ['1/10', '0.1', '10%'], ['7/10', '0.7', '70%'], ['1/20', '0.05', '5%'], ['3/20', '0.15', '15%'], ['1/8', '0.125', '12.5%'], ['9/20', '0.45', '45%'], ['1/25', '0.04', '4%']]), v = parseFloat(t[1]);
    var from = r.int(0, 2), to = (from + r.int(1, 2)) % 3, ALL = [.5, .25, .75, .2, .4, .6, .1, .7, .05, .15, .125, .45, .04, .02, .08, .8, .35].filter(function (x) { return x !== v; });
    var f = function (x) { return to === 2 ? fix(x * 100) + '%' : to === 1 ? String(x) : frac(Math.round(x * 1000), 1000); };
    return q('Which is the same as ' + t[from] + '?', choose(r, s, t[to], r.shuffle([v / 10, v * 10 < 1 ? v * 10 : .9].filter(function (x) { return Math.abs(fix(x) * 1000 % 1) < 1e-9; }).map(fix).concat(r.some(ALL, 6))).map(f)), t[0] + ' = ' + t[1] + ' = ' + t[2] + '.');
  });
  M('percent', 'Percentages', [5, 6], function (r, s, d) {
    var p = r.pick(s === 5 ? [10, 20, 25, 50, 75] : [5, 15, 20, 30, 35, 40, 60, 75, 90]), b = r.int(2, 24) * 20, v = b * p / 100;
    if (s === 6 && r.chance(.5)) { var c = b; return q('A coat costs £' + c + '. In the sale it is reduced by ' + p + '%. What is the sale price?', numOpts(r, s, c - v, [v, c - p, c + v, c - v + 5, c - v - 5], { min: 1, fmt: function (x) { return '£' + comma(x); } }), p + '% of £' + c + ' is £' + comma(v) + '. £' + c + ' − £' + comma(v) + ' = £' + comma(c - v) + '.'); }
    return q('What is ' + p + '% of ' + b + '?', numOpts(r, s, v, [v * 2, v / 2, v + 10, b - v, b / 10, v + 5]), '10% of ' + b + ' is ' + b / 10 + '. Use that to build ' + p + '%: ' + comma(v) + '.');
  });

  /* ---- measures, money, time ---- */
  M('change', 'Money', [2, 3, 4, 5], function (r, s, d) {
    if (s === 2) { var c = r.int(5, 45), pay = c < 20 ? 20 : 50; return q('A bun costs ' + c + 'p. You pay with a ' + pay + 'p coin. How much change do you get?', numOpts(r, s, pay - c, [pay - c + 1, pay - c + 10, pay - c - 1, c], { min: 1, fmt: money }), 'Count up from ' + c + 'p to ' + pay + 'p. That is ' + (pay - c) + 'p.'); }
    var n = r.int(2, s === 3 ? 3 : 6), p = r.int(s === 3 ? 4 : 13, s === 3 ? 30 : 78) * 5, t = n * p, note = [500, 1000, 2000, 5000].filter(function (x) { return x > t; })[0] || 10000, a = note - t, N = r.pick(NAMES);
    return q(N + ' buys ' + n + ' notebooks at ' + money(p) + ' each and pays with ' + (note > 5000 ? '£100' : 'a £' + note / 100 + ' note') + '. How much change does ' + N + ' get?', numOpts(r, s, a, [t, note - p, a + 100, a - 100, a + 10, a - 10], { min: 5, step: 5, fmt: money }), n + ' × ' + money(p) + ' = ' + money(t) + '. £' + note / 100 + ' − ' + money(t) + ' = ' + money(a) + '.');
  });
  function hm(t) { t = (t + 1440) % 1440; return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); }
  function dur(m) { var h = Math.floor(m / 60), x = m % 60; return (h ? plural(h, 'hour') : '') + (h && x ? ' ' : '') + (x || !h ? plural(x, 'minute') : ''); }
  M('elapsed', 'Time', [3, 4, 5, 6], function (r, s, d) {
    var st = r.int(9, 18) * 60 + r.int(0, 11) * 5 + (s > 4 ? r.int(0, 4) : 0), m = s === 3 ? r.int(3, 15) * 5 : r.int(35, s === 4 ? 130 : 215), en = st + m;
    if (r.chance(.5)) return q('A film starts at ' + hm(st) + ' and lasts ' + dur(m) + '. What time does it finish?', choose(r, s, hm(en), r.shuffle([hm(en + 10), hm(en - 10), hm(en + 60), hm(en - 60), hm(st - m)])), 'Add the hours first, then the minutes. It finishes at ' + hm(en) + '.');
    return q('A train leaves at ' + hm(st) + ' and arrives at ' + hm(en) + '. How long is the journey?', choose(r, s, dur(m), r.shuffle([m + 10, m - 10, m + 60, m > 60 ? m - 60 : m + 40, m + 5].filter(function (x) { return x > 0; }).map(dur))), 'Count on from ' + hm(st) + ' to the next hour, then on to ' + hm(en) + ': ' + dur(m) + '.');
  });
  M('timetable', 'Time', [5, 6], function (r, s, d) {
    var stops = ['Ashdown', 'Millbrook', 'Castle Hill', 'Riverton'], A = r.int(7, 10) * 60 + r.int(2, 50), g = [0, r.int(4, 7), r.int(8, 11), r.int(14, 18)], gaps = [0, r.int(22, 35), r.int(60, 75)];
    var t = gaps.map(function (x) { return g.map(function (y) { return A + x + y; }); }), w = r.int(1, gaps[1] - 3), arr = A + g[1] + w;
    var rows = stops.map(function (n, i) { return [n].concat(t.map(function (c) { return hm(c[i]); })); });
    var ans = t[1][3] - arr;
    return q('Maya reaches Millbrook station at ' + hm(arr) + ' and catches the next train. How long after reaching the station does she arrive in Riverton?', numOpts(r, s, ans, [t[1][3] - t[1][1], t[2][3] - arr, ans + 10, ans - 5, t[1][1] - arr], { min: 1, fmt: function (x) { return x + ' min'; } }), 'The next train from Millbrook is the ' + hm(t[1][1]) + '. It reaches Riverton at ' + hm(t[1][3]) + ', which is ' + ans + ' minutes after ' + hm(arr) + '.', { fig: tableFig(['Station', 'Train 1', 'Train 2', 'Train 3'], rows) + '<p class="small">Made-up timetable</p>' });
  });
  M('units', 'Measuring', [3, 4, 5, 6], function (r, s, d) {
    var u = r.pick([['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000], ['kg', 'g', 1000], ['litres', 'ml', 1000]]), a = s === 3 ? r.int(2, 9) : s === 4 ? r.int(11, 95) / 10 : r.int(101, 999) / 100, back = s > 3 && r.chance(.5), b = fix(a * u[2]);
    if (back) return q('How many ' + u[0] + ' are there in ' + comma(b) + ' ' + u[1] + '?', numOpts(r, s, a, [a * 10, a / 10, a * 100, a / 100], { fmt: function (x) { return comma(x) + ' ' + u[0]; } }), 'There are ' + comma(u[2]) + ' ' + u[1] + ' in 1 ' + u[0].replace('litres', 'litre') + ', so divide by ' + comma(u[2]) + ': ' + a + ' ' + u[0] + '.');
    return q('How many ' + u[1] + ' are there in ' + a + ' ' + u[0] + '?', numOpts(r, s, b, [b * 10, b / 10, b * 100, b / 100, b + 10], { fmt: function (x) { return comma(x) + ' ' + u[1]; } }), 'There are ' + comma(u[2]) + ' ' + u[1] + ' in 1 ' + u[0].replace('litres', 'litre') + ', so multiply by ' + comma(u[2]) + ': ' + comma(b) + ' ' + u[1] + '.');
  });
  M('perim', 'Area and perimeter', [3, 4, 5], function (r, s, d) {
    var w = r.int(5, s * 5), h = r.int(2, w - 1), area = s > 3 && r.chance(.5), P = 2 * (w + h), A = w * h, u = area ? ' cm²' : ' cm';
    return q('What is the ' + (area ? 'area' : 'perimeter') + ' of this rectangle?', numOpts(r, s, area ? A : P, area ? [P, A + w, A - h, w + h] : [w + h, A, P + 2, P - 2], { fmt: function (x) { return x + u; } }), area ? 'Area is length × width: ' + w + ' × ' + h + ' = ' + A + ' cm².' : 'Add all four sides: ' + w + ' + ' + h + ' + ' + w + ' + ' + h + ' = ' + P + ' cm.', { fig: rectFig(w, h, 'cm') });
  });
  M('lshape', 'Area and perimeter', [5, 6], function (r, s, d) {
    var W = r.int(7, 14), H = r.int(6, 12), w = r.int(2, W - 3), h = r.int(2, H - 3), A = W * H - w * h, P = 2 * (W + H), area = r.chance(.65);
    return q('What is the ' + (area ? 'area' : 'perimeter') + ' of this shape?', numOpts(r, s, area ? A : P, area ? [W * H, A + w, A - h, P, A + 2] : [W + H + (W - w) + (H - h), P - 2, P + 2, A, P + w], { fmt: function (x) { return x + (area ? ' cm²' : ' cm'); } }), area ? 'Imagine the full rectangle, ' + W + ' × ' + H + ' = ' + W * H + ', then take away the missing corner, ' + w + ' × ' + h + ' = ' + w * h + '. That leaves ' + A + ' cm².' : 'The two missing sides are ' + w + ' cm and ' + h + ' cm. All six sides add up to ' + P + ' cm.', { fig: lFig(W, H, w, h, 'cm') });
  });
  M('sqside', 'Area and perimeter', [6], function (r, s, d) {
    if (r.chance(.5)) { var a = r.int(4, 12); return q('A square has an area of ' + a * a + ' cm². What is its perimeter?', numOpts(r, s, 4 * a, [a, 2 * a, a * a / 2, 4 * a + 4, 4 * a - 4], { whole: 1, fmt: function (x) { return x + ' cm'; } }), 'Each side is ' + a + ' cm because ' + a + ' × ' + a + ' = ' + a * a + '. Four sides make ' + 4 * a + ' cm.'); }
    var h = r.int(3, 9), w = r.int(h + 1, 16), P = 2 * (w + h); return q('A rectangle is ' + w + ' cm long and has a perimeter of ' + P + ' cm. What is its area?', numOpts(r, s, w * h, [w * (P - w), P * w, w * h + w, w * h - w, w * (P - 2 * w)], { fmt: function (x) { return comma(x) + ' cm²'; } }), 'Half the perimeter is ' + (w + h) + ' cm, so the width is ' + h + ' cm. ' + w + ' × ' + h + ' = ' + w * h + ' cm².');
  });
  M('volume', 'Area and perimeter', [5, 6], function (r, s, d) {
    var a = r.int(2, 9), b = r.int(2, 8), c = r.int(2, 7), V = a * b * c;
    if (s === 6 && r.chance(.5)) return q('A box has a volume of ' + V + ' cm³. It is ' + a + ' cm long and ' + b + ' cm wide. How tall is it?', numOpts(r, s, c, [c + 1, c + 2, c - 1, b, a], { min: 1, fmt: function (x) { return x + ' cm'; } }), a + ' × ' + b + ' = ' + a * b + ', and ' + V + ' ÷ ' + a * b + ' = ' + c + ' cm.');
    return q('A box is ' + a + ' cm long, ' + b + ' cm wide and ' + c + ' cm tall. What is its volume?', numOpts(r, s, V, [a + b + c, a * b, V + a * b, 2 * (a * b + b * c + a * c), V - c], { fmt: function (x) { return x + ' cm³'; } }), 'Multiply all three: ' + a + ' × ' + b + ' × ' + c + ' = ' + V + ' cm³.');
  });

  /* ---- shape, position, data ---- */
  M('angle', 'Angles', [5, 6], function (r, s, d) {
    if (s === 5 || r.chance(.3)) { var a = r.int(25, 155); if (a === 90) a = 95; return q('What is the size of the missing angle?', numOpts(r, s, 180 - a, [360 - a, 190 - a, 170 - a, a, Math.abs(90 - a)], { step: 5, fmt: function (x) { return x + '°'; } }), 'Angles on a straight line add up to 180°. 180 − ' + a + ' = ' + (180 - a) + '°.', { fig: angleFig('line', [a]) }); }
    var A = r.int(38, 82), B = r.int(38, 82), C = 180 - A - B;
    return q('What is the size of the missing angle?', numOpts(r, s, C, [180 - A, 180 - B, C + 10, C - 10, A + B], { step: 5, min: 1, fmt: function (x) { return x + '°'; } }), 'Angles in a triangle add up to 180°. 180 − ' + A + ' − ' + B + ' = ' + C + '°.', { fig: angleFig('tri', [A, B]) });
  });
  M('coord', 'Coordinates', [4, 5, 6], function (r, s, d) {
    var x = r.int(1, 7), y = r.int(1, 7); while (y === x) y = r.int(1, 7); var f = function (a, b) { return '(' + a + ', ' + b + ')'; };
    if (s > 4) { var dx = r.pick([-3, -2, 2, 3]), dy = r.pick([-3, -2, 2, 3]); if (x + dx < 0 || x + dx > 8) dx = -dx; if (y + dy < 0 || y + dy > 8) dy = -dy; return q('Point P moves ' + Math.abs(dx) + ' squares ' + (dx > 0 ? 'right' : 'left') + ' and ' + Math.abs(dy) + ' squares ' + (dy > 0 ? 'up' : 'down') + '. What are its new coordinates?', choose(r, s, f(x + dx, y + dy), r.shuffle([f(y + dy, x + dx), f(x - dx, y + dy), f(x + dx, y - dy), f(x + dy, y + dx), f(x, y), f(x + dx, y)])), 'P starts at ' + f(x, y) + '. It finishes at ' + f(x + dx, y + dy) + '. Along first, then up.', { fig: gridFig(8, [{ x: x, y: y, l: 'P' }]) }); }
    return q('What are the coordinates of point P?', choose(r, s, f(x, y), r.shuffle([f(y, x), f(x + 1, y), f(x, y + 1), f(x - 1, y)])), 'Go along first (' + x + '), then up (' + y + '): ' + f(x, y) + '.', { fig: gridFig(8, [{ x: x, y: y, l: 'P' }]) });
  });
  var SETS = [['Favourite pets', ['Dog', 'Cat', 'Fish', 'Goat']], ['Ice creams sold', ['Mint', 'Choc', 'Lemon', 'Plum']], ['Goals scored', ['Reds', 'Blues', 'Golds', 'Pinks']]];
  M('bar', 'Charts and tables', [2, 3, 4, 5], function (r, s, d) {
    var st = [0, 0, 1, 2, 5, 10][s], S = r.pick(SETS), v = r.some([1, 2, 3, 4, 5, 6, 7, 8], 4).map(function (x) { return x * st - (s === 5 && r.chance(.5) ? 5 : 0); }), i = r.int(0, 3), j = (i + r.int(1, 3)) % 4, t;
    if (v[i] < v[j]) { t = i; i = j; j = t; } var fig = '<p class="figtitle">' + S[0] + '</p>' + barFig(S[1], v, st, S[0]);
    if (v[i] === v[j] || s === 2 && d < .5) return q('Look at the chart. What number does ' + S[1][i] + ' reach?', numOpts(r, s, v[i], [v[i] + st, v[i] - st, v[j]]), 'Go across from the top of the ' + S[1][i] + ' bar: ' + v[i] + '.', { fig: fig });
    if (r.chance(.6)) return q('How much bigger is ' + S[1][i] + ' than ' + S[1][j] + '?', numOpts(r, s, v[i] - v[j], [v[i], v[j], v[i] - v[j] + st, v[i] + v[j]], { min: 1 }), v[i] + ' − ' + v[j] + ' = ' + (v[i] - v[j]) + '.', { fig: fig });
    t = v[0] + v[1] + v[2] + v[3]; return q('What is the total of all four bars?', numOpts(r, s, t, [t + st, t - st, t - v[j], t + 2 * st], { step: st }), v.join(' + ') + ' = ' + t + '.', { fig: fig });
  });
  M('mean', 'Averages', [6], function (r, s, d) {
    var n = r.int(4, 5), m = r.int(6, 20), v = []; for (var i = 0; i < n - 1; i++) v.push(m + r.int(-4, 4)); var last = n * m - v.reduce(function (a, b) { return a + b; }, 0);
    if (last < 1) { v = v.map(function () { return m; }); last = m; }
    if (r.chance(.5)) return q('The mean of ' + n + ' numbers is ' + m + '. ' + ['Three', 'Four'][n - 4] + ' of the numbers are ' + v.join(', ') + '. What is the other number?', numOpts(r, s, last, [m, last + 1, last - 1, last + n, last - n], { min: 0 }), 'The total must be ' + n + ' × ' + m + ' = ' + n * m + '. Take away the numbers you know: ' + last + '.');
    v = r.shuffle(v.concat([last])); return q('What is the mean of ' + v.join(', ') + '?', numOpts(r, s, m, [m + 1, m - 1, v.slice().sort(function (a, b) { return a - b; })[Math.floor(n / 2)], n * m, m + 2]), 'They add up to ' + n * m + '. ' + n * m + ' ÷ ' + n + ' = ' + m + '.');
  });

  /* ---- number theory, algebra, ratio, multi-step ---- */
  M('factors', 'Factors and primes', [5, 6], function (r, s, d) {
    var P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], isP = function (n) { return P.indexOf(n) >= 0; }, NP = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49], k = r.int(0, 3), n;
    if (k === 0) { var p = r.pick(P.slice(4)); return q('Which of these is a prime number?', choose(r, s, p, r.shuffle(NP)), p + ' can only be divided by 1 and itself.'); }
    if (k === 1) { n = r.pick([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 48, 54, 60]); var F = [], N = []; for (var i = 3; i < n; i++) (n % i ? N : F).push(i); var f = r.pick(F); return q('Which of these is a factor of ' + n + '?', choose(r, s, f, r.some(N.filter(function (x) { return x < 25; }), 5)), f + ' × ' + n / f + ' = ' + n + ', so ' + f + ' is a factor.'); }
    if (k === 2) { var a = r.int(3, 9), b = r.int(4, 12); while (a === b) b = r.int(4, 12); var L = lcm(a, b); return q('What is the smallest number that is in both the ' + a + ' and the ' + b + ' times tables?', numOpts(r, s, L, [a * b, L + a, L + b, L * 2, a + b].filter(function (x) { return x !== L; })), 'Count up in ' + Math.max(a, b) + 's until you reach one that ' + Math.min(a, b) + ' goes into: ' + L + '.'); }
    n = r.int(4, 12); return q('What is ' + n + '²?', numOpts(r, s, n * n, [2 * n, n * n + n, n * n - n, n + 2]), n + '² means ' + n + ' × ' + n + ' = ' + n * n + '.');
  });
  M('common', 'Factors and primes', [6], function (r, s, d) { // choose two
    var a, b, C, g; do { a = r.int(12, 60); b = r.int(12, 60); g = gcd(a, b); C = []; for (var i = 2; i <= g; i++) if (g % i === 0) C.push(i); } while (a === b || C.length < 2);
    var two = r.some(C, 2), w = []; for (i = 2; i <= 15; i++) if (g % i) w.push(i); var near = w.filter(function (x) { return a % x === 0 || b % x === 0; }), l = two.concat(r.shuffle(near).concat(r.shuffle(w.filter(function (x) { return near.indexOf(x) < 0; }))).slice(0, 3)).sort(function (x, y) { return x - y; });
    return { q: 'Which two of these are common factors of ' + a + ' and ' + b + '?', opts: l.map(String), ans: two.map(function (x) { return l.indexOf(x); }), why: two[0] + ' and ' + two[1] + ' both divide exactly into ' + a + ' and into ' + b + '.' };
  });
  M('order', 'Order of operations', [5, 6], function (r, s, d) {
    var a = r.int(3, 20), b = r.int(2, 9), c = r.int(2, 9);
    if (r.chance(.5)) return q(a + ' + ' + b + ' × ' + c + ' = ?', numOpts(r, s, a + b * c, [(a + b) * c, a * b + c, a + b + c, a + b * c + 1]), 'Multiply before you add: ' + b + ' × ' + c + ' = ' + b * c + ', then add ' + a + ' to get ' + (a + b * c) + '.', { big: 1 });
    a = b + r.int(2, 15); return q('(' + a + ' − ' + b + ') × ' + c + ' = ?', numOpts(r, s, (a - b) * c, [Math.abs(a - b * c), (a + b) * c, (a - b) * c + c, a - b + c]), 'Do the brackets first: ' + (a - b) + ', then × ' + c + ' = ' + (a - b) * c + '.', { big: 1 });
  });
  M('algebra', 'Algebra', [6], function (r, s, d) {
    var x = r.int(2, 14), a = r.int(2, 9), b = r.int(1, 20);
    if (r.chance(.5)) return q('If ' + a + 'n + ' + b + ' = ' + (a * x + b) + ', what is n?', numOpts(r, s, x, [x + 1, x - 1, a * x, x + 2, x + b], { min: 1 }), 'Take away ' + b + ' to get ' + a + 'n = ' + a * x + '. Divide by ' + a + ': n = ' + x + '.');
    return q('I think of a number. I multiply it by ' + a + ' and then subtract ' + b + '. My answer is ' + (a * x - b) + '. What was my number?', numOpts(r, s, x, [x + 1, x - 1, x + 2, x + a, a * x], { min: 1 }), 'Work backwards: ' + comma(a * x - b) + ' + ' + b + ' = ' + a * x + ', then ÷ ' + a + ' = ' + x + '.');
  });
  M('ratio', 'Ratio', [6], function (r, s, d) {
    var a = r.int(1, 5), b = r.int(2, 7); while (gcd(a, b) > 1 || a === b) { a = r.int(1, 5); b = r.int(2, 7); } var k = r.int(3, 12), t = (a + b) * k, N = r.some(NAMES, 2);
    if (r.chance(.5)) return q(N[0] + ' and ' + N[1] + ' share £' + t + ' in the ratio ' + a + ':' + b + '. How much does ' + N[1] + ' get?', numOpts(r, s, b * k, [a * k, t / 2, b * k + k, t - b, k], { min: 1, whole: 1, fmt: function (x) { return '£' + x; } }), 'There are ' + (a + b) + ' parts, so each is £' + k + '. ' + N[1] + ' gets ' + b + ' parts: £' + b * k + '.');
    return q('A recipe uses ' + a + ' ' + (a === 1 ? 'cup' : 'cups') + ' of sugar for every ' + b + ' cups of flour. How many cups of flour go with ' + a * k + ' cups of sugar?', numOpts(r, s, b * k, [a * k + b, b * k + b, b * k - b, a * k + b - a, t]), a * k + ' is ' + k + ' times ' + a + ', so you need ' + k + ' × ' + b + ' = ' + b * k + ' cups of flour.');
  });
  M('recipe', 'Ratio', [5, 6], function (r, s, d) {
    var p = r.pick([4, 6, 8]), f = r.pick([2, 3, 5]) * p / 2, per = r.int(6, 30) * 5, g = per * p, Q = p + f;
    return q('A recipe for ' + p + ' people needs ' + comma(g) + ' g of rice. How much rice is needed for ' + Q + ' people?', numOpts(r, s, per * Q, [g + f, g * 2, g + per, per * Q - per * 2, per * Q + per], { fmt: function (x) { return comma(x) + ' g'; } }), comma(g) + ' ÷ ' + p + ' = ' + per + ' g for each person. ' + per + ' × ' + Q + ' = ' + comma(per * Q) + ' g.');
  });
  M('partwhole', 'Percentages', [6], function (r, s, d) {
    var a = r.int(2, 9) * 5, b = r.int(2, 9) * 5, c = 100 - a - b; if (c < 5) { a = 35; b = 25; c = 40; } var n = r.int(2, 12) * 20, what = r.pick([['books', 'fiction', 'history', 'art'], ['trees', 'oak', 'birch', 'pine'], ['flags', 'red', 'blue', 'green']]);
    return q('There are ' + n + ' ' + what[0] + '. ' + frac(a, 100) + ' of them are ' + what[1] + ', ' + b + '% are ' + what[2] + ' and the rest are ' + what[3] + '. How many are ' + what[3] + '?', numOpts(r, s, n * c / 100, [n * a / 100, n * b / 100, c, n * (a + b) / 100, n * c / 100 + 5], { whole: 1 }), frac(a, 100) + ' is ' + a + '%. ' + a + '% + ' + b + '% = ' + (a + b) + '%, so ' + c + '% are ' + what[3] + '. ' + c + '% of ' + n + ' = ' + n * c / 100 + '.');
  });
  M('story', 'Word problems', [2, 3, 4, 5, 6], function (r, s, d) {
    var N = r.some(NAMES, 2), a, b, c, t, k = r.int(0, 2);
    if (s === 2) { a = r.int(12, 40); b = r.int(5, 20); if (k) return q(N[0] + ' has ' + a + ' stickers. ' + N[1] + ' has ' + b + ' more than ' + N[0] + '. How many does ' + N[1] + ' have?', numOpts(r, s, a + b, [a - b, b, a + b + 10, a + b - 1]), a + ' + ' + b + ' = ' + (a + b) + '.'); c = r.pick([2, 5, 10]); t = r.int(2, 9); return q(c * t + ' conkers are shared equally between ' + c + ' children. How many does each child get?', numOpts(r, s, t, [t + 1, t - 1, c * t - c, c], { min: 1 }), c * t + ' ÷ ' + c + ' = ' + t + '.'); }
    if (s === 3) { a = r.int(3, 8); b = r.pick([3, 4, 5, 8]); c = r.int(2, 9); t = a * b; return k ? q('There are ' + a + ' bags with ' + b + ' marbles in each. ' + N[0] + ' loses ' + c + ' marbles. How many are left?', numOpts(r, s, t - c, [t, t + c, a + b - c, t - c + 1]), a + ' × ' + b + ' = ' + t + ', then ' + t + ' − ' + c + ' = ' + (t - c) + '.') : q(N[0] + ' reads ' + b + ' pages every night for a week. The book has ' + (7 * b + c * 5) + ' pages. How many pages are left?', numOpts(r, s, c * 5, [7 * b, c * 5 + b, c * 5 + 5, c * 5 - 1]), '7 × ' + b + ' = ' + 7 * b + ' pages read. ' + (7 * b + c * 5) + ' − ' + 7 * b + ' = ' + c * 5 + '.'); }
    if (s === 4) { a = r.int(12, 35); b = r.int(4, 9); c = r.int(12, 40); return k ? q('A theatre has ' + a + ' rows of ' + b + ' seats and ' + c + ' seats in the balcony. How many seats are there altogether?', numOpts(r, s, a * b + c, [a * b, a + b + c, a * b + c + 10, (a + c) * b]), a + ' × ' + b + ' = ' + a * b + '. Add ' + c + ': ' + (a * b + c) + '.') : q(N[0] + ' saves £' + b + ' a week for ' + a + ' weeks, then spends £' + c + '. How much money is left?', numOpts(r, s, a * b - c, [a * b, a * b + c, a * b - c + 10], { fmt: function (x) { return '£' + x; } }), '£' + b + ' × ' + a + ' = £' + a * b + '. Take away £' + c + '.'); }
    if (s === 5) { a = r.int(6, 24); b = r.int(3, 9); c = r.int(2, 5); t = a * c; return q(N[0] + ' is ' + c + ' times as old as ' + N[1] + '. Their ages add up to ' + (a + t) + '. How old is ' + N[0] + '?', numOpts(r, s, t, [a, t + c, t - c, (a + t) / 2], { whole: 1 }), 'That is ' + (c + 1) + ' equal parts. ' + (a + t) + ' ÷ ' + (c + 1) + ' = ' + a + ', so ' + N[0] + ' is ' + c + ' × ' + a + ' = ' + t + '.'); }
    if (k === 0) { a = r.int(3, 9) * 5; b = r.int(2, 6) * 5 + a; c = r.int(2, 4); var e = r.int(2, 5); return q('A pencil costs ' + a + 'p and a pen costs ' + b + 'p. What is the total cost of ' + c + ' pencils and ' + e + ' pens?', numOpts(r, s, a * c + b * e, [a * e + b * c, (a + b) * (c + e), a * c + b * e + 10, a * c + b * e - 10, a * c + b * e + 100], { step: 5, fmt: money }), c + ' × ' + a + 'p = ' + money(a * c) + ' and ' + e + ' × ' + b + 'p = ' + money(b * e) + '. Total ' + money(a * c + b * e) + '.'); }
    if (k === 1) { a = r.int(20, 60) * 5; b = r.int(6, 30) * 2; return q(N[0] + ' and ' + N[1] + ' have ' + a + ' cards between them. ' + N[0] + ' has ' + (a % 2 ? b + 1 : b) + ' more than ' + N[1] + '. How many does ' + N[0] + ' have?', numOpts(r, s, (a + (a % 2 ? b + 1 : b)) / 2, [(a - (a % 2 ? b + 1 : b)) / 2, Math.floor(a / 2) + b, Math.floor(a / 2), a - b], {}), 'Take off the extra ' + (a % 2 ? b + 1 : b) + ', halve what is left to get ' + (a - (a % 2 ? b + 1 : b)) / 2 + ', then add the extra back on.'); }
    a = r.int(3, 8); b = r.int(12, 45); c = r.int(6, 12); return q('A tap fills ' + a + ' litres every minute. A tank holds ' + a * b + ' litres and already has ' + a * c + ' litres in it. How many minutes will it take to fill?', numOpts(r, s, b - c, [b, b + c, b - c + 1, c, b - c - 2], { min: 1 }), 'It needs ' + a * b + ' − ' + a * c + ' = ' + a * (b - c) + ' litres. ' + a * (b - c) + ' ÷ ' + a + ' = ' + (b - c) + ' minutes.');
  });
})();
