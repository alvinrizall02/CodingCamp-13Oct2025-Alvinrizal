const addBtn = document.getElementById('addBtn');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const filterBtn = document.getElementById('filterBtn');
const todoList = document.getElementById('todoList');
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos(list = todos) {
  todoList.innerHTML = '';

  if (list.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  list.forEach((todo, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.completed ? '✅ Done' : '⏳ Pending'}</td>
      <td>
        <button onclick="toggleStatus(${index})">Toggle</button>
        <button class="danger" onclick="deleteTodo(${index})">Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

function addTodo() {
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert('Please fill in both fields!');
    return;
  }

  todos.push({ task, date, completed: false });
  localStorage.setItem('todos', JSON.stringify(todos));
  taskInput.value = '';
  dateInput.value = '';
  renderTodos();
}

function toggleStatus(index) {
  todos[index].completed = !todos[index].completed;
  localStorage.setItem('todos', JSON.stringify(todos));
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  localStorage.setItem('todos', JSON.stringify(todos));
  renderTodos();
}

function deleteAll() {
  if (confirm('Delete all tasks?')) {
    todos = [];
    localStorage.removeItem('todos');
    renderTodos();
  }
}

function filterTodos() {
  const filtered = todos.filter(todo => !todo.completed);
  renderTodos(filtered);
}

// Event Listeners
addBtn.addEventListener('click', addTodo);
deleteAllBtn.addEventListener('click', deleteAll);
filterBtn.addEventListener('click', filterTodos);

// Initial render
renderTodos();
