/* The mountain, the goats and the things you find on the way up. */
var STAGES = [null,
  { at: 'in', name: 'the Meadow', year: 'Year 1' }, { at: 'in', name: 'the Woods', year: 'Year 2' }, { at: 'at', name: 'the Lake', year: 'Year 3' },
  { at: 'on', name: 'the Crags', year: 'Year 4' }, { at: 'on', name: 'the Snowfield', year: 'Year 5' }, { at: 'on', name: 'the Summit Ridge', year: '11+' }];
var TRAIL = [[505, 728], [712, 640], [500, 545], [692, 440], [548, 330], [655, 228], [604, 128]];
function trailPath() {
  var d = 'M' + TRAIL[0];
  for (var i = 1; i < TRAIL.length; i++) { var a = TRAIL[i - 1], b = TRAIL[i], m = (a[1] + b[1]) / 2; d += 'C' + a[0] + ' ' + m + ' ' + b[0] + ' ' + m + ' ' + b[0] + ' ' + b[1]; }
  return d;
}
function trailAt(L) { // level 1..7 to a point on the trail
  var t = clamp(L - 1, 0, 5.999), i = Math.floor(t), u = t - i, a = TRAIL[i], b = TRAIL[i + 1], m = (a[1] + b[1]) / 2, v = 1 - u;
  var c = function (p, q, r, s) { return v * v * v * p + 3 * v * v * u * q + 3 * v * u * u * r + u * u * u * s; };
  return [c(a[0], a[0], b[0], b[0]), c(a[1], m, m, b[1])];
}
function goat(o) {
  o = o || {}; var c = esc(o.c || '#2f6fc0'), st = o.stage || 1;
  return '<g class="goat"><g stroke="#54463a" stroke-width="5.5" stroke-linecap="round"><path d="M27 64v22M37 66v20M64 66v20M74 63v23"/></g>' +
    '<path d="M16 46c0-13 12-17 27-16 14 1 25-2 34 3 7 4 6 22-1 30-8 8-44 8-53 1-5-4-7-10-7-18z" fill="#fffdf6"/><path d="M19 58c9 8 47 10 58 2-7 12-47 12-55 4z" fill="#dcd3c2"/><path d="M17 44c-7-2-9-8-7-13 4 1 8 4 10 9z" fill="#fffdf6"/>' +
    '<path d="M66 40c2-10 5-20 12-25 8-4 17 0 22 8 3 5 5 8 3 11-3 4-10 3-15 3-4 6-7 12-11 15z" fill="#fffdf6"/><path d="M80 15c-2-8-8-12-14-12 2 5 4 10 8 14zM88 14c1-8-2-13-7-14-1 5 0 10 2 14z" fill="#8a7460"/><path d="M76 21c-7-2-12 0-14 4 5 3 10 3 14 1z" fill="#e9dccb"/>' +
    '<circle cx="88" cy="22" r="2.6" fill="#1d2b3a"/><path d="M95 31c2 1 4 1 6 0" stroke="#54463a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M92 37c0 5-1 8-4 11-2-3-3-7-2-11z" fill="#e9dccb"/>' +
    '<path d="M68 33c5 5 12 8 19 8l-2 7c-8 0-16-3-21-8z" fill="' + c + '"/><path d="M68 40l-9 17 8 2 7-15z" fill="' + c + '"/>' +
    (st >= 4 ? '<path d="M28 30c-1-9 3-13 13-13s13 4 12 13l-1 12H29z" fill="#c9572c"/><path d="M32 27h17" stroke="#fff" stroke-width="2.5"/>' : '') +
    (st >= 5 ? '<path d="M71 17c2-9 22-9 25 1z" fill="#f2b02e"/>' : '') + '</g>';
}
function goatSvg(o) { return '<svg class="goatsvg" viewBox="0 -4 112 94" aria-hidden="true">' + goat(o) + '</svg>'; }

