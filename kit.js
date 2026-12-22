/* Kit: the settings drawer shared by every ShimmyCane site (same file in every repo).
   Adds a ⚙️ button (bottom right) that opens a drawer with:
     1. About this version   (site name, version, date)
     2. Page sections        (added by the page with Kit.addSection, e.g. its own settings)
     3. Notes for improvement (saved on this device only; sent nowhere)
     4. Version log          (from the page's versionLog)
   Usage (after kit.css and kit.js are loaded, and the DOM is ready):
     Kit.init({ site: 'Coins', version: '2.0.0', date: '2026-12-21', key: 'coins',
                log: [{ version: '2.0.0', date: '2026-12-21', changes: ['...'] }] });
     Kit.addSection('Look', function (box) { ...fill box with controls... });
     Kit.setContext('Quarter');   // what the next note is about
   Optional: dock: someElement  puts the ⚙️ button inside an existing row of buttons instead of floating.
   Storage: localStorage only, under the key "<key>.notes". Nothing is uploaded. */
(function () {
  'use strict';
  var K = window.Kit = window.Kit || {};
  var cfg = null, notesKey = '', notes = [], sections = [], context = 'Whole site';
  var els = {};

  function read() {
    try {
      var raw = localStorage.getItem(notesKey);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }
  function write() {
    try { localStorage.setItem(notesKey, JSON.stringify(notes)); } catch (e) { /* storage blocked: notes stay for this page view */ }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function pageName() { return (location.pathname.split('/').pop() || 'index.html'); }

  function renderNotes() {
    var list = els.noteList; list.textContent = '';
    var filter = els.noteFilter.value;
    els.noteWhere.textContent = 'About: ' + context;
    notes.filter(function (n) { return filter === 'all' || n.status === 'open'; })
      .sort(function (a, b) { return a.at < b.at ? 1 : -1; })
      .forEach(function (n) {
        var li = el('li', 'kit-note' + (n.status === 'done' ? ' kit-done' : ''));
        var head = el('div', 'kit-note-head', (n.where ? n.where + ' · ' : '') + new Date(n.at).toLocaleString() + ' · v' + n.version);
        var body = el('div', 'kit-note-text', n.text);
        var tools = el('div', 'kit-note-tools');
        var toggle = el('button', 'kit-mini', n.status === 'done' ? 'Reopen' : 'Done');
        toggle.type = 'button';
        toggle.addEventListener('click', function () { n.status = n.status === 'done' ? 'open' : 'done'; write(); renderNotes(); });
        var del = el('button', 'kit-mini kit-danger', 'Delete');
        del.type = 'button';
        del.addEventListener('click', function () {
          if (!window.confirm('Delete this note?')) return;
          notes = notes.filter(function (x) { return x.id !== n.id; }); write(); renderNotes();
        });
        tools.appendChild(toggle); tools.appendChild(del);
        li.appendChild(head); li.appendChild(body); li.appendChild(tools);
        list.appendChild(li);
      });
    if (!list.children.length) list.appendChild(el('li', 'kit-empty', 'No notes yet.'));
  }

  function addNote() {
    var text = els.noteText.value.trim(); if (!text) return;
    notes.push({ id: 'n-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7), at: new Date().toISOString(),
      status: 'open', text: text, where: context + ' (' + pageName() + ')', version: cfg.version });
    els.noteText.value = ''; write(); renderNotes();
  }

  function renderLog() {
    var box = els.log; box.textContent = '';
    (cfg.log || []).forEach(function (entry) {
      var block = el('div', 'kit-log-entry');
      block.appendChild(el('h4', null, 'Version ' + entry.version + (entry.date ? ' · ' + entry.date : '')));
      var ul = el('ul');
      (entry.changes || []).forEach(function (c) { ul.appendChild(el('li', null, c)); });
      block.appendChild(ul);
      box.appendChild(block);
    });
  }

  function open() { els.drawer.hidden = false; els.gear.setAttribute('aria-expanded', 'true'); els.close.focus(); }
  function close() { els.drawer.hidden = true; els.gear.setAttribute('aria-expanded', 'false'); els.gear.focus(); }

  function build() {
    els.gear = el('button', 'kit-gear'); els.gear.type = 'button';
    els.gear.setAttribute('aria-label', 'Settings'); els.gear.setAttribute('aria-expanded', 'false');
    els.gear.textContent = '⚙️';
    els.scrim = el('div', 'kit-scrim'); els.scrim.hidden = true;
    els.drawer = el('aside', 'kit-drawer'); els.drawer.hidden = true;
    els.drawer.setAttribute('role', 'dialog'); els.drawer.setAttribute('aria-label', 'Settings');

    var head = el('div', 'kit-head');
    head.appendChild(el('h2', null, 'Settings'));
    els.close = el('button', 'kit-close', 'Close'); els.close.type = 'button';
    head.appendChild(els.close);
    els.drawer.appendChild(head);

    // 1. About this version
    var about = el('section', 'kit-section');
    about.appendChild(el('h3', null, 'About this version'));
    about.appendChild(el('p', null, cfg.site + ' · version ' + cfg.version + (cfg.date ? ' · ' + cfg.date : '')));
    els.drawer.appendChild(about);

    // 2. Page sections
    els.pageSections = el('div', 'kit-page-sections');
    els.drawer.appendChild(els.pageSections);

    // 3. Notes for improvement
    var notesSec = el('section', 'kit-section');
    notesSec.appendChild(el('h3', null, 'Notes for improvement'));
    notesSec.appendChild(el('p', 'kit-hint', 'Write what to change, what was confusing, or an idea. Notes stay on this device.'));
    els.noteWhere = el('p', 'kit-where');
    notesSec.appendChild(els.noteWhere);
    els.noteText = el('textarea', 'kit-text'); els.noteText.rows = 3; els.noteText.setAttribute('aria-label', 'Write a note');
    notesSec.appendChild(els.noteText);
    var row = el('div', 'kit-row');
    els.noteSave = el('button', 'kit-btn', 'Save note'); els.noteSave.type = 'button';
    els.noteSave.addEventListener('click', addNote);
    els.noteFilter = el('select', 'kit-select'); els.noteFilter.setAttribute('aria-label', 'Show notes');
    [['open', 'Open only'], ['all', 'All notes']].forEach(function (o) {
      var opt = el('option', null, o[1]); opt.value = o[0]; els.noteFilter.appendChild(opt);
    });
    els.noteFilter.addEventListener('change', renderNotes);
    els.noteCopy = el('button', 'kit-btn', 'Copy notes'); els.noteCopy.type = 'button';
    els.noteCopy.addEventListener('click', function () {
      var out = JSON.stringify(notes, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out).catch(function () { window.prompt('Copy the notes:', out); });
      else window.prompt('Copy the notes:', out);
    });
    row.appendChild(els.noteSave); row.appendChild(els.noteFilter); row.appendChild(els.noteCopy);
    notesSec.appendChild(row);
    els.noteList = el('ul', 'kit-notes');
    notesSec.appendChild(els.noteList);
    els.drawer.appendChild(notesSec);

    // 4. Version log
    var logSec = el('section', 'kit-section');
    logSec.appendChild(el('h3', null, 'Version log'));
    els.log = el('div');
    logSec.appendChild(els.log);
    els.drawer.appendChild(logSec);

    document.body.appendChild(els.scrim);
    document.body.appendChild(els.drawer);
    (cfg.dock || document.body).appendChild(els.gear);

    els.gear.addEventListener('click', open);
    els.close.addEventListener('click', close);
    els.scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !els.drawer.hidden) close(); });
  }

  K.init = function (opts) {
    if (els.gear) return; // only once per page
    cfg = Object.assign({ site: document.title, version: '0.0.0', date: '', log: [], key: 'site' }, opts || {});
    notesKey = cfg.key + '.notes';
    notes = read();
    build();
    renderLog();
    renderNotes();
  };
  K.addSection = function (title, render) {
    var sec = el('section', 'kit-section');
    sec.appendChild(el('h3', null, title));
    els.pageSections.appendChild(sec);
    sections.push(render);
    render(sec);
  };
  K.setContext = function (label) { context = label || 'Whole site'; if (els.noteWhere) renderNotes(); };
  K.notes = function () { return notes.slice(); };
  K.open = open; K.close = close;
})();
