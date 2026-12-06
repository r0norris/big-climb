/* Saving to a family's own Google Sheet, for when the app is an ordinary website.
   The sheet runs the small script below. The address and passcode are typed in on each device and are never part of the site. */
var Sheet = {};

/* ---------- what the parent pastes into Google ---------- */
Sheet.script = function (code) {
  return String.raw`/**
 * The Big Climb: keeps practice progress in this Google Sheet.
 * The next line limits the script to this one sheet.
 * @OnlyCurrentDoc
 */
var PASSCODE = '` + code + String.raw`';
var SIZE = 45000, PARTS = 8; // a cell holds 50,000 characters, so long records are split

function doGet() {
  return ContentService.createTextOutput('The Big Climb script is running.');
}

function doPost(e) {
  var out, lock = LockService.getScriptLock();
  try {
    var r = JSON.parse(e.postData.contents);
    if (r.code !== PASSCODE) out = { error: 'passcode' };
    else { lock.waitLock(15000); out = run(r); SpreadsheetApp.flush(); }
  } catch (x) {
    out = { error: String(x) };
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function run(r) {
  if (r.op === 'ping') { climbs(); store(); return { app: 'big-climb', link: SpreadsheetApp.getActive().getUrl() }; }
  if (r.op === 'get') return { data: read(r.path) };
  if (r.op === 'set') return write(r.path, r.data);
  if (r.op === 'climb') return addClimb(r);
  if (r.op === 'climbs') return { list: listClimbs(r.kid, r.limit) };
  return { error: 'unknown request' };
}

function tab(name, heads, hideFrom) {
  var book = SpreadsheetApp.getActive(), s = book.getSheetByName(name);
  if (!s) {
    s = book.insertSheet(name);
    s.getRange(1, 1, 1, heads.length).setValues([heads]).setFontWeight('bold');
    s.setFrozenRows(1);
    if (hideFrom) s.hideColumns(hideFrom, heads.length - hideFrom + 1);
  }
  return s;
}
function climbs() { return tab('Climbs', ['Date', 'Climber', 'Practice', 'Subject', 'Right first time', 'Questions', 'Per cent', 'Minutes', 'Topics missed', 'Id', 'Data'], 10); }
function store() { return tab('App data (do not edit)', ['Key', 'Saved', 'Revision', 'Data']); }

function rowOf(s, col, key) {
  var n = s.getLastRow() - 1; if (n < 1) return 0;
  var v = s.getRange(2, col, n, 1).getValues();
  for (var i = 0; i < n; i++) if (v[i][0] === key) return i + 2;
  return 0;
}
function read(path) {
  var s = store(), row = rowOf(s, 1, path); if (!row) return null;
  return JSON.parse(s.getRange(row, 4, 1, PARTS).getValues()[0].map(function (c) { return String(c).slice(1); }).join(''));
}
function write(path, data) {
  var s = store(), row = rowOf(s, 1, path), text = JSON.stringify(data), cells = [path, new Date(), data.rev || 0];
  if (text.length > SIZE * PARTS) return { error: 'too much data' };
  if (row && s.getRange(row, 3).getValue() > (data.rev || 0)) return { ok: true, older: true }; // never replace newer progress
  for (var i = 0; i < PARTS; i++) { var t = text.substr(i * SIZE, SIZE); cells.push(t ? '~' + t : ''); }
  s.getRange(row || s.getLastRow() + 1, 1, 1, cells.length).setValues([cells]);
  return { ok: true };
}
function plain(v) { return typeof v === 'string' && /^[=+\-@']/.test(v) ? "'" + v : v; } // text, never a formula
function addClimb(r) {
  var s = climbs(), id = r.kid + '/' + r.key; if (rowOf(s, 10, id)) return { ok: true };
  var row = [new Date(r.data.t)].concat(r.row.map(plain), [id, JSON.stringify(r.data)]);
  s.getRange(s.getLastRow() + 1, 1, 1, row.length).setValues([row]);
  return { ok: true };
}
function listClimbs(kid, limit) {
  var s = climbs(), n = s.getLastRow() - 1, out = []; if (n < 1) return out;
  var v = s.getRange(2, 10, n, 2).getValues();
  for (var i = n - 1; i >= 0; i--) if (String(v[i][0]).indexOf(kid + '/') === 0) out.push(JSON.parse(v[i][1]));
  return out.sort(function (a, b) { return b.t - a.t; }).slice(0, limit || 40);
}
`;
};

