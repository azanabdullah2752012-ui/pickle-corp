'use strict';

(function () {
  var STORAGE = 'pickle-os-v1';
  var state = loadState();
  var timer = { seconds: 1500, remaining: 1500, running: false, interval: null };
  var $ = function (selector) { return document.querySelector(selector); };
  var $$ = function (selector) { return Array.from(document.querySelectorAll(selector)); };

  function loadState() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE));
      if (saved && typeof saved === 'object') return Object.assign({ tasks: [], schedule: [], notes: [], captures: [] }, saved);
    } catch (error) {}
    return { tasks: [], schedule: [], notes: [], captures: [] };
  }
  function persist() { localStorage.setItem(STORAGE, JSON.stringify(state)); }
  function id(prefix) { return prefix + '-' + Date.now() + '-' + Math.random().toString(16).slice(2); }
  function escapeHTML(value) { return String(value).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[c]; }); }
  function showToast(message) { var toast = $('#toast'); toast.textContent = message; toast.classList.add('is-visible'); window.clearTimeout(showToast.timeout); showToast.timeout = window.setTimeout(function () { toast.classList.remove('is-visible'); }, 2200); }
  function formatDate() { return new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()); }
  function greeting() { var hour = new Date().getHours(); return hour < 12 ? 'Good morning.' : hour < 18 ? 'Good afternoon.' : 'Good evening.'; }
  function empty(message) { return '<p class="os-empty">' + message + '</p>'; }

  function taskMarkup(task) {
    return '<div class="os-task ' + (task.done ? 'is-done' : '') + '" data-task-id="' + task.id + '"><input type="checkbox" ' + (task.done ? 'checked' : '') + ' aria-label="Mark ' + escapeHTML(task.title) + ' complete" data-task-toggle /><span class="os-task-title">' + escapeHTML(task.title) + '</span><span class="os-task-priority ' + task.priority + '">' + task.priority + '</span><button class="os-delete" type="button" aria-label="Delete task" data-task-delete>×</button></div>';
  }
  function renderTasks() {
    var pending = state.tasks.filter(function (task) { return !task.done; });
    var done = state.tasks.filter(function (task) { return task.done; });
    $('#task-count').textContent = pending.length + ' ' + (pending.length === 1 ? 'task' : 'tasks');
    $('#planner-total').textContent = state.tasks.length + ' total';
    $('#task-list').innerHTML = state.tasks.length ? pending.concat(done).map(taskMarkup).join('') : empty('Your board is clear. Add the next move.');
    $('#planner-list').innerHTML = state.tasks.length ? pending.concat(done).map(taskMarkup).join('') : empty('No tasks yet. Keep the plan light.');
  }
  function renderSchedule() {
    var items = state.schedule.slice().sort(function (a, b) { return a.time.localeCompare(b.time); });
    var markup = items.length ? items.map(function (item) { return '<div class="os-schedule-item" data-schedule-id="' + item.id + '"><time>' + escapeHTML(item.time) + '</time><span>' + escapeHTML(item.title) + '</span><button type="button" aria-label="Delete schedule block" data-schedule-delete>×</button></div>'; }).join('') : empty('No blocks yet. Protect some open space.');
    $('#schedule-preview').innerHTML = markup;
    $('#planner-schedule').innerHTML = markup;
  }
  function renderNotes() {
    $('#note-count').textContent = state.notes.length + ' ' + (state.notes.length === 1 ? 'note' : 'notes');
    $('#notes-list').innerHTML = state.notes.length ? state.notes.slice().reverse().map(function (note) { return '<article class="os-note-item" data-note-id="' + note.id + '"><strong>' + escapeHTML(note.title || 'Untitled note') + '</strong><p>' + escapeHTML(note.body || 'No words yet.') + '</p><time>' + escapeHTML(note.date) + '</time></article>'; }).join('') : empty('Your useful thoughts will live here.');
  }
  function renderAll() { renderTasks(); renderSchedule(); renderNotes(); }

  function switchView(view) {
    $$('[data-view-panel]').forEach(function (panel) { panel.classList.toggle('is-visible', panel.dataset.viewPanel === view); });
    $$('.os-nav-item').forEach(function (button) { button.classList.toggle('is-active', button.dataset.view === view); });
    $('#view-heading').textContent = view === 'today' ? greeting() : view.charAt(0).toUpperCase() + view.slice(1) + '.';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function addTask(event) { event.preventDefault(); var input = $('#task-input'); var title = input.value.trim(); if (!title) { input.focus(); return; } state.tasks.push({ id: id('task'), title: title, priority: $('#task-priority').value, done: false }); input.value = ''; persist(); renderTasks(); showToast('Task added to today.'); }
  function addSchedule(event) { event.preventDefault(); var time = $('#schedule-time').value; var title = $('#schedule-title').value.trim(); if (!time || !title) return; state.schedule.push({ id: id('block'), time: time, title: title }); $('#schedule-time').value = ''; $('#schedule-title').value = ''; persist(); renderSchedule(); showToast('Schedule block added.'); }
  function saveCapture() { var input = $('#capture-input'); var value = input.value.trim(); if (!value) { input.focus(); return; } state.captures.push({ id: id('capture'), body: value, date: formatDate() }); persist(); input.value = ''; $('#capture-status').textContent = 'Saved locally just now'; showToast('Thought captured.'); }
  function saveNote() { var title = $('#note-title').value.trim() || 'Untitled note'; var body = $('#note-body').value.trim(); if (!body) { $('#note-body').focus(); return; } state.notes.push({ id: id('note'), title: title, body: body, date: formatDate() }); persist(); renderNotes(); $('#note-status').textContent = 'Saved locally just now'; showToast('Note saved.'); }
  function resetNote() { $('#note-title').value = ''; $('#note-body').value = ''; $('#note-status').textContent = 'Autosaves locally'; }
  function renderTimer() { var minutes = Math.floor(timer.remaining / 60).toString().padStart(2, '0'); var seconds = (timer.remaining % 60).toString().padStart(2, '0'); var value = minutes + ':' + seconds; $('#mini-timer').textContent = value; $('#big-timer').textContent = value; $('#timer-start').textContent = timer.running ? 'Pause focus' : (timer.remaining === 0 ? 'Start again' : 'Start focus'); $('#focus-state').textContent = timer.running ? 'Stay with the one clear thing.' : 'One clear block. No tab-hopping.'; $('#big-focus-state').textContent = timer.running ? 'You are in the block. Keep going.' : (timer.remaining === 0 ? 'That block is complete. Take the win.' : 'A ' + Math.round(timer.seconds / 60) + '-minute block is waiting for you.'); }
  function toggleTimer() { if (timer.remaining === 0) timer.remaining = timer.seconds; timer.running = !timer.running; if (timer.running) { timer.interval = window.setInterval(function () { timer.remaining -= 1; if (timer.remaining <= 0) { timer.remaining = 0; timer.running = false; window.clearInterval(timer.interval); showToast('Focus block complete. Nice work.'); } renderTimer(); }, 1000); } else window.clearInterval(timer.interval); renderTimer(); }
  function setTimer(minutes) { window.clearInterval(timer.interval); timer.seconds = minutes * 60; timer.remaining = timer.seconds; timer.running = false; renderTimer(); }

  $('#date-label').textContent = formatDate(); $('#view-heading').textContent = greeting();
  $$('.os-nav-item,[data-view-link]').forEach(function (button) { button.addEventListener('click', function () { switchView(button.dataset.view || button.dataset.viewLink); }); });
  $('#task-form').addEventListener('submit', addTask); $('#schedule-form').addEventListener('submit', addSchedule); $('#save-capture').addEventListener('click', saveCapture); $('#save-note').addEventListener('click', saveNote); $('#new-note').addEventListener('click', function () { resetNote(); switchView('notes'); $('#note-title').focus(); });
  $$('[data-open-capture]').forEach(function (button) { button.addEventListener('click', function () { $('#capture-input').focus(); }); });
  $$('[data-open-task]').forEach(function (button) { button.addEventListener('click', function () { switchView('today'); $('#task-input').focus(); }); });
  document.addEventListener('click', function (event) {
    var task = event.target.closest('[data-task-id]');
    if (task && event.target.matches('[data-task-toggle]')) { var item = state.tasks.find(function (entry) { return entry.id === task.dataset.taskId; }); if (item) item.done = event.target.checked; persist(); renderTasks(); }
    if (task && event.target.matches('[data-task-delete]')) { state.tasks = state.tasks.filter(function (entry) { return entry.id !== task.dataset.taskId; }); persist(); renderTasks(); showToast('Task removed.'); }
    var block = event.target.closest('[data-schedule-id]');
    if (block && event.target.matches('[data-schedule-delete]')) { state.schedule = state.schedule.filter(function (entry) { return entry.id !== block.dataset.scheduleId; }); persist(); renderSchedule(); }
    var note = event.target.closest('[data-note-id]');
    if (note) { var selected = state.notes.find(function (entry) { return entry.id === note.dataset.noteId; }); if (selected) { $('#note-title').value = selected.title; $('#note-body').value = selected.body; switchView('notes'); } }
  });
  $('#timer-start').addEventListener('click', toggleTimer); $('#timer-reset').addEventListener('click', function () { setTimer(25); }); $$('[data-minutes]').forEach(function (button) { button.addEventListener('click', function () { setTimer(Number(button.dataset.minutes)); }); });
  $('#theme-toggle').addEventListener('click', function () { var dark = document.body.dataset.theme === 'dark'; document.body.dataset.theme = dark ? '' : 'dark'; localStorage.setItem('pickle-os-theme', dark ? 'light' : 'dark'); });
  $('#menu-toggle').addEventListener('click', function () { $('#sidebar').classList.toggle('is-open'); });
  if (localStorage.getItem('pickle-os-theme') === 'dark') document.body.dataset.theme = 'dark';
  renderAll(); renderTimer();
}());