function tree(x, y, s, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s.toFixed(2) + ')"><path d="M-3 0h6v14h-6z" fill="#5f4430"/><path d="M0-58L20-22H11L25 2H-25L-11-22h-9z" fill="' + c + '"/><path d="M0-58L20-22H11L25 2H0z" fill="#0b3a2a" opacity=".22"/></g>'; }
function mountain(marks, o) {
  o = o || {}; var r = Rng(11), b = '', i, x, y;
  b += '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb0e6"/><stop offset=".75" stop-color="#d5f0f6"/></linearGradient><linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd0e8"/><stop offset="1" stop-color="#2b90bb"/></linearGradient></defs><rect x="-600" width="2400" height="800" fill="url(#sky)"/>';
  b += '<circle cx="980" cy="130" r="52" fill="#fff0b3"/>';
  [[200, 130, 1], [330, 215, .6], [880, 260, .8], [1350, 120, 1.2], [-250, 180, 1.2], [1600, 250, .8], [-480, 90, .7]].forEach(function (c) { b += '<g transform="translate(' + c[0] + ' ' + c[1] + ') scale(' + c[2] + ')" fill="#fff"><ellipse rx="70" ry="20"/><circle cx="-22" cy="-14" r="24"/><circle cx="18" cy="-20" r="30"/></g>'; });
  b += '<path d="M-600 560L-420 380-300 470-120 300 40 460 160 380 330 560zM860 560L1010 370l110 100 170-180 150 160 130-90 230 220z" fill="#a9c9dd"/><path d="M-120 300l52 52-30-6-22 26-20-30-32 10zM1290 290l48 52-34-8-18 26-18-30-30 12z" fill="#eef7fb"/>';
  b += '<path d="M604 104C640 150 668 168 700 222c30 48 78 80 108 150 34 78 96 120 170 250l120 190H60l130-180c70-90 130-150 176-250 34-72 92-110 128-180 30-56 70-72 110-128z" fill="#8b8fa8"/>';
  b += '<path d="M604 104C640 150 668 168 700 222c30 48 78 80 108 150 34 78 96 120 170 250l120 190H690c40-130-60-200-20-310 34-96-50-160-30-250 8-60-30-90-36-148z" fill="#6f7390"/>';
  b += '<path d="M604 104C640 150 668 168 700 222c24 38 58 66 84 110-26 10-36-14-60-16-20 20-18 48-40 60-24-12-30-40-52-50-26 14-30 46-60 50-18-14-18-36-34-50-24 4-40 30-76 34 30-38 62-70 84-112 30-56 18-88 54-144z" fill="#fbfdff"/><path d="M604 104C640 150 668 168 700 222c24 38 58 66 84 110-26 10-36-14-60-16-20 20-18 48-40 60-16-60-70-120-44-170 8-40-30-60-36-102z" fill="#d3deee"/>';
  b += '<g fill="#5d607c" opacity=".7"><path d="M770 470l34-30 30 44-20 26zM420 440l30-22 22 34-28 14zM770 400l18-12 14 24zM460 400l14-18 18 20z"/></g>';
  b += '<path d="M-600 660C-300 560 40 640 240 560c140-50 240 20 360 0 160-26 260 10 400 20 260 20 500-40 800 30v200H-600z" fill="#3f9a5c"/>';
  b += '<ellipse cx="398" cy="566" rx="118" ry="24" fill="#2d7d49"/><ellipse cx="398" cy="562" rx="112" ry="21" fill="url(#lk)"/><path d="M340 558h50M400 568h44" stroke="#d9f4fa" stroke-width="3" stroke-linecap="round"/>';
  for (i = 0; i < 80; i++) {
    x = r.int(-590, 1790); y = 600 + r.int(0, 60);
    if (x > 290 && x < 610 && y < 625 || x > 640 && x < 780) continue;
    b += tree(x, y, .7 + r.f() * .5 + (y - 600) / 160, r.pick(['#1f7048', '#2b8253', '#176040']));
  }
  b += '<path d="M-600 730C-260 660 60 730 330 692c180-26 360-10 560 8 300 26 620-30 910 10v100H-600z" fill="#7ac74f"/>';
  b += '<path d="' + trailPath() + '" fill="none" stroke="#5b4a3a" stroke-opacity=".3" stroke-width="15" stroke-linecap="round" transform="translate(0 4)"/><path d="' + trailPath() + '" fill="none" stroke="#fff3d2" stroke-width="11" stroke-linecap="round" stroke-dasharray="1 19"/>';
  for (i = 0; i < 70; i++) { x = r.int(-590, 1790); y = r.int(738, 792); b += '<circle cx="' + x + '" cy="' + y + '" r="' + r.int(3, 5) + '" fill="' + r.pick(['#fff', '#ffd84a', '#ff8fa8']) + '"/>'; }
  b += '<path d="M604 108V58" stroke="#4a3b2e" stroke-width="5" stroke-linecap="round"/><path d="M606 60l44 13-44 14z" fill="#e2502e"/>';
  (marks || []).forEach(function (m, k) {
    var p = trailAt(m.L), s = o.s || .95, near = marks.slice(0, k).filter(function (x) { return Math.abs(trailAt(x.L)[1] - p[1]) < 40; }).length, side = Math.ceil(near / 2) * (near % 2 ? 100 : -100); // side by side: right, left, further right
    b += '<g transform="translate(' + (p[0] - 50 * s + side) + ' ' + (p[1] - 84 * s) + ') scale(' + s + ')"><ellipse cx="50" cy="87" rx="38" ry="6" fill="#1d2b3a" opacity=".25"/>' + goat(m) + '</g>';
  });
  return '<svg class="mountain" viewBox="-600 0 2400 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(o.label || 'A mountain with a trail from the meadow to the summit') + '">' + b + '</svg>';
}
/* a strip of ground for the top of a practice session */
function band(st) {
  var r = Rng(st * 5), b = '', i, x, y, h;
  var C = [0, ['#8ad4f5', '#a7e07c', '#74c34b'], ['#bfe6cf', '#5aa56c', '#2f7d4f'], ['#b7e6f2', '#5fb6d2', '#7fb36a'], ['#f8d7b0', '#c48a68', '#94604a'], ['#b9cfe8', '#dbe7f3', '#fff'], ['#dfe5ec', '#bcc6d2', '#8793a3']][st];
  b += '<rect width="1600" height="150" fill="' + C[0] + '"/><path d="M0 96C200 40 360 100 560 70s340-20 520 12 340-40 520-8v90H0z" fill="' + C[1] + '"/>';
  if (st === 1) for (i = 0; i < 30; i++) b += '<circle cx="' + r.int(0, 1600) + '" cy="' + r.int(96, 116) + '" r="4" fill="' + r.pick(['#fff', '#ffd84a', '#ff8fa8']) + '"/>';
  if (st === 2) for (i = 0; i < 46; i++) b += tree(i * 36 + r.int(-8, 8), 104 + r.int(-8, 6), .9 + r.f() * .6, r.pick(['#1f7048', '#2b8253', '#176040']));
  if (st === 3) for (i = 0; i < 26; i++) { x = r.int(0, 1580); y = r.int(90, 114); b += '<path d="M' + x + ' ' + y + 'h' + r.int(24, 60) + '" stroke="#dff5fa" stroke-width="3" stroke-linecap="round"/>'; }
  if (st === 4) for (i = 0; i < 16; i++) { x = i * 104 + r.int(-20, 20); h = r.int(34, 74); b += '<path d="M' + x + ' 124l20 ' + -h + ' 26 -6 34 ' + (h + 6) + 'z" fill="#a8735a"/><path d="M' + (x + 46) + ' ' + (118 - h) + 'l34 ' + (h + 6) + 'h-30z" fill="#85543f"/>'; }
  if (st >= 5) b += '<path d="M120 124l120-96 70 60 60-30 110 66zM800 124l150-110 90 70 60-34 130 74z" fill="' + (st === 5 ? '#8fa6c6' : '#76849a') + '"/><path d="M240 28l34 29-22-2-12 16-14-18-22 4zM950 14l40 31-26-3-14 18-16-20-24 5z" fill="#fff"/>';
  b += '<path d="M0 118c300-14 520 10 800 0s520-8 800 4v34H0z" fill="' + C[2] + '"/>';
  return '<svg class="bandsvg" viewBox="0 0 1600 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + b + '</svg>';
}

