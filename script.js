const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const taskCount = document.getElementById('task-count');
const clearBtn = document.getElementById('clear-completed');
const themeToggle = document.getElementById('theme-toggle');

// Ambil data dari penyimpanan browser (localStorage)
let tasks = JSON.parse(localStorage.getItem('github_todo_tasks')) || [
  { text: 'Buat repositori baru di GitHub', completed: false },
  { text: 'Unggah file index.html, style.css, dan script.js', completed: false },
  { text: 'Aktifkan GitHub Pages di menu Settings', completed: false }
];

function saveTasks() {
  localStorage.setItem('github_todo_tasks', JSON.stringify(tasks));
}

function renderTasks() {
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (task.completed ? ' completed' : '');

    li.innerHTML = `
      <label>
        <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
        <span>${task.text}</span>
      </label>
      <button class="delete-btn" data-index="${index}">Hapus</button>
    `;
    list.appendChild(li);
  });

  const remaining = tasks.filter(t => !t.completed).length;
  taskCount.textContent = `${remaining} tugas tersisa`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  input.value = '';
  saveTasks();
  renderTasks();
});

list.addEventListener('click', (e) => {
  const index = e.target.dataset.index;
  if (index === undefined) return;

  if (e.target.type === 'checkbox') {
    tasks[index].completed = e.target.checked;
  } else if (e.target.classList.contains('delete-btn')) {
    tasks.splice(index, 1);
  }
  saveTasks();
  renderTasks();
});

clearBtn.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderTasks();
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
});

renderTasks();