/* ---------- talking to it ---------- */
Sheet.call = async function (c, body) {
  var r, text;
  try { // plain text and no cookies: the kind of request Google's scripts accept from another site
    r = await wait(fetch(c.url, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ code: c.code }, body)) }), 25000); text = await r.text();
  } catch (e) { throw new Error('reach'); }
  var out; try { out = JSON.parse(text); } catch (e) { throw new Error('answer'); }
  if (!out || out.error) throw new Error(out && out.error || 'answer'); return out;
};
/* the same few calls the app already makes to its other database */
Sheet.db = function (c) {
  return {
    doc: function (path) {
      var p = path.split('/');
      return {
        get: async function () { var d = (await Sheet.call(c, { op: 'get', path: path })).data; return { exists: !!d, data: function () { return d; } }; },
        set: function (data) { return Sheet.call(c, p[2] === 'sessions' ? { op: 'climb', kid: p[1], key: p[3], data: data, row: Sheet.row(p[1], data) } : { op: 'set', path: path, data: data }); }
      };
    },
    collection: function (path) {
      var n = 40, q = { orderBy: function () { return q; }, limit: function (x) { n = x; return q; }, get: async function () { return { docs: (await Sheet.call(c, { op: 'climbs', kid: path.split('/')[1], limit: n })).list.map(function (s) { return { data: function () { return s; } }; }) }; } }; return q;
    }
  };
};
var KINDS = { daily: 'Daily climb', subject: 'One subject', review: 'Tricky ones', mini: '10-minute test', paper1: 'Mock paper 1', paper2: 'Mock paper 2' };
Sheet.row = function (id, s) {
  var miss = {}; s.items.forEach(function (i) { if (!i.ok) { var q = Bank.make(i.q); if (q) miss[q.skill] = 1; } });
  return [Store.kids[id].name, KINDS[s.kind] || 'Practice', SUBJECTS[s.subject] ? SUBJECTS[s.subject].name : 'Mixed', s.right, s.n, Math.round(s.right / s.n * 100), Math.max(1, Math.round((s.end - s.t) / 6e4)), Object.keys(miss).join(', ')];
};