/* things to collect, one for each finished climb: id, stage, name, 40 x 40 drawing */
function spin(n, f) { var b = ''; for (var i = 0; i < n; i++) b += f(i * 360 / n); return b; }
var FINDS = [
  ['daisy', 1, 'Daisy', '<g fill="#fff" stroke="#c9d2d9">' + spin(8, function (a) { return '<ellipse cx="20" cy="9" rx="4.5" ry="8" transform="rotate(' + a + ' 20 20)"/>'; }) + '</g><circle cx="20" cy="20" r="6" fill="#ffc52e"/>'],
  ['ladybird', 1, 'Ladybird', SPRITES.ladybird[2]],
  ['poo', 1, 'Genuine goat poo', '<g fill="#6b4a2f"><ellipse cx="12" cy="30" rx="7" ry="5.5"/><ellipse cx="27" cy="31" rx="7" ry="5.5"/><ellipse cx="20" cy="22" rx="7" ry="5.5"/></g><g fill="#9b744f"><circle cx="10" cy="28" r="1.8"/><circle cx="25" cy="29" r="1.8"/><circle cx="18" cy="20" r="1.8"/></g><path d="M13 14c3-2-2-4 1-7M26 13c3-2-2-4 1-7" stroke="#8bbf4a" stroke-width="2" fill="none" stroke-linecap="round"/>'],
  ['sock', 1, 'Lost smelly sock', SPRITES.sock[2]],
  ['acorn', 2, 'Acorn', SPRITES.acorn[2]], ['mushroom', 2, 'Toadstool', SPRITES.mushroom[2]],
  ['feather', 2, 'Owl feather', '<path d="M8 35C6 20 16 6 33 4c2 16-8 28-22 29z" fill="#b98a5a"/><path d="M6 37C14 24 22 14 31 7M15 26l-6-5M21 19l-5-6M18 23h8M23 17l7-1" stroke="#6b4a2f" stroke-width="1.8" fill="none" stroke-linecap="round"/>'],
  ['leaf', 2, 'Golden leaf', '<path d="M20 3c12 8 14 20 1 31C6 25 7 11 20 3z" fill="#e8951e"/><path d="M20 8v30M20 18l7-5M20 25l-8-6M20 28l7-5" stroke="#a35f0b" stroke-width="1.8" fill="none" stroke-linecap="round"/>'],
  ['fish', 3, 'Lake fish', SPRITES.fish[2]],
  ['shell', 3, 'Swirly shell', '<path d="M20 5c12 0 17 12 14 22-1 4-5 8-8 8H13c-3 0-7-4-8-8C3 17 8 5 20 5z" fill="#f4b8a5"/><path d="M20 6v28M13 8l3 26M27 8l-3 26M7 16l7 18M33 16l-7 18" stroke="#cf7c66" stroke-width="1.8" fill="none"/>'],
  ['frog', 3, 'Very loud frog', '<circle cx="12" cy="11" r="6" fill="#5aa84f"/><circle cx="28" cy="11" r="6" fill="#5aa84f"/><ellipse cx="20" cy="23" rx="16" ry="12" fill="#6cc05e"/><circle cx="12" cy="10" r="2.5" fill="#1d2b3a"/><circle cx="28" cy="10" r="2.5" fill="#1d2b3a"/><path d="M10 24c6 5 14 5 20 0" stroke="#2c6a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>'],
  ['ammonite', 4, 'Ammonite fossil', '<circle cx="20" cy="20" r="16" fill="#c9a67c"/><path d="M20 20c0-3 5-3 5 1 0 6-10 6-10-1 0-9 15-9 15 1 0 12-20 12-20-1 0-8 6-13 12-13" fill="none" stroke="#7a5733" stroke-width="2.5" stroke-linecap="round"/>'],
  ['crystal', 4, 'Purple crystal', '<path d="M20 3l9 10-4 23H15L11 13z" fill="#a873d6"/><path d="M20 3l9 10-9 4zM20 17l5 19h-5z" fill="#7e4bb0"/><path d="M11 13l9 4-5 19z" fill="#c9a0ea"/>'],
  ['compass', 4, 'Brass compass', '<circle cx="20" cy="21" r="16" fill="#d9a83a"/><circle cx="20" cy="21" r="12.5" fill="#fff"/><path d="M20 11l4 10h-8z" fill="#d93f3f"/><path d="M20 31l4-10h-8z" fill="#33475b"/><path d="M17 2h6v4h-6z" fill="#a67a1c"/>'],
  ['flake', 5, 'Snow crystal', '<g stroke="#4f8fc4" stroke-width="2.5" stroke-linecap="round" fill="none">' + spin(6, function (a) { return '<path d="M20 20V4M20 10l-4-4M20 10l4-4" transform="rotate(' + a + ' 20 20)"/>'; }) + '</g>'],
  ['axe', 5, 'Ice axe', '<path d="M18 9l4 28" stroke="#b9712f" stroke-width="4" stroke-linecap="round"/><path d="M4 14C10 6 22 4 35 7l-1 5c-8-1-16-1-30 2z" fill="#8795a3"/>'],
  ['eagle', 6, 'Eagle feather', '<path d="M9 36C5 20 14 6 32 3c4 16-6 30-20 31z" fill="#3b4654"/><path d="M32 3c1 6 0 12-3 17L18 11c4-4 9-7 14-8z" fill="#f4f6f8"/><path d="M7 38C14 25 22 14 30 7" stroke="#98a5b3" stroke-width="1.8" fill="none" stroke-linecap="round"/>'],
  ['medal', 6, 'Summit medal', '<path d="M12 3h6l3 12h-5zM28 3h-6l-3 12h5z" fill="#2f6fc0"/><circle cx="20" cy="25" r="12" fill="#f2b02e"/><path d="M12 30l6-10 3 5 2-3 5 8z" fill="#fff"/>']
];
function findSvg(id, off) { var f = FINDS.filter(function (x) { return x[0] === id; })[0]; return '<svg viewBox="0 0 40 40" class="find' + (off ? ' off' : '') + '" aria-hidden="true">' + f[3] + '</svg>'; }
