import './style.scss';

/* ══════════════════════════════
   1. CALENDAR
   ══════════════════════════════ */
const calGrid = document.getElementById('cal-grid');

if (calGrid) {
  let current = new Date();
  current.setDate(1);
  let allTasks = [];

  const monthNames = ['January','February','March','April','May','June',
                      'July','August','September','October','November','December'];
  const dayNames   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  async function fetchTasks() {
    try {
      const r = await fetch('api/tasks.php');
      const d = await r.json();
      allTasks = d.tasks || [];
    } catch(e) { allTasks = []; }
  }

  function tasksOnDate(dateStr) {
    return allTasks.filter(t => t.due_date === dateStr);
  }

  function pad(n) { return String(n).padStart(2,'0'); }
  function isoDate(y,m,d) { return `${y}-${pad(m)}-${pad(d)}`; }

  function renderCalendar(selectedDate) {
    const y = current.getFullYear();
    const m = current.getMonth(); // 0-based
    document.getElementById('cal-month-label').textContent =
      `${monthNames[m]} ${y}`;

    const grid = document.getElementById('cal-grid');
    grid.innerHTML = '';

    // Day names row
    dayNames.forEach(dn => {
      const el = document.createElement('div');
      el.className = 'cal-day-name';
      el.textContent = dn;
      grid.appendChild(el);
    });

    const firstDay = new Date(y, m, 1).getDay(); // 0=Sun
    const daysInMonth = new Date(y, m+1, 0).getDate();
    const prevDays = new Date(y, m, 0).getDate();
    const today = new Date();
    const todayStr = isoDate(today.getFullYear(), today.getMonth()+1, today.getDate());

    // Prev month filler
    for (let i = firstDay - 1; i >= 0; i--) {
      const cell = document.createElement('div');
      cell.className = 'cal-cell other-month';
      cell.innerHTML = `<div class="cal-date">${prevDays - i}</div>`;
      grid.appendChild(cell);
    }

    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = isoDate(y, m+1, d);
      const tasks = tasksOnDate(dateStr);
      const cell = document.createElement('div');
      let cls = 'cal-cell';
      if (dateStr === todayStr) cls += ' today';
      if (selectedDate && dateStr === selectedDate) cls += ' selected';
      cell.className = cls;

      const dots = tasks.map(() => `<div class="cal-dot"></div>`).join('');
      cell.innerHTML = `
        <div class="cal-date">${d}</div>
        <div class="cal-dots">${dots}</div>
      `;
      cell.addEventListener('click', () => {
        renderCalendar(dateStr);
        showDetail(dateStr, tasks);
      });
      grid.appendChild(cell);
    }

    // Next month filler
    const total = firstDay + daysInMonth;
    const remaining = total % 7 === 0 ? 0 : 7 - (total % 7);
    for (let d = 1; d <= remaining; d++) {
      const cell = document.createElement('div');
      cell.className = 'cal-cell other-month';
      cell.innerHTML = `<div class="cal-date">${d}</div>`;
      grid.appendChild(cell);
    }
  }

  function showDetail(dateStr, tasks) {
    const box = document.getElementById('cal-detail');
    box.innerHTML = `<div class="cal-detail-title">📅 ${dateStr}</div>`;
    if (!tasks.length) {
      box.innerHTML += `<div class="empty">No tasks on this day.</div>`;
      return;
    }
    tasks.forEach(t => {
      const done = t.is_done == 1;
      box.innerHTML += `
        <div class="cal-task-item">
          <div class="task-dot ${done ? 'done' : ''}" data-id="${t.id}"></div>
          <span style="${done ? 'text-decoration:line-through;opacity:0.6' : ''}">${t.title}</span>
        </div>`;
    });
  }

  document.getElementById('cal-prev')?.addEventListener('click', () => {
    current.setMonth(current.getMonth() - 1);
    renderCalendar(null);
  });
  document.getElementById('cal-next')?.addEventListener('click', () => {
    current.setMonth(current.getMonth() + 1);
    renderCalendar(null);
  });

  fetchTasks().then(() => renderCalendar(null));
}

/* ══════════════════════════════
   2. MARK TASK DONE (fetch)
   ══════════════════════════════ */
document.querySelectorAll('.task-dot[data-id]').forEach(dot => {
  dot.addEventListener('click', async () => {
    const id = dot.dataset.id;
    const row = dot.closest('.task-item');
    try {
      const r = await fetch('api/tasks.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action: 'toggle' })
      });
      const d = await r.json();
      if (d.success) {
        const isDone = d.is_done == 1;
        dot.classList.toggle('done', isDone);
        row?.classList.toggle('done', isDone);
      }
    } catch(e) { console.error(e); }
  });
});