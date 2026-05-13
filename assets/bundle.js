/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/style.scss"
/*!************************!*\
  !*** ./src/style.scss ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://petally/./src/style.scss?\n}");

/***/ },

/***/ "./src/main.js"
/*!*********************!*\
  !*** ./src/main.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ \"./src/style.scss\");\n\r\n\r\n/* ══════════════════════════════\r\n   1. CALENDAR\r\n   ══════════════════════════════ */\r\nconst calGrid = document.getElementById('cal-grid');\r\n\r\nif (calGrid) {\r\n  let current = new Date();\r\n  current.setDate(1);\r\n  let allTasks = [];\r\n\r\n  const monthNames = ['January','February','March','April','May','June',\r\n                      'July','August','September','October','November','December'];\r\n  const dayNames   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];\r\n\r\n  async function fetchTasks() {\r\n    try {\r\n      const r = await fetch('api/tasks.php');\r\n      const d = await r.json();\r\n      allTasks = d.tasks || [];\r\n    } catch(e) { allTasks = []; }\r\n  }\r\n\r\n  function tasksOnDate(dateStr) {\r\n    return allTasks.filter(t => t.due_date === dateStr);\r\n  }\r\n\r\n  function pad(n) { return String(n).padStart(2,'0'); }\r\n  function isoDate(y,m,d) { return `${y}-${pad(m)}-${pad(d)}`; }\r\n\r\n  function renderCalendar(selectedDate) {\r\n    const y = current.getFullYear();\r\n    const m = current.getMonth(); // 0-based\r\n    document.getElementById('cal-month-label').textContent =\r\n      `${monthNames[m]} ${y}`;\r\n\r\n    const grid = document.getElementById('cal-grid');\r\n    grid.innerHTML = '';\r\n\r\n    // Day names row\r\n    dayNames.forEach(dn => {\r\n      const el = document.createElement('div');\r\n      el.className = 'cal-day-name';\r\n      el.textContent = dn;\r\n      grid.appendChild(el);\r\n    });\r\n\r\n    const firstDay = new Date(y, m, 1).getDay(); // 0=Sun\r\n    const daysInMonth = new Date(y, m+1, 0).getDate();\r\n    const prevDays = new Date(y, m, 0).getDate();\r\n    const today = new Date();\r\n    const todayStr = isoDate(today.getFullYear(), today.getMonth()+1, today.getDate());\r\n\r\n    // Prev month filler\r\n    for (let i = firstDay - 1; i >= 0; i--) {\r\n      const cell = document.createElement('div');\r\n      cell.className = 'cal-cell other-month';\r\n      cell.innerHTML = `<div class=\"cal-date\">${prevDays - i}</div>`;\r\n      grid.appendChild(cell);\r\n    }\r\n\r\n    // Current month\r\n    for (let d = 1; d <= daysInMonth; d++) {\r\n      const dateStr = isoDate(y, m+1, d);\r\n      const tasks = tasksOnDate(dateStr);\r\n      const cell = document.createElement('div');\r\n      let cls = 'cal-cell';\r\n      if (dateStr === todayStr) cls += ' today';\r\n      if (selectedDate && dateStr === selectedDate) cls += ' selected';\r\n      cell.className = cls;\r\n\r\n      const dots = tasks.map(() => `<div class=\"cal-dot\"></div>`).join('');\r\n      cell.innerHTML = `\r\n        <div class=\"cal-date\">${d}</div>\r\n        <div class=\"cal-dots\">${dots}</div>\r\n      `;\r\n      cell.addEventListener('click', () => {\r\n        renderCalendar(dateStr);\r\n        showDetail(dateStr, tasks);\r\n      });\r\n      grid.appendChild(cell);\r\n    }\r\n\r\n    // Next month filler\r\n    const total = firstDay + daysInMonth;\r\n    const remaining = total % 7 === 0 ? 0 : 7 - (total % 7);\r\n    for (let d = 1; d <= remaining; d++) {\r\n      const cell = document.createElement('div');\r\n      cell.className = 'cal-cell other-month';\r\n      cell.innerHTML = `<div class=\"cal-date\">${d}</div>`;\r\n      grid.appendChild(cell);\r\n    }\r\n  }\r\n\r\n  function showDetail(dateStr, tasks) {\r\n    const box = document.getElementById('cal-detail');\r\n    box.innerHTML = `<div class=\"cal-detail-title\">📅 ${dateStr}</div>`;\r\n    if (!tasks.length) {\r\n      box.innerHTML += `<div class=\"empty\">No tasks on this day.</div>`;\r\n      return;\r\n    }\r\n    tasks.forEach(t => {\r\n      const done = t.is_done == 1;\r\n      box.innerHTML += `\r\n        <div class=\"cal-task-item\">\r\n          <div class=\"task-dot ${done ? 'done' : ''}\" data-id=\"${t.id}\"></div>\r\n          <span style=\"${done ? 'text-decoration:line-through;opacity:0.6' : ''}\">${t.title}</span>\r\n        </div>`;\r\n    });\r\n  }\r\n\r\n  document.getElementById('cal-prev')?.addEventListener('click', () => {\r\n    current.setMonth(current.getMonth() - 1);\r\n    renderCalendar(null);\r\n  });\r\n  document.getElementById('cal-next')?.addEventListener('click', () => {\r\n    current.setMonth(current.getMonth() + 1);\r\n    renderCalendar(null);\r\n  });\r\n\r\n  fetchTasks().then(() => renderCalendar(null));\r\n}\r\n\r\n/* ══════════════════════════════\r\n   2. MARK TASK DONE (fetch)\r\n   ══════════════════════════════ */\r\ndocument.querySelectorAll('.task-dot[data-id]').forEach(dot => {\r\n  dot.addEventListener('click', async () => {\r\n    const id = dot.dataset.id;\r\n    const row = dot.closest('.task-item');\r\n    try {\r\n      const r = await fetch('api/tasks.php', {\r\n        method: 'POST',\r\n        headers: { 'Content-Type': 'application/json' },\r\n        body: JSON.stringify({ id, action: 'toggle' })\r\n      });\r\n      const d = await r.json();\r\n      if (d.success) {\r\n        const isDone = d.is_done == 1;\r\n        dot.classList.toggle('done', isDone);\r\n        row?.classList.toggle('done', isDone);\r\n      }\r\n    } catch(e) { console.error(e); }\r\n  });\r\n});\n\n//# sourceURL=webpack://petally/./src/main.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main.js");
/******/ 	
/******/ })()
;