const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

function addTask() {
  const v = input.value.trim();
  if (!v) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  const toggle = document.createElement('input');
  toggle.type = 'checkbox';
  toggle.className = 'toggle';
  li.appendChild(toggle);
  const text = document.createElement('div');
  text.className = 'todo-text';
  text.textContent = v;
  li.appendChild(text);
  list.appendChild(li);
  input.value = '';
  input.focus();
}

function toggleTask(li, done) {
  if (!li) return false;
  const checked = typeof done === 'boolean' ? done : !li.classList.contains('completed');
  li.classList.toggle('completed', checked);
  const cb = li.querySelector('input.toggle');
  if (cb) cb.checked = checked;
  return checked;
}

const form = document.getElementById('todo-form');
form.addEventListener('submit', (e) => { e.preventDefault(); addTask(); });
addBtn.addEventListener('click', addTask);

list.addEventListener('change', (e) => {
  if (e.target && e.target.matches('input.toggle')) {
    const li = e.target.closest('.todo-item');
    toggleTask(li, e.target.checked);
  }
});
