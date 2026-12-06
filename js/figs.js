/* Small drawings used inside questions. */
var INK = '#1d2b3a';
function svg(w, h, body, o) {
  o = o || {};
  return '<svg class="fig' + (o.cls ? ' ' + o.cls : '') + '" viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + (o.max || w) + 'px" role="img" aria-label="' + esc(o.label || 'Picture for the question') + '">' + body + '</svg>';
}
function T(x, y, s, o) {
  o = o || {};
  return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.s || 16) + '" font-weight="' + (o.w || 600) + '" fill="' + (o.c || INK) + '"' + (o.mid === false ? '' : ' dominant-baseline="central"') + '>' + esc(s) + '</text>';
}

/* 40 x 40 things to count */
var SPRITES = {
  apple: ['apple', 'apples', '<path d="M20 12c-9-6-16 1-15 10 1 8 7 14 11 13 2-.6 6-.6 8 0 4 1 10-5 11-13 1-9-6-16-15-10z" fill="#e23b3b"/><path d="M11 17c-2 2-3 5-2 8" stroke="#ff9c8f" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M20 12c0-4 1-6 3-8" stroke="#6b4226" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M22 8c3-4 7-4 9-3-1 4-5 5-9 3z" fill="#4c9a3c"/>'],
  fish: ['fish', 'fish', '<path d="M28 20l9-8v16z" fill="#e8821e"/><ellipse cx="18" cy="20" rx="14" ry="10" fill="#ff9f2e"/><path d="M18 10c4 5 4 15 0 20" stroke="#fff" stroke-width="3" fill="none"/><circle cx="10" cy="18" r="2" fill="#1d2b3a"/>'],
  ladybird: ['ladybird', 'ladybirds', '<circle cx="20" cy="10" r="6" fill="#1d2b3a"/><ellipse cx="20" cy="22" rx="14" ry="13" fill="#e23b3b"/><path d="M20 9v26" stroke="#1d2b3a" stroke-width="2"/><g fill="#1d2b3a"><circle cx="13" cy="18" r="2.6"/><circle cx="27" cy="18" r="2.6"/><circle cx="14" cy="27" r="2.6"/><circle cx="26" cy="27" r="2.6"/></g>'],
  acorn: ['acorn', 'acorns', '<path d="M9 18h22c0 10-6 17-11 19-5-2-11-9-11-19z" fill="#c98a3c"/><path d="M7 18c0-7 6-10 13-10s13 3 13 10z" fill="#7a4e24"/><path d="M20 8V3" stroke="#7a4e24" stroke-width="3" stroke-linecap="round"/><path d="M14 22c0 4 1 7 3 9" stroke="#e9b871" stroke-width="2.5" fill="none" stroke-linecap="round"/>'],
  mushroom: ['mushroom', 'mushrooms', '<path d="M15 20h10l2 14c-4 2-10 2-14 0z" fill="#f4e6cf"/><path d="M4 22C4 11 12 5 20 5s16 6 16 17c-9 3-23 3-32 0z" fill="#d93f3f"/><g fill="#fff"><circle cx="13" cy="14" r="3"/><circle cx="24" cy="11" r="2.6"/><circle cx="28" cy="18" r="2.4"/><circle cx="18" cy="19" r="2"/></g>'],
  star: ['star', 'stars', '<path d="M20 3l5 11 12 1.500-9 8 2.500 12L20 29.500 9.500 35.500 12 23.500l-9-8L15 14z" fill="#ffc52e" stroke="#e09b00" stroke-width="1.500" stroke-linejoin="round"/>'],
  sock: ['smelly sock', 'smelly socks', '<path d="M13 4h13v16l8 8c4 5-2 10-8 7L14 26c-1-1-1-2-1-4z" fill="#4d8fd6"/><path d="M13 4h13v5H13z" fill="#fff"/><path d="M26 15l-13 0M26 20H13" stroke="#fff" stroke-width="2"/><path d="M4 8c3 2-2 4 1 7M7 20c3 2-2 4 1 7" stroke="#8bbf4a" stroke-width="2" fill="none" stroke-linecap="round"/>']
};
function sprite(name, x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + SPRITES[name][2] + '</g>'; }
function spriteRow(name, n, per, o) {
  o = o || {}; per = per || 5; var rows = Math.ceil(n / per), b = '';
  for (var i = 0; i < n; i++) b += sprite(name, (i % per) * 46 + 3, Math.floor(i / per) * 46 + 3, 1) + (o.crossed && i >= n - o.crossed ? '<path d="M' + ((i % per) * 46 + 5) + ' ' + (Math.floor(i / per) * 46 + 5) + 'l36 36" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' : '');
  return svg(Math.min(per, n) * 46, rows * 46, b, { label: o.label || 'A group of ' + SPRITES[name][1] + ' to count', max: Math.min(per, n) * 62 });
}
function clockFig(h, m) {
  var b = '<circle cx="90" cy="90" r="84" fill="#fff" stroke="' + INK + '" stroke-width="5"/>', i, a;
  for (i = 0; i < 60; i++) { a = i * Math.PI / 30; var L = i % 5 ? 4 : 9; b += '<path d="M' + (90 + 79 * Math.sin(a)) + ' ' + (90 - 79 * Math.cos(a)) + 'L' + (90 + (79 - L) * Math.sin(a)) + ' ' + (90 - (79 - L) * Math.cos(a)) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1.2 : 2.5) + '"/>'; }
  for (i = 1; i <= 12; i++) { a = i * Math.PI / 6; b += T(90 + 58 * Math.sin(a), 90 - 58 * Math.cos(a), i, { s: 17 }); }
  var ha = (h % 12 + m / 60) * 30, ma = m * 6;
  b += '<path d="M90 90V50" stroke="#d93f3f" stroke-width="7" stroke-linecap="round" transform="rotate(' + ha + ' 90 90)"/><path d="M90 90V20" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" transform="rotate(' + ma + ' 90 90)"/><circle cx="90" cy="90" r="5" fill="' + INK + '"/>';
  return svg(180, 180, b, { label: 'A clock face' });
}
function rectFig(w, h, u, o) {
  o = o || {}; var k = 190 / Math.max(w, h * 1.4), W = Math.max(w * k, 46), H = Math.max(h * k, 34);
  return svg(W + 80, H + 50, '<rect x="60" y="10" width="' + W + '" height="' + H + '" fill="#ffe2a8" stroke="' + INK + '" stroke-width="2.500"/>' + T(60 + W / 2, H + 30, o.wl || w + ' ' + u) + T(52, 10 + H / 2, o.hl || h + ' ' + u, { a: 'end' }), { label: 'A rectangle with its sides labelled' });
}
/* L shape: full width W, full height H, a w x h corner cut from the top right */
function lFig(W, H, w, h, u) {
  var k = 180 / Math.max(W, H), X = 56, Y = 24, x = function (v) { return X + v * k; }, y = function (v) { return Y + v * k; };
  return svg(x(W) + 60, y(H) + 34, '<path d="M' + x(0) + ' ' + y(0) + 'H' + x(W - w) + 'V' + y(h) + 'H' + x(W) + 'V' + y(H) + 'H' + x(0) + 'Z" fill="#cfe5f7" stroke="' + INK + '" stroke-width="2.500"/>' +
    T(x(W / 2), y(H) + 18, W + ' ' + u) + T(x(0) - 8, y(H / 2), H + ' ' + u, { a: 'end' }) + T(x((W - w) / 2), y(0) - 12, (W - w) + ' ' + u) + T(x(W) + 8, y((h + H) / 2), (H - h) + ' ' + u, { a: 'start' }), { label: 'An L shape made from two rectangles' });
}
function polyPts(n, cx, cy, R, rot) { var p = []; for (var i = 0; i < n; i++) { var a = (rot || 0) * Math.PI / 180 + i * 2 * Math.PI / n - Math.PI / 2; p.push((cx + R * Math.cos(a)).toFixed(1) + ',' + (cy + R * Math.sin(a)).toFixed(1)); } return p.join(' '); }
function barFig(labels, vals, step, title) {
  var max = Math.ceil(Math.max.apply(0, vals) / step) * step, H = 170, n = labels.length, bw = 48, gap = 22, W = 50 + n * (bw + gap) + 6, b = '';
  for (var v = 0; v <= max; v += step) { var y = 20 + H - v / max * H; b += '<path d="M44 ' + y + 'H' + W + '" stroke="#c8d0d8"/>' + T(36, y, v, { a: 'end', s: 14 }); }
  labels.forEach(function (l, i) { var h = vals[i] / max * H, x = 56 + i * (bw + gap); b += '<rect x="' + x + '" y="' + (20 + H - h) + '" width="' + bw + '" height="' + h + '" fill="#3d7fc4"/>' + T(x + bw / 2, H + 36, l, { s: 14 }); });
  return svg(W, H + 52, b, { label: title || 'Bar chart', max: 380 });
}
function gridFig(n, marks) {
  var c = 26, o = 30, b = '', i;
  for (i = 0; i <= n; i++) b += '<path d="M' + (o + i * c) + ' 10V' + (10 + n * c) + 'M' + o + ' ' + (10 + i * c) + 'H' + (o + n * c) + '" stroke="' + '#b9c4ce' + '"/>' + T(o + i * c, 24 + n * c, i, { s: 13 }) + T(o - 12, 10 + (n - i) * c, i, { s: 13 });
  b += '<path d="M' + o + ' 10V' + (10 + n * c) + 'H' + (o + n * c) + '" stroke="' + INK + '" stroke-width="2.500" fill="none"/>';
  marks.forEach(function (m) { var x = o + m.x * c, y = 10 + (n - m.y) * c; b += '<circle cx="' + x + '" cy="' + y + '" r="5.500" fill="#d93f3f"/>' + T(x + 13, y - 10, m.l, { s: 15, w: 700 }); });
  return svg(o + n * c + 18, n * c + 36, b, { label: 'A coordinate grid', max: 340 });
}
function tableFig(head, rows) {
  return '<div class="scroll"><table class="qtable"><thead><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i ? '<td>' : '<th scope="row">') + esc(c) + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
}
function fracFig(n, d) {
  var b = '', w = Math.max(26, 240 / d);
  for (var i = 0; i < d; i++) b += '<rect x="' + (3 + i * w) + '" y="3" width="' + w + '" height="56" fill="' + (i < n ? '#f29a2e' : '#fff') + '" stroke="' + INK + '" stroke-width="2.500"/>';
  return svg(d * w + 6, 62, b, { label: 'A bar cut into equal parts, some shaded', max: 340 });
}
function angleFig(kind, v) {
  var b = '', rad = function (a) { return a * Math.PI / 180; };
  if (kind === 'line') { // v[0] known on the right, v[1] unknown
    var x = 150 + 105 * Math.cos(rad(v[0])), y = 130 - 105 * Math.sin(rad(v[0]));
    b = '<path d="M20 130H280M150 130L' + x + ' ' + y + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" fill="none"/>' + T(150 + 50 * Math.cos(rad(v[0] / 2)), 130 - 34 * Math.sin(rad(v[0] / 2)) - 4, v[0] + '°') + T(150 + 50 * Math.cos(rad(90 + v[0] / 2)), 130 - 34 * Math.sin(rad(90 + v[0] / 2)) - 4, '?', { s: 22, c: '#c22f2f' });
    return svg(300, 145, b, { label: 'Two angles on a straight line' });
  }
  var A = v[0], B = v[1], base = 220, C = 180 - A - B, side = base * Math.sin(rad(B)) / Math.sin(rad(C)), px = 30 + side * Math.cos(rad(A)), ph = side * Math.sin(rad(A)), top = 16;
  b = '<path d="M30 ' + (top + ph) + 'H250L' + px + ' ' + top + 'Z" fill="#e4f0dc" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  // labels sit outside the corners so they never touch an edge
  b += T(26, top + ph + 18, A + '°') + T(254, top + ph + 18, B + '°') + T(px, top - 14 + 0, '?', { s: 22, c: '#c22f2f' });
  var l = Math.min(0, px - 20), w = Math.max(285, px + 20) - l;
  return '<svg class="fig" viewBox="' + l + ' -16 ' + w + ' ' + (ph + 66) + '" style="max-width:300px" role="img" aria-label="A triangle with two angles marked">' + b + '</svg>';
}
