let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

document.getElementById('todoInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    if (!text) return;

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.unshift(todo);
    saveTodos();
    renderTodos();
    input.value = '';
    input.focus();
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

function clearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    renderTodos();
}

function filterTodos(filter, btn) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderTodos();
}

function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(t => !t.completed);
        case 'completed':
            return todos.filter(t => t.completed);
        default:
            return todos;
    }
}

function renderTodos() {
    const list = document.getElementById('todoList');
    const filtered = getFilteredTodos();

    if (filtered.length === 0) {
        list.innerHTML = '<div class="empty-message">タスクがありません ✨</div>';
    } else {
        list.innerHTML = filtered.map(todo => `
            <li class="${todo.completed ? 'completed' : ''}">
                <div class="todo-checkbox" onclick="toggleTodo(${todo.id})"></div>
                <span class="todo-text">${escapeHtml(todo.text)}</span>
                <button class="delete-btn" onclick="deleteTodo(${todo.id})" title="削除">✕</button>
            </li>
        `).join('');
    }

    const activeCount = todos.filter(t => !t.completed).length;
    document.getElementById('todoCount').textContent = `${activeCount} 件の未完了タスク`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 初回レンダリング
renderTodos();
