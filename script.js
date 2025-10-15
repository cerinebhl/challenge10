const todoInput = document.getElementById('todoInput');
    const addBtn = document.getElementById('addBtn');
    const todoList = document.getElementById('todoList');
    const categorySelect = document.getElementById('category');
    const prioritySelect = document.getElementById('priority');
    const searchInput = document.getElementById('search');
    const filterSelect = document.getElementById('filter');
    const clearAllBtn = document.getElementById('clearAll');
    const exportBtn = document.getElementById('exportBtn');

    let todos = JSON.parse(localStorage.getItem('valor_todos_v1')) || [];

    function saveTodos() {
      localStorage.setItem('valor_todos_v1', JSON.stringify(todos));
    }

    function renderTodos() {
      todoList.innerHTML = '';
      const searchTerm = searchInput.value.toLowerCase();
      const filterValue = filterSelect.value;

      todos
        .filter(todo => todo.text.toLowerCase().includes(searchTerm))
        .filter(todo => {
          if (filterValue === 'Active') return !todo.completed;
          if (filterValue === 'Completed') return todo.completed;
          return true;
        })
        .forEach((todo, index) => {
          const li = document.createElement('li');
          if (todo.completed) li.classList.add('completed');

          const details = document.createElement('div');
          details.innerHTML = `<strong>${todo.text}</strong><span class='priority'>${todo.category} | ${todo.priority}</span>`;
          li.appendChild(details);

          li.addEventListener('click', () => {
            todo.completed = !todo.completed;
            saveTodos();
            renderTodos();
          });

          const delBtn = document.createElement('button');
          delBtn.textContent = 'X';
          delBtn.classList.add('delete-btn');
          delBtn.addEventListener('click', e => {
            e.stopPropagation();
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
          });

          li.appendChild(delBtn);
          todoList.appendChild(li);
        });
    }

    addBtn.addEventListener('click', () => {
      const text = todoInput.value.trim();
      if (text) {
        todos.push({
          text,
          category: categorySelect.value,
          priority: prioritySelect.value,
          completed: false
        });
        saveTodos();
        renderTodos();
        todoInput.value = '';
      }
    });

    searchInput.addEventListener('input', renderTodos);
    filterSelect.addEventListener('change', renderTodos);

    clearAllBtn.addEventListener('click', () => {
      if (confirm('Clear all tasks?')) {
        todos = [];
        saveTodos();
        renderTodos();
      }
    });

    exportBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(todos, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'valor_todos.json';
      a.click();
    });

    renderTodos();
    console.log('Valor, remember to drink that coffee ☕');