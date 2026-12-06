/* Non-verbal and spatial reasoning. Every picture is drawn from a description, so the right answer is known by construction. */
(function () {
  function S(id, skill, stages, make) { Bank.add({ id: 's-' + id, subject: 'shapes', skill: skill, stages: stages, make: make }); }
  var FILL = { white: '#fff', grey: '#9fb0bf', black: '#1d2b3a' }, FN = ['white', 'grey', 'black'];
  var COL = ['#e2574c', '#3d8fd1', '#f2b02e', '#5aa84f', '#9a63c7'];
  function box(body, o) { o = o || {}; var s = o.size || 100; return '<svg class="tile" viewBox="0 0 ' + s + ' ' + s + '" aria-hidden="true">' + body + '</svg>'; }
  function shp(n, cx, cy, R, fill, rot) {
    var a = 'fill="' + (FILL[fill] || fill) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"';
    if (n === 0) return '<circle cx="' + cx + '" cy="' + cy + '" r="' + R * .9 + '" ' + a + '/>';
    if (n === 'star') { var p = []; for (var i = 0; i < 10; i++) { var q = i * Math.PI / 5 - Math.PI / 2 + (rot || 0) * Math.PI / 180, k = i % 2 ? R * .45 : R; p.push((cx + k * Math.cos(q)).toFixed(1) + ',' + (cy + k * Math.sin(q)).toFixed(1)); } return '<polygon points="' + p.join(' ') + '" ' + a + '/>'; }
    return '<polygon points="' + polyPts(n, cx, cy, R, (n === 4 ? 45 : 0) + (rot || 0)) + '" ' + a + '/>';
  }
  var NAME = { 0: 'circle', 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', star: 'star' };
  /* answers as pictures; wrong ones that look identical to another choice are dropped */
  function pics(r, n, right, wrong) {
    var seen = {}; seen[right] = 1; var w = []; wrong.forEach(function (x) { if (x && !seen[x] && w.length < n - 1) { seen[x] = 1; w.push(x); } });
    var all = r.shuffle([right].concat(w)); return { opts: all, ans: [all.indexOf(right)], pic: 1 };
  }
  function strip(tiles) { return '<div class="strip">' + tiles.map(function (t) { return t === '?' ? '<span class="cell q">?</span>' : '<span class="cell">' + t + '</span>'; }).join('') + '</div>'; }
  function grid(tiles, n) { return '<div class="sgrid" style="--n:' + n + '">' + tiles.map(function (t) { return t === '?' ? '<span class="cell q">?</span>' : '<span class="cell">' + t + '</span>'; }).join('') + '</div>'; }
  function nOpt(s) { return s === 1 ? 3 : s < 4 ? 4 : 5; }
  function out(q, p, why, fig) { return { q: q, opts: p.opts, ans: p.ans, pic: 1, why: why, fig: fig }; }

  /* ---- stage 1 to 2: colour and shape patterns ---- */
  S('pattern', 'Patterns', [1, 2], function (r, s, d) {
    var K = r.some([0, 3, 4, 'star', 6], 3), C = r.some(COL, 3), P = (s === 1 ? (d < .5 ? ['AB'] : ['AB', 'AAB', 'ABB']) : ['ABC', 'AAB', 'ABB', 'ABAC']), p = r.pick(P), len = p.length < 4 ? p.length * 2 : 6;
    len = r.int(p.length * 2 - 1 > 4 ? p.length * 2 - 1 : 4, p.length * 2 + 1); if (len > 6) len = 6;
    var t = function (ch) { var i = 'ABC'.indexOf(ch); return box(shp(K[i], 50, 52, 36, C[i])); }, seq = []; for (var i = 0; i < len; i++) seq.push(t(p[i % p.length])); var a = p[len % p.length], u = 'ABC'.split('');
    var i2 = u.indexOf(a), w = u.filter(function (x) { return x !== a; }).map(t).concat([box(shp(K[i2], 50, 52, 36, C[(i2 + 1) % 3])), box(shp(K[(i2 + 1) % 3], 50, 52, 36, C[i2]))]);
    return out('What comes next in the pattern?', pics(r, nOpt(s), t(a), w), 'Say the pattern out loud: ' + p.split('').map(function (x) { return NAME[K['ABC'.indexOf(x)]]; }).join(', ') + '. Then it starts again.', strip(seq.concat(['?'])));
  });
  S('match', 'Same and different', [1, 2], function (r, s, d) {
    var F = function (o) { // a little face-like tile: shape, colour, spots, hat
      return box(shp(o.k, 50, 58, 36, o.c) + Array.from({ length: o.n }, function (_, i) { return '<circle cx="' + (50 + (i - (o.n - 1) / 2) * 15) + '" cy="60" r="5" fill="' + INK + '"/>'; }).join('') + (o.h ? '<path d="M38 22h24l-5-16H43z" fill="' + INK + '"/>' : ''));
    }, b = { k: r.pick([0, 4, 6]), c: r.pick(COL), n: r.int(1, 3), h: r.chance(.5) }, v = [Object.assign({}, b, { n: b.n % 3 + 1 }), Object.assign({}, b, { h: !b.h }), Object.assign({}, b, { k: b.k === 0 ? 4 : 0 }), Object.assign({}, b, { c: COL[(COL.indexOf(b.c) + 1) % 5] })];
    if (s === 2) { var o = F(v[r.int(0, 3)]), n = 4, all = r.shuffle([o, F(b), F(b), F(b)]); return { q: 'Which one is different from the others?', opts: all, ans: [all.indexOf(o)], pic: 1, same: 1, why: 'Check the shape, the colour, the spots and the hat. Three are exactly the same.' }; }
    return out('Which one is exactly the same as this?', pics(r, 3, F(b), r.shuffle(v).map(F)), 'Check the shape, the colour, the spots and the hat.', strip([F(b)]));
  });

  S('size', 'Same and different', [1], function (r, s, d) {
    var k = r.pick([0, 4, 'star', 6]), big = r.chance(.5), c = r.some(COL, 3), z = r.shuffle(d < .5 ? [16, 28, 42] : [26, 33, 41]), w = big ? Math.max.apply(0, z) : Math.min.apply(0, z);
    return { q: 'Which ' + NAME[k] + ' is the ' + (big ? 'biggest' : 'smallest') + '?', opts: z.map(function (R, i) { return box(shp(k, 50, 50, R, c[i])); }), ans: [z.indexOf(w)], pic: 1, why: 'Look at how much space each one fills.' };
  });
  S('tower', 'Cubes and 3D', [1], function (r, s, d) {
    var h = r.some([1, 2, 3, 4, 5], 3), tall = r.chance(.5), w = tall ? Math.max.apply(0, h) : Math.min.apply(0, h), c = r.pick(COL), t = function (n) { var b = ''; for (var i = 0; i < n; i++) b += '<rect x="41" y="' + (78 - i * 18) + '" width="18" height="18" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; return box(b); };
    if (d > .5) { var at = r.int(0, 2), n = h[at]; return { q: 'Which tower has ' + plural(n, 'block') + '?', opts: h.map(t), ans: [at], pic: 1, why: 'Count the blocks from the bottom to the top.' }; }
    return { q: 'Which tower is the ' + (tall ? 'tallest' : 'shortest') + '?', opts: h.map(t), ans: [h.indexOf(w)], pic: 1, why: 'It has ' + plural(w, 'block') + '.' };
  });

  /* ---- sequences, stages 3 to 6 ---- */
  function figure(o) { // outer shape, fill, a dot that travels round the corners, stripes, arrow rotation
    var b = shp(o.k, 50, 50, o.big ? 40 : 27, o.f);
    if (o.dot !== undefined) { var c = [[14, 14], [86, 14], [86, 86], [14, 86]][((o.dot % 4) + 4) % 4]; b += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="7" fill="' + INK + '"/>'; }
    if (o.n) for (var i = 0; i < o.n; i++) b += '<path d="M' + (50 + (i - (o.n - 1) / 2) * 9) + ' 41v18" stroke="' + (o.f === 'black' ? '#fff' : INK) + '" stroke-width="3.500" stroke-linecap="round"/>';
    if (o.ar !== undefined) b += '<g transform="rotate(' + (((o.ar % 360) + 360) % 360) + ' 50 50)"><path d="M50 ' + 64 + 'V36M41 45l9-10 9 10" stroke="' + (o.f === 'black' ? '#fff' : INK) + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
    return box(b);
  }
  S('seq', 'Sequences', [2, 3, 4, 5, 6], function (r, s, d) {
    var base = { k: r.pick([0, 4, 5, 6]), f: 'white' }, rules = [], nR = s === 2 ? 1 : s < 5 ? 2 : 3, kinds = r.some(s === 2 ? ['dot', 'n'] : s === 3 ? ['dot', 'n', 'f'] : ['dot', 'f', 'k', 'inner'], nR), st = {}, dir = r.pick([1, -1]);
    var inner = kinds.indexOf('inner') >= 0 ? r.pick(['n', 'ar']) : null, av = r.pick([45, 90, -90, -45]), fs = r.int(0, 2), ds = r.int(0, 3), ks = r.some([0, 4, 5, 6], 2), ns = r.int(1, s === 2 ? 1 : 2), fk = r.chance(.5) || s < 5;
    function at(i) {
      var o = { k: base.k, f: 'white' };
      if (kinds.indexOf('dot') >= 0) o.dot = ds + dir * i;
      if (kinds.indexOf('n') >= 0 || inner === 'n') o.n = ns + i;
      if (kinds.indexOf('f') >= 0) o.f = fk ? FN[(fs + i) % 3] : (i % 2 ? 'grey' : 'white');
      if (kinds.indexOf('k') >= 0) o.k = ks[i % 2];
      if (inner === 'ar') o.ar = i * av;
      return o;
    }
    var L = s === 2 ? 3 : 4, A = at(L), w = [], M = function (ch) { w.push(figure(Object.assign({}, A, ch))); };
    if (A.dot !== undefined) { M({ dot: A.dot + 1 }); M({ dot: A.dot + 2 }); M({ dot: A.dot - 1 }); } if (A.n) { M({ n: A.n - 1 }); M({ n: A.n + 1 }); M({ n: A.n + 2 }); if (A.n > 2) M({ n: A.n - 2 }); } if (kinds.indexOf('f') >= 0) FN.forEach(function (f) { M({ f: f }); }); if (kinds.indexOf('k') >= 0) { M({ k: at(L - 1).k }); M({ k: 3 }); } if (inner === 'ar') { M({ ar: A.ar + av }); M({ ar: A.ar - av }); M({ ar: A.ar + 180 }); }
    if (A.dot !== undefined) M({ dot: A.dot + 1, n: A.n ? A.n - 1 : undefined, k: kinds.indexOf('k') >= 0 ? at(L - 1).k : A.k }); if (kinds.indexOf('f') >= 0 && kinds.indexOf('k') >= 0) M({ f: at(L - 1).f, k: at(L - 1).k });
    var why = []; if (A.dot !== undefined) why.push('the dot moves one corner ' + (dir > 0 ? 'clockwise' : 'anticlockwise')); if (A.n) why.push('one more line is added'); if (kinds.indexOf('f') >= 0) why.push('the shading changes in turn'); if (kinds.indexOf('k') >= 0) why.push('the outer shape swaps'); if (inner === 'ar') why.push('the arrow turns ' + Math.abs(av) + '° ' + (av > 0 ? 'clockwise' : 'anticlockwise'));
    var sq = []; for (var i = 0; i < L; i++) sq.push(figure(at(i)));
    return out('Choose the picture that comes next.', pics(r, nOpt(s), figure(A), r.shuffle(w)), 'Follow one thing at a time: ' + why.join('; ') + '.', strip(sq.concat(['?'])));
  });

  /* ---- grids ---- */
  S('grid', 'Grids', [3, 4, 5, 6], function (r, s, d) {
    var n = s < 5 ? 2 : 3, ks = r.some([0, 3, 4, 6, 5], n), fs = r.shuffle(FN), lat = s === 6, sh = r.pick([1, 2]), cell = function (a, b) { return { k: ks[b], f: fs[lat ? (a + b * sh) % 3 : a] }; };
    var num = s === 4 || s === 6, dr = function (o) { return figure(o); }, T = [], miss = s < 4 ? n * n - 1 : r.int(0, n * n - 1), A;
    for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) { var o = cell(a, b); if (num) o.n = lat ? (a + 2 * b) % 3 + 1 : a + b + 1; if (a * n + b === miss) { A = o; T.push('?'); } else T.push(dr(o)); }
    var w = []; ks.forEach(function (k) { w.push(dr(Object.assign({}, A, { k: k }))); }); FN.forEach(function (f) { w.push(dr(Object.assign({}, A, { f: f }))); }); if (num) [1, 2, 3].forEach(function (z) { w.push(dr(Object.assign({}, A, { n: z }))); }); w.push(dr(Object.assign({}, A, { k: ks[0], f: fs[1] })));
    return out('Choose the picture that completes the grid.', pics(r, nOpt(s), dr(A), r.shuffle(w.filter(function (x) { return x !== dr(A); }))), lat ? 'Each column has its own shape. Every row and column has one of each shading and one of each number of lines.' : 'Each column has the same shape and each row has the same shading' + (num ? ', and the lines go up by one as you move right or down' : '') + '.', grid(T, n));
  });

  /* ---- analogies ---- */
  S('changes', 'Shape links', [3, 4, 5, 6], function (r, s, d) {
    var ks = r.some([0, 3, 4, 5, 6], 3), f = r.pick(['white', 'grey']), rules = r.some(['big', 'fill', 'ar', 'n'], s < 5 ? 1 : 2);
    var mk = function (k) { var o = { k: k, f: f, big: false }; if (rules.indexOf('ar') >= 0) o.ar = 0; if (rules.indexOf('n') >= 0 && o.ar === undefined) o.n = 1; return o; };
    if (rules.indexOf('ar') >= 0 && rules.indexOf('n') >= 0) rules = ['ar', 'fill'];
    var t = r.pick([90, 180, 270]), ap = function (o, R) { o = Object.assign({}, o); if (R.indexOf('big') >= 0) o.big = true; if (R.indexOf('fill') >= 0) o.f = 'black'; if (R.indexOf('ar') >= 0) o.ar = t; if (R.indexOf('n') >= 0) o.n = 3; return o; };
    var A = mk(ks[0]), C = mk(ks[1]), D = ap(C, rules), w = [C, ap(A, rules), ap(C, rules.slice(0, 1)), ap(C, rules.slice(1)), Object.assign({}, D, { big: !D.big }), Object.assign({}, D, { f: D.f === 'black' ? f : 'black' }), Object.assign({}, D, { k: ks[2] })].map(figure);
    var say = { big: 'the shape gets bigger', fill: 'the shape turns black', ar: 'the arrow turns ' + (t === 180 ? 'upside down' : 'a quarter turn'), n: 'one line becomes three' };
    var cell = function (x) { return '<span class="cell">' + x + '</span>'; };
    return out('The first picture changes into the second. Change the third picture in the same way.', pics(r, nOpt(s), figure(D), r.shuffle(w)), 'What changed? ' + rules.map(function (x) { return say[x]; }).join(', and ') + '. Do the same to the third picture.', '<div class="strip link">' + cell(figure(A)) + '<b>→</b>' + cell(figure(ap(A, rules))) + '<i></i>' + cell(figure(C)) + '<b>→</b><span class="cell q">?</span></div>');
  });

  /* ---- odd one out by rule ---- */
  S('oddrule', 'Same and different', [3, 4, 5, 6], function (r, s, d) {
    var n = nOpt(s), K = [3, 4, 5, 6], kind = r.pick(s < 5 ? ['sides', 'fill', 'dots'] : ['sym', 'match', 'dotsides']), T = [], o = '', why, i;
    var dots = function (c, f) { var b = ''; for (var j = 0; j < c; j++) b += '<circle cx="' + (50 + ((j % 3) - (Math.min(c, 3) - 1) / 2) * 13) + '" cy="' + (50 + (Math.floor(j / 3)) * 13 - (c > 3 ? 4 : 0)) + '" r="4.500" fill="' + INK + '"/>'; return b; };
    if (kind === 'sides') { var k = r.pick([3, 4, 5, 6]), k2 = r.pick(K.filter(function (x) { return x !== k; })); for (i = 0; i < n - 1; i++) T.push(box(shp(k, 50, 50, 24 + i * 5, FN[i % 3], i * 23 + 5))); o = box(shp(k2, 50, 50, 36, r.pick(FN), 12)); why = 'All the others have ' + k + ' sides. Size, shading and turning do not matter.'; }
    else if (kind === 'fill') { var ks = r.shuffle([0, 3, 4, 5, 6]), f = r.pick(FN), f2 = r.pick(FN.filter(function (x) { return x !== f; })); for (i = 0; i < n - 1; i++) T.push(box(shp(ks[i], 50, 50, 36, f, i * 10))); o = box(shp(ks[n - 1], 50, 50, 36, f2)); why = 'All the others are ' + f + '.'; }
    else if (kind === 'dots') { var c = r.int(2, 4), kk = r.shuffle([0, 4, 5, 6, 3]); for (i = 0; i < n - 1; i++) T.push(box(shp(kk[i], 50, kk[i] === 3 ? 48 : 50, 42, 'white') + dots(c))); o = box(shp(kk[n - 1], 50, 50, 42, 'white') + dots(c + 1)); why = 'All the others have ' + c + ' dots inside.'; }
    else if (kind === 'dotsides') { var q = r.shuffle([3, 4, 5, 6]); for (i = 0; i < n - 1; i++) T.push(box(shp(q[i], 50, 50, 42, i === 4 ? 'grey' : 'white', 0) + dots(q[i]))); var z = r.pick([4, 5, 6]); o = box(shp(z, 50, 50, 42, 'grey') + dots(z - 1)); why = 'In all the others, the number of dots matches the number of sides.'; }
    else if (kind === 'match') { var pr = r.some([[0, 4], [3, 6], [4, 0], [5, 3], [6, 5], [0, 3]], 5), inn = function (a, b, x, y) { return box(shp(a, 50, 50, 42, x) + shp(b, 50, 50, 17, y)); }; for (i = 0; i < n - 1; i++) { var g = i % 2; T.push(inn(pr[i][0], pr[i][1], g ? 'grey' : 'white', g ? 'white' : 'grey')); } o = inn(pr[4][0], pr[4][1], 'grey', 'grey'); why = 'In all the others, the inside shape and outside shape have different shading.'; }
    else { // rotations of an L against one mirror image
      var P = r.pick(CH.filter(function (_, j) { return j !== 1; })), rot = r.shuffle([0, 1, 2, 3]); for (i = 0; i < n - 1; i++) T.push(poly(turn(P, rot[i]))); o = poly(turn(flip(P), r.int(0, 3))); why = 'All the others are the same shape turned round. The odd one has been flipped over.';
    }
    var all = r.shuffle(T.concat([o])); return { q: 'Which picture is the odd one out?', opts: all, ans: [all.indexOf(o)], pic: 1, why: why };
  });

  /* ---- shapes made of squares: reflecting, turning ---- */
  var CH = [[[0, 0], [0, 1], [0, 2], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1]], [[0, 0], [1, 0], [1, 1], [1, 2], [2, 1]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 1]], [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]]];
  function norm(p) { var mx = Math.min.apply(0, p.map(function (c) { return c[0]; })), my = Math.min.apply(0, p.map(function (c) { return c[1]; })); return p.map(function (c) { return [c[0] - mx, c[1] - my]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }); }
  function turn(p, n) { for (var i = 0; i < (n + 4) % 4; i++) p = p.map(function (c) { return [-c[1], c[0]]; }); return norm(p); }
  function flip(p) { return norm(p.map(function (c) { return [-c[0], c[1]]; })); }
  function poly(p, col) {
    p = norm(p); var w = Math.max.apply(0, p.map(function (c) { return c[0]; })) + 1, h = Math.max.apply(0, p.map(function (c) { return c[1]; })) + 1, k = Math.min(22, 88 / Math.max(w, h)), ox = 50 - w * k / 2, oy = 50 - h * k / 2;
    return box(p.map(function (c) { return '<rect x="' + (ox + c[0] * k) + '" y="' + (oy + c[1] * k) + '" width="' + k + '" height="' + k + '" fill="' + (col || '#8fc1e6') + '" stroke="' + INK + '" stroke-width="2.500"/>'; }).join(''));
  }
  S('rotate', 'Turning shapes', [3, 4, 5, 6], function (r, s, d) {
    var P = r.pick(s === 3 ? [CH[0], CH[6], CH[2]] : CH.filter(function (c) { return c.length === 5; })), t = r.int(1, 3), key = function (p) { return JSON.stringify(norm(p)); };
    var w = [0, 1, 2, 3].map(function (i) { return turn(flip(P), i); }), others = CH.filter(function (c) { return c !== P && c.length === P.length; }).map(function (c) { return turn(c, r.int(0, 3)); });
    var mir = {}; [0, 1, 2, 3].forEach(function (i) { mir[key(turn(P, i))] = 1; }); w = r.some(w, s < 5 ? 1 : 3).concat(r.shuffle(others)).concat(w).filter(function (p) { return !mir[key(p)]; });
    return out('Which picture is this shape turned round? It must not be flipped over.', pics(r, nOpt(s), poly(turn(P, t)), w.map(function (p) { return poly(p); })), 'Imagine turning the page. The right answer fits exactly; the others are flipped over or a different shape.', strip([poly(P)]));
  });
  S('reflect', 'Reflections', [2, 3, 4, 5, 6], function (r, s, d) {
    var n = s < 4 ? 3 : 4, k = 84 / n, cells, tries = 0, c = s < 4 ? 3 : r.int(5, 7), key = function (g) { return g.map(function (x) { return x.join(); }).sort().join(';'); };
    var F = { h: function (x) { return [n - 1 - x[0], x[1], x[2]]; }, v: function (x) { return [x[0], n - 1 - x[1], x[2]]; }, r: function (x) { return [n - 1 - x[1], x[0], x[2]]; }, u: function (x) { return [n - 1 - x[0], n - 1 - x[1], x[2]]; } };
    do { var all = []; for (var i = 0; i < n * n; i++) all.push([i % n, Math.floor(i / n), s > 4 && r.chance(.4) ? 1 : 0]); cells = r.some(all, c); } while ((key(cells) === key(cells.map(F.h)) || key(cells) === key(cells.map(F.v)) || key(cells.map(F.h)) === key(cells.map(F.r))) && tries++ < 50);
    function dr(g) { var b = '<rect x="8" y="8" width="84" height="84" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; g.slice().sort(function (a, z) { return a[1] - z[1] || a[0] - z[0]; }).forEach(function (x) { b += '<rect x="' + (8 + x[0] * k).toFixed(2) + '" y="' + (8 + x[1] * k).toFixed(2) + '" width="' + k.toFixed(2) + '" height="' + k.toFixed(2) + '" fill="' + (x[2] ? '#f2b02e' : '#33688f') + '"/>'; }); for (var i = 1; i < n; i++) b += '<path d="M' + (8 + i * k) + ' 8v84M8 ' + (8 + i * k) + 'h84" stroke="#b9c4ce" stroke-width="1"/>'; return box(b); }
    var A = cells.map(F.h), one = A.slice(); var empt = []; for (i = 0; i < n * n; i++) { var x = i % n, y = Math.floor(i / n); if (!A.some(function (z) { return z[0] === x && z[1] === y; })) empt.push([x, y, 0]); } one = one.slice(1).concat([r.pick(empt)]); var two = A.slice(0, -1).concat([r.pick(empt)]);
    return out('The dashed line is a mirror. Which picture is the reflection?', pics(r, nOpt(s), dr(A), [dr(cells), dr(cells.map(F.v)), dr(one), dr(cells.map(F.u)), dr(cells.map(F.r)), dr(two)]), 'Squares close to the mirror stay close to it. Left and right swap, but up and down stay the same.', '<div class="strip mirror"><span class="cell">' + dr(cells) + '</span><em></em><span class="cell q">?</span></div>');
  });

  /* ---- folding and punching ---- */
  S('fold', 'Folding paper', [4, 5, 6], function (r, s, d) {
    var two = s === 6 || s === 5 && d > .5, n = 4, spots = [], h = two ? r.int(1, 2) : r.int(1, 3), i; // paper is 4x4; holes are punched in the visible part
    var vis = []; for (i = 0; i < 16; i++) { var x = i % 4, y = Math.floor(i / 4); if (x >= 2 && (!two || y >= 2)) vis.push([x, y]); } spots = r.some(vis, h);
    var un = function (p) { var o = p.concat(p.map(function (c) { return [3 - c[0], c[1]]; })); return two ? o.concat(o.map(function (c) { return [c[0], 3 - c[1]]; })) : o; };
    var dr = function (p) { var seen = {}, b = '<rect x="8" y="8" width="84" height="84" fill="#fff3d6" stroke="' + INK + '" stroke-width="2.500"/>'; p.slice().sort(function (a, z) { return a[0] * 9 + a[1] - z[0] * 9 - z[1]; }).forEach(function (c) { if (seen[c]) return; seen[c] = 1; b += '<circle cx="' + (18.5 + c[0] * 21) + '" cy="' + (18.5 + c[1] * 21) + '" r="6.500" fill="' + INK + '"/>'; }); return box(b); };
    var A = un(spots), sl = function (dx, dy) { return un(spots.map(function (c) { return [2 + (c[0] - 2 + dx) % 2, two ? 2 + (c[1] - 2 + dy) % 2 : (c[1] + dy) % 4]; })); };
    var w = [dr(spots), dr(spots.concat(spots.map(function (c) { return [c[0] - 2, c[1]]; }))), dr(sl(1, 0)), dr(sl(0, 1)), dr(spots.concat(spots.map(function (c) { return [3 - c[0], 3 - c[1]]; }))), dr(sl(1, 1)), dr(A.slice(1))];
    var fold1 = box('<rect x="8" y="8" width="84" height="84" fill="#fff3d6" stroke="' + INK + '" stroke-width="2.500"/><path d="M50 8v84" stroke="' + INK + '" stroke-dasharray="6 5" stroke-width="2"/><path d="M24 50c10-16 30-18 48-6M72 44l-11-3M72 44l-6 9" stroke="#c22f2f" stroke-width="3" fill="none" stroke-linecap="round"/>');
    var fold2 = box('<rect x="8" y="8" width="84" height="84" fill="none" stroke="#b9c4ce" stroke-dasharray="4 4"/><rect x="50" y="8" width="42" height="84" fill="#f5dfa8" stroke="' + INK + '" stroke-width="2.500"/><path d="M50 50h42" stroke="' + INK + '" stroke-dasharray="6 5" stroke-width="2"/><path d="M64 24c16 8 18 28 8 46M72 70l1-11M72 70l10-5" stroke="#c22f2f" stroke-width="3" fill="none" stroke-linecap="round"/>');
    var last = box('<rect x="8" y="8" width="84" height="84" fill="none" stroke="#b9c4ce" stroke-dasharray="4 4"/><rect x="50" y="' + (two ? 50 : 8) + '" width="42" height="' + (two ? 42 : 84) + '" fill="#f5dfa8" stroke="' + INK + '" stroke-width="2.500"/>' + spots.map(function (c) { return '<circle cx="' + (18.5 + c[0] * 21) + '" cy="' + (18.5 + c[1] * 21) + '" r="6.500" fill="' + INK + '"/>'; }).join(''));
    return out('A square of paper is folded ' + (two ? 'twice' : 'in half') + ' and holes are punched through it. What does it look like unfolded?', pics(r, nOpt(s), dr(A), [w[0], w[1]].concat(r.shuffle(w.slice(2)))), 'Each hole goes through every layer. Unfold it and the holes appear like a reflection on the other side of each fold: ' + plural(A.length, 'hole') + ' in all.', strip(two ? [fold1, fold2, last] : [fold1, last]));
  });

  /* ---- cubes: blocks and views ---- */
  function iso(H, k, front) { // H[y][x] heights; drawn back to front
    k = k || 24; var n = H[0].length, m = H.length, b = '', cx = k * .87, cy = k * .5, mx = 0; H.forEach(function (row) { row.forEach(function (h) { mx = Math.max(mx, h); }); });
    var ox = m * cx + 4, oy = mx * k + 4;
    for (var y = 0; y < m; y++) for (var x = 0; x < n; x++) for (var z = 0; z < H[y][x]; z++) {
      var X = ox + (x - y) * cx, Y = oy + (x + y) * cy - z * k, P = function (a) { return a.map(function (p) { return (X + p[0] * cx).toFixed(1) + ',' + (Y + p[1] * cy).toFixed(1); }).join(' '); }, st = ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
      b += '<polygon points="' + P([[0, -2], [1, -1], [0, 0], [-1, -1]]) + '" fill="#ffe2a0"' + st + '<polygon points="' + P([[-1, -1], [0, 0], [0, 2], [-1, 1]]) + '" fill="#f2b02e"' + st + '<polygon points="' + P([[1, -1], [0, 0], [0, 2], [1, 1]]) + '" fill="#c9821a"' + st;
    }
    var W = (n + m) * cx + 8, HH = oy + (n + m) * cy + 6; if (!front) return svg(W, HH, b, { label: 'A pile of cubes', max: 260 });
    var fx = ox + (n / 2 - m) * cx, fy = oy + (n / 2 + m) * cy; // middle of the front edge on the ground
    b += '<path d="M' + (fx - 26) + ' ' + (fy + 18) + 'L' + (fx - 8) + ' ' + (fy + 6) + 'M' + (fx - 18) + ' ' + (fy + 5) + 'L' + (fx - 8) + ' ' + (fy + 6) + 'L' + (fx - 12) + ' ' + (fy + 16) + '" stroke="#c22f2f" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + T(fx - 30, fy + 28, 'Front', { s: 13, c: '#c22f2f' });
    return '<svg class="fig" viewBox="-34 0 ' + (W + 34) + ' ' + (HH + 22) + '" style="max-width:290px" role="img" aria-label="A pile of cubes with its front marked">' + b + '</svg>';
  }
  function pile(r, n, m, top) { // heights never rise towards the viewer, so every column can be seen
    var H = []; for (var y = 0; y < m; y++) { H.push([]); for (var x = 0; x < n; x++) { var cap = Math.min(y ? H[y - 1][x] : top, x ? H[y][x - 1] : top); H[y].push(x + y === 0 ? top : r.int(Math.max(0, cap - 2), cap)); } } return H;
  }
  S('blocks', 'Cubes and 3D', [2, 3, 4, 5], function (r, s, d) {
    var H = pile(r, s < 4 ? 2 : 3, s === 2 ? 1 : 2, s < 4 ? 2 : 3), t = 0; H.forEach(function (a) { a.forEach(function (h) { t += h; }); }); var seen = 0; H.forEach(function (a, y) { a.forEach(function (h, x) { seen += h - Math.min(h, Math.min(x + 1 < a.length ? a[x + 1] : 0, y + 1 < H.length ? H[y + 1][x] : 0)); }); });
    var o = numOpts(r, s, t, [seen, t + 1, t - 1, t + 2], { min: 1 }); return { q: 'How many cubes are in this pile? Some may be hidden underneath or behind.', opts: o.opts, ans: o.ans, why: 'Count each stack from the ground up and add them: ' + [].concat.apply([], H).filter(Boolean).join(' + ') + ' = ' + t + '.', fig: iso(H) };
  });
  S('views', 'Cubes and 3D', [4, 5, 6], function (r, s, d) {
    var n = 3, m = s === 4 ? 2 : 3, H, tries = 0, plan = function (H) { return H.map(function (a) { return a.map(function (h) { return h ? 1 : 0; }); }); }, K = JSON.stringify;
    do { H = pile(r, n, m, s === 4 ? 2 : 3); } while (tries++ < 40 && (plan(H).join().indexOf('0') < 0 || K(plan(H)) === K([[1, 0, 0], [0, 0, 0], [0, 0, 0]].slice(0, m))));
    function dr(g) { var w = g[0].length, h = g.length, k = 24, ox = 50 - w * k / 2, oy = 50 - h * k / 2, b = ''; g.forEach(function (a, y) { a.forEach(function (v, x) { if (v) b += '<rect x="' + (ox + x * k) + '" y="' + (oy + y * k) + '" width="' + k + '" height="' + k + '" fill="#ffe2a0" stroke="' + INK + '" stroke-width="2.500"/>'; }); }); return box(b); }
    var A = plan(H), w = [A.map(function (a) { return a.slice().reverse(); }), A.slice().reverse()], i; for (i = 0; i < 10; i++) { var c = JSON.parse(K(A)), y = r.int(0, m - 1), x = r.int(0, n - 1); c[y][x] = 1 - c[y][x]; if (c.join().indexOf('1') >= 0) w.push(c); }
    /* plans are compared by what they look like, not by where they sit in the frame */
    var trim = function (g) { var cs = []; g.forEach(function (a, y) { a.forEach(function (v, x) { if (v) cs.push([x, y]); }); }); return K(norm(cs)); }, ok = {}; ok[trim(A)] = 1; w = w.filter(function (g) { var t = trim(g); if (ok[t]) return false; ok[t] = 1; return true; });
    return out('What does this pile look like from straight above? The front of the pile is at the bottom of each picture.', pics(r, nOpt(s), dr(A), w.map(dr)), 'Looking straight down, you see one square for each stack, however tall it is.', iso(H, 24, true));
  });

  /* ---- nets: folded by simulation ---- */
  var NETS = ['0100,1111,0100', '1000,1111,1000', '1000,1111,0100', '1000,1111,0010', '1000,1111,0001', '0100,1111,0010', '1100,0110,0011', '1100,0111,0100', '1100,0111,0010', '1100,0111,0001', '11100,00111'].map(cellsOf);
  var BAD = ['1100,1111', '1111,1100', '111,111', '1111,0110', '11111,00100', '1110,0111,0000', '110,110,011', '1111,1001', '11110,00011', '010,111,110'].map(cellsOf);
  function cellsOf(t) { var o = []; t.split(',').forEach(function (l, y) { l.split('').forEach(function (c, x) { if (c === '1') o.push([x, y]); }); }); return o; }
  var neg = function (v) { return v.map(function (x) { return -x || 0; }); };
  /* returns the outward normal for each cell, or null when two cells land on the same face */
  function foldNet(c) {
    var at = {}, res = []; c.forEach(function (p, i) { at[p] = i; }); var st = [[0, [0, 0, 1], [1, 0, 0], [0, -1, 0]]], used = {}; // normal, right, down (x right, y up)
    while (st.length) {
      var s = st.pop(), i = s[0], n = s[1], rt = s[2], dn = s[3]; if (res[i]) continue; if (used[n]) return null; used[n] = 1; res[i] = n; var p = c[i];
      [[[1, 0], rt, neg(n), dn], [[-1, 0], neg(rt), n, dn], [[0, 1], dn, rt, neg(n)], [[0, -1], neg(dn), rt, n]].forEach(function (m) { var j = at[[p[0] + m[0][0], p[1] + m[0][1]]]; if (j !== undefined && !res[j]) st.push([j, m[1], m[2], m[3]]); });
    }
    return res.filter(Boolean).length === 6 && c.length === 6 ? res : null;
  }
  Bank.foldNet = foldNet; Bank.nets = { good: NETS, bad: BAD };
  var SYM = { // look the same however they are turned by a quarter
    dot: '<circle r=".17" fill="#1d2b3a"/>', ring: '<circle r=".28" fill="none" stroke="#1d2b3a" stroke-width=".1"/>', sq: '<rect x="-.26" y="-.26" width=".52" height=".52" fill="#1d2b3a"/>', plus: '<path d="M-.32 0H.32M0-.32V.32" stroke="#1d2b3a" stroke-width=".13"/>', x: '<path d="M-.28-.28L.28.28M.28-.28L-.28.28" stroke="#1d2b3a" stroke-width=".12"/>', dia: '<path d="M0-.36L.36 0 0 .36-.36 0z" fill="none" stroke="#1d2b3a" stroke-width=".1"/>'
  };
  function netFig(c, syms, mini) {
    var w = Math.max.apply(0, c.map(function (p) { return p[0]; })) + 1, h = Math.max.apply(0, c.map(function (p) { return p[1]; })) + 1, k = mini ? Math.min(22, 92 / Math.max(w, h)) : 46, ox = mini ? 50 - w * k / 2 : 4, oy = mini ? 50 - h * k / 2 : 4, b = c.map(function (p, i) { return '<rect x="' + (ox + p[0] * k) + '" y="' + (oy + p[1] * k) + '" width="' + k + '" height="' + k + '" fill="#fff" stroke="' + INK + '" stroke-width="2.500"/>' + (syms ? '<g transform="translate(' + (ox + (p[0] + .5) * k) + ' ' + (oy + (p[1] + .5) * k) + ') scale(' + k + ')">' + SYM[syms[i]] + '</g>' : ''); }).join('');
    return mini ? box(b) : svg(w * k + 8, h * k + 8, b, { label: 'A net of a cube', max: 260 });
  }
  function cube(t, l, f) { // top, left and right faces
    var m = function (a, b, c, d, e, g, s, fill) { return '<g transform="matrix(' + [a, b, c, d, e, g].join(' ') + ')"><rect x="-.5" y="-.5" width="1" height="1" fill="' + fill + '" stroke="' + INK + '" stroke-width=".055"/>' + SYM[s] + '</g>'; };
    return box(m(36, 18, -36, 18, 50, 28, t, '#fff') + m(36, 18, 0, 40, 32, 57, l, '#eef2f5') + m(36, -18, 0, 40, 68, 57, f, '#dfe6ec'));
  }
  S('nets', 'Nets and cubes', [5, 6], function (r, s, d) {
    var net, i; if (s === 5 && r.chance(.6)) { var g = r.pick(NETS), spin = function (c) { return turn(c, r.int(0, 3)); }; return out('Which net can be folded to make a cube?', pics(r, 5, netFig(spin(g), 0, 1), r.shuffle(BAD.filter(foldsNot)).map(function (c) { return netFig(spin(c), 0, 1); })), 'Pick one square as the base and fold the others up in your head. In the wrong nets, two squares land on the same face.'); }
    net = r.pick(NETS); var y = r.shuffle(Object.keys(SYM)), N = foldNet(net), face = {}; N.forEach(function (n, j) { face[n] = y[j]; });
    if (s === 5) { var a = r.int(0, 5), op = face[neg(N[a])], o = pics(r, 5, sy(op), y.filter(function (z) { return z !== op && z !== y[a]; }).map(sy)); return { q: 'This net is folded into a cube. Which picture is on the face opposite this one?', opts: o.opts, ans: o.ans, pic: 1, why: 'Faces that are two squares apart in a straight line end up opposite each other. Faces that touch can never be opposite.', fig: netFig(net, y) + strip([sy(y[a])]) }; }
    /* a view shows top t, left l, right f meeting at one corner; seen from outside t x l x f must turn the right way */
    var ax = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], good = [], bad = [], cr = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].map(function (v) { return v || 0; }); };
    ax.forEach(function (t) { ax.forEach(function (l) { if (String(l) === String(t) || String(l) === String(neg(t))) return; var f = cr(t, l); good.push([face[t], face[l], face[f]]); bad.push([face[t], face[f], face[l]]); bad.push([face[t], face[l], face[neg(l)]]); }); });
    return out('Which cube can be made from this net?', pics(r, 5, cube.apply(0, r.pick(good)), r.shuffle(bad).map(function (b) { return cube.apply(0, b); })), 'First rule out cubes showing two faces that should be opposite. Then check which way round the three faces go at the corner.', netFig(net, y));
  });
  function sy(k) { return box('<g transform="translate(50 50) scale(80)"><rect x="-.5" y="-.5" width="1" height="1" fill="#fff" stroke="' + INK + '" stroke-width=".035"/>' + SYM[k] + '</g>'); }
  function foldsNot(c) { return !foldNet(c); }
})();
