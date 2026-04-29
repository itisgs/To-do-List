const form = document.getElementById('form');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Add task
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const task = {
    id: Date.now(),
    text: taskInput.value,
    completed: false
  };

  tasks.push(task);
  updateLocalStorage();
  renderTasks();

  taskInput.value = '';
});

// Render tasks
function renderTasks() {
  taskList.innerHTML = '';

  let filteredTasks = tasks;

  if (currentFilter === 'completed') {
    filteredTasks = tasks.filter(t => t.completed);
  } else if (currentFilter === 'pending') {
    filteredTasks = tasks.filter(t => !t.completed);
  }

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <span onclick="toggleTask(${task.id})">${task.text}</span>
      <div class="actions">
        <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">X</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Toggle complete
function toggleTask(id) {
  tasks = tasks.map(t => 
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  updateLocalStorage();
  renderTasks();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  updateLocalStorage();
  renderTasks();
}

// Edit task
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newText = prompt("Edit task:", task.text);

  if (newText !== null && newText.trim() !== '') {
    task.text = newText;
    updateLocalStorage();
    renderTasks();
  }
}

// Filter tasks
function filterTasks(filter) {
  currentFilter = filter;
  renderTasks();
}

// Local storage
function updateLocalStorage() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Init
renderTasks();