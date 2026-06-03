// 1. GREETING, JAM DIGITAL & CUSTOM NAME
const timeDisplay = document.getElementById('time-display');
const dateDisplay = document.getElementById('date-display');
const salutation = document.getElementById('salutation');
const nameDisplay = document.getElementById('name-display');

function updateDashboardGreeting() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = now.toLocaleDateString('en-US', options);

    const currentHour = now.getHours();
    let greeting = '';
    if (currentHour >= 5 && currentHour < 12) greeting = 'Good Morning';
    else if (currentHour >= 12 && currentHour < 17) greeting = 'Good Afternoon';
    else if (currentHour >= 17 && currentHour < 21) greeting = 'Good Evening';
    else greeting = 'Good Night';

    salutation.textContent = greeting;
}
updateDashboardGreeting();
setInterval(updateDashboardGreeting, 1000);

const savedName = localStorage.getItem('dashboard_username') || 'Your Name';
nameDisplay.textContent = savedName;
nameDisplay.addEventListener('blur', () => {
    let newName = nameDisplay.textContent.trim();
    if (newName === '') newName = 'Your Name';
    nameDisplay.textContent = newName;
    localStorage.setItem('dashboard_username', newName);
});
nameDisplay.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); nameDisplay.blur(); } });

// 2. FOCUS TIMER
const timerDisplay = document.getElementById('timer-display');
const btnStart = document.getElementById('btn-start');
const btnStop = document.getElementById('btn-stop');
const btnReset = document.getElementById('btn-reset');
let countdownInterval, timeLeft = 25 * 60, isRunning = false;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
function startTimer() {
    if (isRunning) return;
    isRunning = true;
    countdownInterval = setInterval(() => {
        if (timeLeft > 0) { timeLeft--; updateTimerDisplay(); }
        else { clearInterval(countdownInterval); isRunning = false; alert("Focus session is over! 🎉"); resetTimer(); }
    }, 1000);
}
btnStart.addEventListener('click', startTimer);
btnStop.addEventListener('click', () => { clearInterval(countdownInterval); isRunning = false; });
btnReset.addEventListener('click', () => { clearInterval(countdownInterval); isRunning = false; timeLeft = 25 * 60; updateTimerDisplay(); });
updateTimerDisplay();

// 3. TO-DO LIST (PREVENT DUPLICATE)
const taskInput = document.getElementById('task-input');
const btnAddTask = document.getElementById('btn-add-task');
const taskList = document.getElementById('task-list');
let tasks = JSON.parse(localStorage.getItem('dashboard_tasks')) || [];

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}" class="task-checkbox">
            <span>${task.text}</span>
            <button class="btn-delete" data-index="${index}">Delete</button>
        `;
        taskList.appendChild(li);
    });
    initTaskEvents();
}
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;
    if (tasks.some(t => t.text.toLowerCase() === taskText.toLowerCase())) { alert('Task already exists!'); return; }
    tasks.push({ text: taskText, completed: false });
    localStorage.setItem('dashboard_tasks', JSON.stringify(tasks));
    renderTasks();
    taskInput.value = '';
}
function initTaskEvents() {
    document.querySelectorAll('.task-checkbox').forEach(cb => cb.addEventListener('change', (e) => {
        tasks[e.target.dataset.index].completed = e.target.checked;
        localStorage.setItem('dashboard_tasks', JSON.stringify(tasks));
    }));
    document.querySelectorAll('.btn-delete').forEach(btn => btn.addEventListener('click', (e) => {
        tasks.splice(e.target.dataset.index, 1);
        localStorage.setItem('dashboard_tasks', JSON.stringify(tasks));
        renderTasks();
    }));
}
btnAddTask.addEventListener('click', addTask);
renderTasks();

// 4. QUICK LINKS
const linkNameInput = document.getElementById('link-name-input');
const linkUrlInput = document.getElementById('link-url-input');
const btnAddLink = document.getElementById('btn-add-link');
const linksContainer = document.getElementById('links-container');
let quickLinks = JSON.parse(localStorage.getItem('dashboard_links')) || [
    { name: 'Google', url: 'https://google.com' }, { name: 'Gmail', url: 'https://gmail.com' }
];
function renderLinks() {
    linksContainer.innerHTML = '';
    quickLinks.forEach(l => {
        const a = document.createElement('a');
        a.href = l.url; a.target = "_blank"; a.textContent = l.name; a.className = "btn-link";
        linksContainer.appendChild(a);
    });
}
btnAddLink.addEventListener('click', () => {
    const name = linkNameInput.value.trim(), url = linkUrlInput.value.trim();
    if (name && url) { quickLinks.push({ name, url: url.startsWith('http') ? url : 'https://' + url }); localStorage.setItem('dashboard_links', JSON.stringify(quickLinks)); renderLinks(); }
});
renderLinks();

// 5. LIGHT / DARK MODE
const btnThemeToggle = document.getElementById('btn-theme-toggle');
function setTheme(theme) {
    if (theme === 'dark') { document.body.classList.add('dark-mode'); btnThemeToggle.textContent = '☀️ Light Mode'; }
    else { document.body.classList.remove('dark-mode'); btnThemeToggle.textContent = '🌙 Dark Mode'; }
    localStorage.setItem('dashboard_theme', theme);
}
setTheme(localStorage.getItem('dashboard_theme') || 'light');
btnThemeToggle.addEventListener('click', () => setTheme(document.body.classList.contains('dark-mode') ? 'light' : 'dark'));