/* ---------- the parent portal section ---------- */
Sheet.offered = function () { return !window.claude; }; // inside Claude, progress is already kept in the account
Sheet.draft = function () { // kept, so leaving the page halfway does not change the passcode already pasted into Google
  var c = lsGet('sheet-code'); if (c) return c;
  c = Array.from(crypto.getRandomValues(new Uint8Array(20)), function (n) { return 'abcdefghjkmnpqrstuvwxyz23456789'[n % 31]; }).join(''); lsSet('sheet-code', c); return c;
};
Sheet.html = function () {
  if (!Sheet.offered()) return ''; var c = lsGet('sheet');
  if (c) return '<section id="sheet"><h2>Saving to your Google Sheet</h2><p>Every finished climb adds a row to the sheet. Anything done offline is kept here and sent later.</p><p class="row">' + (/^https:\/\/docs\.google\.com\//.test(c.link || '') ? '<a class="plain" href="' + esc(c.link) + '" target="_blank" rel="noopener">Open the sheet</a>' : '') + '<button class="plain" id="sh-share">Copy connection code</button><button class="plain" id="sh-off">Disconnect this device</button><span id="sh-msg" role="status"></span></p>' +
    '<p class="note"><b>To use another phone, tablet or computer:</b> copy the connection code and send it to yourself. On the other device, open this app, go to the parent portal and paste the code under “Already set up on another device?”. Keep the code private: it can read and change your progress.</p></section>';
  return '<section id="sheet"><h2>Save progress to a Google Sheet</h2><p>At the moment progress is kept only in this browser, and clearing its website data would lose it. Connect a Google Sheet and every climb is saved there too, so progress follows you to other devices. You can open the sheet online or download it for Excel.</p>' +
    '<p class="note">It is free and takes about 10 minutes, once. Use a computer and a grown-up’s Google account. The sheet belongs to you, and this website keeps no copy.</p><ol class="steps">' +
    '<li><b>Make a sheet.</b> Open <a href="https://sheets.new" target="_blank" rel="noopener">sheets.new</a> and give it a name, such as “Big Climber”.</li>' +
    '<li><b>Open the script page.</b> In the sheet’s menu choose <b>Extensions</b>, then <b>Apps Script</b>.</li>' +
    '<li><b>Paste in the script.</b> Delete everything in the box there, then paste this and click the save icon. Your own passcode is already in it.<p class="row"><button class="big" id="sh-copy">Copy the script</button><span id="sh-copied" role="status"></span></p><details id="sh-see"><summary>See the script</summary><textarea id="sh-code" readonly rows="12" spellcheck="false" aria-label="Script to paste into Google">' + esc(Sheet.script(Sheet.draft())) + '</textarea></details></li>' +
    '<li><b>Switch it on.</b> Click <b>Deploy</b>, then <b>New deployment</b>. Click the cog beside “Select type” and choose <b>Web app</b>. Then set:<ul><li>Execute as: <b>Me</b></li><li>Who has access: <b>Anyone</b> (not “Anyone with Google account”)</li></ul>Click <b>Deploy</b>. “Anyone” lets this app reach the script. The script ignores every request without your passcode, and the sheet itself stays private.</li>' +
    '<li><b>Give permission.</b> Click <b>Authorise access</b> and pick your account. Google may warn that it has not verified the app. That is because the script is your own and not a published one. Choose <b>Advanced</b>, then <b>Go to</b> your project, then <b>Allow</b>. The script asks for this one sheet only.</li>' +
    '<li><b>Connect.</b> Copy the <b>Web app</b> address Google shows, which ends in /exec, and paste it here.<form id="sh-form"><input id="sh-url" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Web app address" placeholder="https://script.google.com/macros/s/…/exec"><button class="big">Connect</button></form><p class="err" id="sh-err" role="alert"></p></li></ol>' +
    '<details class="other"><summary>Already set up on another device?</summary><p>On that device, open the parent portal and choose “Copy connection code”. Send it to yourself and paste it here.</p><form id="sh-form2"><input id="sh-url2" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Connection code" placeholder="Connection code"><button class="big">Connect</button></form><p class="err" id="sh-err2" role="alert"></p></details></section>';
};
Sheet.parse = function (v) {
  var m = v.trim().match(/^(https:\/\/script\.google\.com\/(?:a\/)?macros\/[\w.\-\/]+\/exec)(?:#([a-z0-9]{20}))?$/);
  return m ? { url: m[1], code: m[2] || Sheet.draft() } : null;
};
Sheet.why = function (v, m) {
  if (m === 'format') return /\/dev$/.test(v.trim()) ? 'That is the test address. Use the one ending in /exec, from Deploy, then Manage deployments.' : /docs\.google\.com/.test(v) ? 'That is the sheet’s own address. Use the Web app address from step 4, which ends in /exec.' : 'That does not look right. It should start with https://script.google.com/ and end in /exec.';
  if (m === 'passcode') return 'The script answered, but its passcode is different. If you set this up on another device, use “Copy connection code” there. Otherwise copy the script again from step 3, then in Google choose Deploy, Manage deployments, Edit, and pick New version.';
  if (m === 'reach') return 'Could not reach the script. Check you are online, and that “Who has access” in step 4 is set to Anyone.';
  if (m === 'answer') return 'Something answered, but it was not the script. Check that the whole script was pasted and that permission was given in step 5.';
  return 'The script reported a problem: ' + m;
};
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } }
Sheet.bind = function () {
  if (!$('#sheet')) return;
  on('#sh-copy', async function () { var ok = await copyText($('#sh-code').value); if (!ok) { $('#sh-see').open = true; $('#sh-code').focus(); $('#sh-code').select(); } $('#sh-copied').textContent = ok ? 'Copied. Now paste it into Google.' : 'Press Copy on your keyboard or screen: the script is selected below.'; });
  on('#sh-share', async function () { var c = lsGet('sheet'), t = c.url + '#' + c.code; if (await copyText(t)) $('#sh-msg').textContent = 'Copied'; else dialog('<h2>Connection code</h2><p>Select and copy all of this.</p><input readonly aria-label="Connection code" value="' + esc(t) + '"><p class="row"><button class="plain" data-close>Done</button></p>'); });
  on('#sh-off', function () {
    dialog('<h2>Disconnect this device?</h2><p>Progress stays here and in the sheet, but new climbs on this device will no longer be sent.</p><p class="row"><button class="big" id="sh-sure">Disconnect</button><button class="plain" data-close>Stay connected</button></p>');
    on('#sh-sure', function () { var c = lsGet('sheet'); lsSet('sheet-code', c.code); lsSet('sheet', null); Store.db = null; Store.status = 'local'; closeDialog(); Portal.draw(); });
  });
  [['#sh-form', '#sh-url', '#sh-err'], ['#sh-form2', '#sh-url2', '#sh-err2']].forEach(function (f) {
    var form = $(f[0]); if (!form) return;
    form.addEventListener('input', function () { Portal.busy = true; });
    form.addEventListener('submit', async function (e) {
      e.preventDefault(); var v = $(f[1]).value, c = Sheet.parse(v), b = $('button', form), err = $(f[2]); if (!c) { err.textContent = Sheet.why(v, 'format'); return; }
      b.disabled = true; b.textContent = 'Connecting…'; err.textContent = '';
      try { await Sheet.join(c); } catch (x) { err.textContent = Sheet.why(v, x.message); }
      b.disabled = false; b.textContent = 'Connect';
    });
  });
};
/* Joining a sheet that already holds progress must never wipe it: the sheet wins unless this device has practice of its own, and then the parent chooses. */
Sheet.join = async function (c) {
  var hi = await Sheet.call(c, { op: 'ping' }); if (hi.app !== 'big-climb') throw new Error('answer'); c.link = hi.link;
  var own = KID_IDS.slice(), ids = ['family'].concat(own), got = {}, db = Sheet.db(c);
  for (var i = 0; i < ids.length; i++) { var s = await db.doc(Store.path(ids[i])).get(); if (s.exists) got[ids[i]] = s.data(); if (!i && got.family) ids = union(ids, got.family.kids); }
  var there = ids.slice(1).some(function (id) { return got[id]; }), here = own.some(function (id) { return Object.keys(Store.kids[id].days).length; });
  var finish = async function (useSheet) {
    lsSet('sheet', c); Store.db = db; Store.status = 'synced'; Portal.busy = false;
    var kids = union((got.family || {}).kids || [], Store.family.kids);
    ids.slice(1).forEach(function (id) { if (got[id] && (useSheet || own.indexOf(id) < 0)) Store.take(id, got[id]); else if (Store.kids[id]) Store.save(id); }); // a climber found in only one place is kept
    if (useSheet && got.family) Store.take('family', got.family); Store.family.kids = kids; Store.roster();
    if (useSheet && got.family && kids.length === (got.family.kids || []).length) lsSet('family', Store.family); else Store.save('family');
    Store.flush(); await chain; closeDialog(); await Portal.draw(); $('#sheet').scrollIntoView(); $('#sh-msg').textContent = Store.status === 'synced' ? 'Connected' : 'Connected, but the first save did not finish. It will try again.';
  };
  if (!(there && here)) return finish(there);
  dialog('<h2>Which progress do you want to keep?</h2><p>The sheet already has progress in it, and so does this device. They cannot be combined, so one will replace the other.' + (ids.length > 3 ? ' Any climber you added in only one of them is kept.' : '') + '</p><p class="row"><button class="big" id="sh-theirs">Keep the sheet’s</button><button class="plain" id="sh-mine">Keep this device’s</button><button class="plain" data-close>Cancel</button></p>');
  on('#sh-theirs', function () { finish(true); }); on('#sh-mine', function () { finish(false); });
};
