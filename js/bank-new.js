/* More question types that are worked out fresh each time. d runs from 0 to 1 through a stage, so each numbered level is a little harder. */
(function () {
  function A(id, subject, skill, stages, make) { Bank.add({ id: id, subject: subject, skill: skill, stages: stages, make: make }); }
  function q(text, o, why, extra) { return Object.assign({ q: text, opts: o.opts, ans: o.ans, why: why }, extra); }
  var NAMES = ['Ava', 'Ben', 'Dev', 'Ella', 'Hari', 'Isla', 'Kira', 'Leo', 'Maya', 'Noah', 'Priya', 'Zara'];

  /* ---------- maths ---------- */
  A('m-line', 'maths', 'Number sense', [1, 2, 3], function (r, s, d) {
    var step = s === 1 ? (d < .5 ? 1 : 2) : s === 2 ? r.pick(d < .5 ? [2, 5] : [5, 10]) : r.pick([20, 25, 50, 100]), a = step * (s === 1 ? 0 : r.int(0, 6)), at = r.int(1, 9), v = a + at * step, show = s === 1 ? 5 : 10, b = '<path d="M20 60H420" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>', i;
    for (i = 0; i <= 10; i++) b += '<path d="M' + (20 + i * 40) + ' ' + (i % 5 ? 53 : 48) + 'v' + (i % 5 ? 14 : 24) + '" stroke="' + INK + '" stroke-width="2.5"/>' + (i % show || i === at ? '' : T(20 + i * 40, 88, a + i * step, { s: 18 }));
    if (s === 1) for (i = 1; i < 10; i++) if (i % 5 && Math.abs(i - at) > 1) b += T(20 + i * 40, 88, i * step, { s: 18 });
    b += '<path d="M' + (20 + at * 40) + ' 44v-28M' + (12 + at * 40) + ' 34l8 10 8-10" stroke="#c22f2f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    return q('What number is the arrow pointing to?', numOpts(r, s, v, [v + step, v - step, a + at, v + 2 * step], { step: step, min: 0 }), 'Each small step is worth ' + step + '. Count along from ' + a + ': ' + v + '.', { fig: svg(440, 104, b, { label: 'A number line with an arrow' }) });
  });
  A('m-ruler', 'maths', 'Measuring', [1, 2, 3], function (r, s, d) {
    var from = s === 1 ? 0 : s === 2 && d < .5 ? 0 : r.int(1, 3), len = r.int(2, 10 - from), half = s === 3 && from + len < 10 && r.chance(.6) ? .5 : 0, L = len + half, b = '<rect x="10" y="52" width="440" height="46" fill="#ffe9ad" stroke="' + INK + '" stroke-width="2"/>', i, x = function (c) { return 30 + c * 40; };
    for (i = 0; i <= 20; i++) b += '<path d="M' + x(i / 2) + ' 52v' + (i % 2 ? 8 : 15) + '" stroke="' + INK + '" stroke-width="2"/>' + (i % 2 ? '' : T(x(i / 2), 82, i / 2, { s: 16 }));
    b += '<path d="M' + x(from) + ' 18h' + (L * 40 - 16) + 'l16 12-16 12H' + x(from) + 'z" fill="#4d8fd6" stroke="' + INK + '" stroke-width="2"/><path d="M' + x(from) + ' 12V52M' + x(from + L) + ' 12V52" stroke="#c22f2f" stroke-width="1.5" stroke-dasharray="4 4"/>';
    return q('How long is the crayon?', numOpts(r, s, L, [L + 1, L - 1, from ? from + L : L + 2, L + .5 * (s === 3 ? 1 : 4)], { min: 1, fmt: function (v) { return v + ' cm'; } }), from ? 'It starts at ' + from + ' and ends at ' + (from + L) + ', so take away: ' + (from + L) + ' − ' + from + ' = ' + L + ' cm.' : 'It starts at 0 and ends at ' + L + ', so it is ' + L + ' cm long.', { fig: svg(460, 104, b, { label: 'A crayon above a ruler marked in centimetres' }) });
  });
  A('m-oddeven', 'maths', 'Number sense', [2, 3], function (r, s, d) {
    var odd = r.chance(.5), hi = s === 2 ? (d < .5 ? 30 : 99) : 999, lo = s === 2 ? 2 : 100, n = function (o) { return r.int(Math.ceil(lo / 2), Math.floor((hi - 1) / 2)) * 2 + (o ? 1 : 0); }, a = n(odd), w = {}; while (Object.keys(w).length < 3) w[n(!odd)] = 1;
    return q('Which of these is an **' + (odd ? 'odd' : 'even') + '** number?', choose(r, s, a, Object.keys(w).map(Number)), 'Look at the last digit. Even numbers end in 0, 2, 4, 6 or 8. ' + a + ' ends in ' + a % 10 + ', so it is ' + (odd ? 'odd' : 'even') + '.');
  });
  A('m-calendar', 'maths', 'Time', [2, 3, 4], function (r, s, d) {
    var u = { 2: [['weeks', 'days', 7, 2, 5], ['days', 'hours', 24, 1, 2]], 3: [['weeks', 'days', 7, 3, 9], ['minutes', 'seconds', 60, 2, 5], ['years', 'months', 12, 2, 5]], 4: [['hours', 'minutes', 60, 3, 9], ['years', 'months', 12, 4, 11], ['days', 'hours', 24, 3, 7]] }[s], c = r.pick(u), n = r.int(c[3], c[4]), x = s > 2 && d > .4 ? r.int(1, Math.min(9, c[2] - 1)) : 0, t = n * c[2] + x, one = function (k, w) { return k + ' ' + (k === 1 ? w.slice(0, -1) : w); };
    return q('How many ' + c[1] + ' are there in ' + one(n, c[0]) + (x ? ' and ' + one(x, c[1]) : '') + '?', numOpts(r, s, t, [t + c[2], t - c[2], n * 10 + x, t + 1, n + c[2]], { min: 1 }), 'There are ' + c[2] + ' ' + c[1] + ' in 1 ' + c[0].slice(0, -1) + '. ' + n + ' × ' + c[2] + ' = ' + n * c[2] + (x ? ', and ' + x + ' more makes ' + t : '') + '.');
  });
  A('m-think', 'maths', 'Missing numbers', [3, 4, 5, 6], function (r, s, d) {
    var x = r.int(3, s === 3 ? 12 : s === 4 ? 20 : 30), m = r.int(2, s === 3 ? 5 : s === 4 ? 8 : 12), c = r.int(2, s < 5 ? 15 : 40), plus = r.chance(.5) || m * x <= c, t = m * x + (plus ? c : -c);
    if (s === 6 && d > .4) { var y = x * 2, u = y / 2 + c, k = r.int(2, 5); return q('I think of a number. I halve it, add ' + c + ', then multiply by ' + k + '. The answer is ' + u * k + '. What was my number?', numOpts(r, s, y, [x, y + c, u, y + 2, y - 2, 2 * u], { min: 1 }), 'Work backwards. ' + u * k + ' ÷ ' + k + ' = ' + u + '. ' + u + ' − ' + c + ' = ' + x + '. Double ' + x + ' is ' + y + '.'); }
    return q('I think of a number. I multiply it by ' + m + ', then ' + (plus ? 'add ' : 'take away ') + c + '. The answer is ' + t + '. What was my number?', numOpts(r, s, x, [m * x, x + 1, x - 1, x + m, Math.floor(t / m) + 2], { min: 1 }), 'Work backwards. ' + t + (plus ? ' − ' : ' + ') + c + ' = ' + m * x + '. ' + m * x + ' ÷ ' + m + ' = ' + x + '.');
  });
  A('m-fraccomp', 'maths', 'Fractions', [3, 4, 5, 6], function (r, s, d) {
    var big = r.chance(.5), n = optCount(s), list = [], seen = {}, D = s === 4 ? r.pick([[2, 4, 8], [3, 6, 12], [5, 10, 20]]) : s === 5 ? [2, 3, 4, 6, 12] : [3, 4, 5, 8, 10, 12], g = 0;
    if (s === 3) { var den = r.int(5, 12), same = r.chance(.5); r.some([2, 3, 4, 5, 6, 7, 8, 9, 10], n).forEach(function (k) { list.push(same ? null : [1, k]); }); if (same) list = r.some(Array.from({ length: den - 1 }, function (_, i) { return i + 1; }), n).map(function (k) { return [k, den]; }); }
    else while (list.length < n && g++ < 400) { var b = r.pick(D), a = r.int(1, b - 1), v = (a / b).toFixed(5); if (!seen[v] && gcd(a, b) === 1) { seen[v] = 1; list.push([a, b]); } }
    var best = list.slice().sort(function (p, t) { return big ? t[0] / t[1] - p[0] / p[1] : p[0] / p[1] - t[0] / t[1]; })[0], l = r.shuffle(list), cd = list.reduce(function (m, f) { return lcm(m, f[1]); }, 1);
    return q('Which fraction is the **' + (big ? 'largest' : 'smallest') + '**?', { opts: l.map(function (f) { return f[0] + '/' + f[1]; }), ans: [l.indexOf(best)] }, s === 3 ? (best[0] === 1 && list.every(function (f) { return f[0] === 1; }) ? 'The more pieces you cut, the smaller each piece is. ' : 'The pieces are all the same size, so compare how many there are. ') + best[0] + '/' + best[1] + ' is the ' + (big ? 'largest' : 'smallest') + '.' : 'Change them all to the same bottom number, ' + cd + ': ' + l.map(function (f) { return f[0] + '/' + f[1] + ' is ' + f[0] * cd / f[1] + ' parts'; }).join(', ') + '.');
  });
  A('m-twoway', 'maths', 'Charts and tables', [3, 4, 5, 6], function (r, s, d) {
    var R = r.pick([['Year 3', 'Year 4', 'Year 5'], ['Oak class', 'Elm class', 'Ash class'], ['Monday', 'Tuesday', 'Wednesday']]), C = r.pick([['Football', 'Netball'], ['Packed lunch', 'Hot lunch'], ['Walk', 'Bus']]), hi = s === 3 ? 12 : 30, v = R.map(function () { return [r.int(4, hi), r.int(4, hi)]; }), tot = v.map(function (x) { return x[0] + x[1]; }), i = r.int(0, 2), j = r.int(0, 1), t;
    var rows = R.map(function (n, k) { return [n, k === i && s > 3 && j === 0 ? '?' : String(v[k][0]), k === i && s > 3 && j === 1 ? '?' : String(v[k][1]), String(tot[k])]; });
    if (s === 3) { t = v[0][j] + v[1][j] + v[2][j]; return q('How many children are in the ' + C[j] + ' column altogether?', numOpts(r, s, t, [v[0][1 - j] + v[1][1 - j] + v[2][1 - j], t + 10, t - 1, tot[0]], { min: 1 }), 'Add down the ' + C[j] + ' column: ' + v.map(function (x) { return x[j]; }).join(' + ') + ' = ' + t + '.', { fig: tableFig([''].concat(C, ['Total']), rows) }); }
    var a = v[i][j]; if (s === 4) return q('What number is missing from the table?', numOpts(r, s, a, [tot[i], tot[i] + v[i][1 - j], a + 10, a - 1, a + 1], { min: 1 }), 'Each row adds up to its total. ' + tot[i] + ' − ' + v[i][1 - j] + ' = ' + a + '.', { fig: tableFig([''].concat(C, ['Total']), rows) });
    t = v[0][j] + v[1][j] + v[2][j]; return q('One number is missing. How many children are in the ' + C[j] + ' column altogether?', numOpts(r, s, t, [t - a, tot[0] + tot[1] + tot[2], t + 10, t - 1, tot[0] + tot[1] + tot[2] - t], { min: 1 }), 'First find the missing number: ' + tot[i] + ' − ' + v[i][1 - j] + ' = ' + a + '. Then add the column: ' + v.map(function (x) { return x[j]; }).join(' + ') + ' = ' + t + '.', { fig: tableFig([''].concat(C, ['Total']), rows) });
  });
  A('m-pie', 'maths', 'Charts and tables', [5, 6], function (r, s, d) {
    var F = r.pick(s === 5 ? [[4, 2, 2], [4, 3, 1], [2, 3, 3]] : [[4, 2, 1, 1], [3, 2, 2, 1], [3, 3, 1, 1]]), N = r.some(['Cats', 'Dogs', 'Fish', 'Birds', 'Mice'], F.length), tot = 8 * r.int(s === 5 ? 3 : 5, s === 5 ? 12 : 30), P = ['#7db4e6', '#f6c25b', '#9bd08a', '#f09a8c'], at = 0, b = '';
    F.forEach(function (f, i) { var a0 = at * Math.PI / 4, a1 = (at + f) * Math.PI / 4, m = (a0 + a1) / 2; at += f; b += '<path d="M110 110L' + (110 + 100 * Math.sin(a0)).toFixed(1) + ' ' + (110 - 100 * Math.cos(a0)).toFixed(1) + 'A100 100 0 ' + (f > 4 ? 1 : 0) + ' 1 ' + (110 + 100 * Math.sin(a1)).toFixed(1) + ' ' + (110 - 100 * Math.cos(a1)).toFixed(1) + 'Z" fill="' + P[i] + '" stroke="' + INK + '" stroke-width="2"/>' + T(110 + 66 * Math.sin(m), 110 - 66 * Math.cos(m), N[i], { s: 16 }); });
    for (var t = 0; t < 8; t++) b += '<path d="M' + (110 + 100 * Math.sin(t * Math.PI / 4)).toFixed(1) + ' ' + (110 - 100 * Math.cos(t * Math.PI / 4)).toFixed(1) + 'L' + (110 + 106 * Math.sin(t * Math.PI / 4)).toFixed(1) + ' ' + (110 - 106 * Math.cos(t * Math.PI / 4)).toFixed(1) + '" stroke="' + INK + '" stroke-width="2"/>';
    var i = r.int(0, F.length - 1), v = tot * F[i] / 8, fig = svg(220, 220, b, { label: 'A pie chart', max: 280 }), key = frac(F[i], 8);
    if (s === 6 && r.chance(.5)) return q('The marks round the edge split this pie chart into eight equal parts. ' + v + ' children chose ' + N[i].toLowerCase() + '. How many children were asked altogether?', numOpts(r, s, tot, [v * 2, v * 4, v * 8, tot + 8, tot - 8], { min: 1, step: 8 }), N[i] + ' takes up ' + key + ' of the circle. One eighth is ' + tot / 8 + ', so eight eighths are ' + tot + '.', { fig: fig });
    return q('The marks round the edge split this pie chart into eight equal parts. ' + tot + ' children were asked. How many chose ' + N[i].toLowerCase() + '?', numOpts(r, s, v, [tot / 2, tot / 4, tot / 8, v + tot / 8, v - tot / 8], { min: 1 }), N[i] + ' takes up ' + key + ' of the circle. ' + key + ' of ' + tot + ' is ' + v + '.', { fig: fig });
  });

  /* ---------- verbal reasoning ---------- */
  var DICT = { 2: 'apple,ball,cat,dog,egg,fish,goat,hat,jam,king,lamp,moon,nest,owl,pig,queen,ring,sun,tent,van', 3: 'bag,bed,big,box,bus,cake,cold,cup,dig,doll,dust,fan,fish,fox,ham,hill,hut,lamp,leaf,log', 4: 'brake,bread,brick,broom,brush,clap,clean,climb,clock,club,plan,plead,plink,plot,plum,trap,tread,trick,trot,trust', 5: 'stable,stain,stall,stamp,stand,staple,start,state,strand,strange,straw,stray,stream,street,stretch,strict,stride,string,stripe,stroke', 6: 'compact,company,compare,compass,compel,compete,compile,complain,complete,complex,comply,compose,compound,compress,comprise,compute' };
  A('v-abc', 'verbal', 'Letter patterns', [2, 3, 4, 5, 6], function (r, s, d) {
    var w = r.some(DICT[s].split(','), optCount(s)), o = w.slice().sort(), k = s < 4 ? r.pick([0, o.length - 1]) : r.int(0, o.length - 1), at = k === 0 ? 'first' : k === o.length - 1 ? 'last' : ['', 'second', 'third', 'fourth'][k];
    return { q: 'Put these words in dictionary order. Which one comes **' + at + '**?', opts: w, ans: [w.indexOf(o[k])], why: 'Compare the first letters. If they match, move on to the next letter. In order: ' + o.join(', ') + '.' };
  });
  A('v-balance', 'verbal', 'Number logic', [3, 4, 5, 6], function (r, s, d) {
    var x = r.int(2, s < 5 ? 10 : 15), L, R, a, b, c;
    if (s === 3) { b = r.int(2, 12); var t = x + b; a = r.int(1, t - 1); L = a + ' + ' + (t - a); R = b + ' + ?'; }
    else if (s === 4) { b = r.int(2, 9); t = x * b; a = r.int(1, t - 1); L = a + ' + ' + (t - a); R = b + ' × ?'; }
    else { b = r.int(2, 9); c = r.int(1, 15); t = x * b + c; var m = r.pick([2, 3, 4, 5]); a = Math.ceil((t + 1) / m); L = m + ' × ' + a + (m * a - t ? ' − ' + (m * a - t) : ''); R = b + ' × ? + ' + c; }
    return q('Both sides must be equal. Find the missing number.\n**' + L + ' = ' + R + '**', numOpts(r, s, x, [t, x + 1, x - 1, x + 2, b], { min: 1 }), 'The left side makes ' + t + '. ' + (s === 3 ? t + ' − ' + b + ' = ' + x : s === 4 ? t + ' ÷ ' + b + ' = ' + x : t + ' − ' + c + ' = ' + (t - c) + ', and ' + (t - c) + ' ÷ ' + b + ' = ' + x) + '.');
  });

  /* ---------- shapes ---------- */
  var FILL = ['#fff', '#9fb0bf', '#1d2b3a'], FNAME = ['white', 'grey', 'black'], SN = { 0: 'circle', 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon' };
  function shape(n, x, y, R, f) { var a = 'fill="' + f + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"'; return n ? '<polygon points="' + polyPts(n, x, y, R, n === 4 ? 45 : 0) + '" ' + a + '/>' : '<circle cx="' + x + '" cy="' + y + '" r="' + R * .9 + '" ' + a + '/>'; }
  A('s-count', 'shapes', 'Same and different', [1, 2], function (r, s, d) {
    var K = r.some([0, 3, 4, 6], s === 1 && d < .5 ? 2 : 3), C = ['#e2574c', '#3d8fd1', '#ffdf2b', '#5aa84f'], n = r.int(2, s === 1 ? 5 : 8), cells = r.shuffle(Array.from({ length: s === 1 ? 10 : 15 }, function (_, i) { return i; })), b = '', col = r.pick(C), both = s === 2 && d > .4;
    var total = s === 1 ? 10 : 15; for (var i = 0; i < total; i++) { var hit = i < n, k, f; if (both) { if (hit) { k = K[0]; f = col; } else if (r.chance(.5)) { k = K[0]; f = r.pick(C.filter(function (c) { return c !== col; })); } else { k = r.pick(K.slice(1)); f = col; } } else { k = hit ? K[0] : r.pick(K.slice(1)); f = r.pick(C); } b += shape(k, 40 + cells[i] % 5 * 70, 40 + Math.floor(cells[i] / 5) * 70, 26, f); }
    var cn = { '#e2574c': 'red', '#3d8fd1': 'blue', '#ffdf2b': 'yellow', '#5aa84f': 'green' }[col], nm = (both ? cn + ' ' : '') + SN[K[0]] + 's';
    return q('How many **' + nm + '** can you find?', numOpts(r, s, n, [n + 1, n - 1, n + 2], { min: 1 }), 'Go along each row and touch every one of the ' + nm + '. There are ' + n + '.', { fig: svg(360, total / 5 * 70 + 10, b, { label: 'A mixture of shapes', max: 420 }) });
  });
  /* each letter stands for one feature; three examples are enough to work them all out */
  A('s-code', 'shapes', 'Shape codes', [3, 4, 5, 6], function (r, s, d) {
    var K = r.some([0, 3, 4, 5, 6], 3), F = r.some([0, 1, 2], 2), L = r.some('ABCDEFGH'.split(''), 3), M = r.some('LMNPQR'.split(''), 2), Z = r.some('VWXYZ'.split(''), 2), three = s > 4, give, ask;
    if (three) { give = [[0, 0, 0], [0, 1, 1], [1, 0, 1]]; ask = [1, 1, 0]; } else if (s === 4) { give = [[0, 0], [1, 0], [2, 1], [0, 1]]; ask = r.pick([[1, 1], [2, 0]]); } else { give = [[0, 0], [0, 1], [1, 0]]; ask = [1, 1]; }
    var code = function (t) { return L[t[0]] + M[t[1]] + (three ? Z[t[2]] : ''); }, draw = function (t, i, c) { return '<rect x="' + (i * 104 + 4) + '" y="4" width="92" height="92" rx="6" fill="#fff" stroke="#8492a0" stroke-width="2"/>' + shape(K[t[0]], i * 104 + 50, 50, three && t[2] ? 20 : 34, FILL[F[t[1]]]) + T(i * 104 + 50, 118, c, { s: 22, w: 700, c: c === '?' ? '#c22f2f' : INK }); };
    var all = r.shuffle(give), body = all.map(function (t, i) { return draw(t, i, code(t)); }).join('') + draw(ask, all.length, '?'), w = [];
    [0, 1, 2].slice(0, s === 4 ? 3 : 2).forEach(function (a) { [0, 1].forEach(function (b) { (three ? [0, 1] : [0]).forEach(function (c) { var t = three ? [a, b, c] : [a, b]; if (String(t) !== String(ask)) w.push(code(t)); }); }); });
    return q('Each letter stands for one thing about the shape. What is the code for the last shape?', choose(r, s, code(ask), r.shuffle(w), { n: s === 3 ? 4 : 5 }), 'Find two pictures that share a letter and see what is the same. ' + L[ask[0]] + ' means ' + SN[K[ask[0]]] + ', ' + M[ask[1]] + ' means ' + FNAME[F[ask[1]]] + (three ? ' and ' + Z[ask[2]] + ' means ' + (ask[2] ? 'small' : 'large') : '') + '.', { fig: svg((all.length + 1) * 104, 136, body, { label: 'Shapes with letter codes underneath' }) });
  });
})();
