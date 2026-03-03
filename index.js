const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const todoTemplate = document.getElementById('todo-template');

const STORAGE_KEY = 'todos';

const getTodos = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}; //localStorage에서 데이터를 꺼내옴

const saveTodoItem = (todoItem) => {
  const todoData = {
    title: todoItem.querySelector('.item-title').textContent,
    completed: todoItem.querySelector('.item-checkbox').checked,
  };

  const todos = getTodos().concat(todoData);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

const saveTodos = (todos) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

const createTodoItem = (itemTitle, completed = false) => {
  const fragment = todoTemplate.content.cloneNode(true);
  const todoItem = fragment.querySelector('.todo-item');

  const titleElement = todoItem.querySelector('.item-title');
  const deleteBtn = todoItem.querySelector('.delete-btn');
  const checkbox = todoItem.querySelector('.item-checkbox');

  titleElement.textContent = itemTitle;
  checkbox.checked = completed;

  // 체크박스 상태 저장
  checkbox.addEventListener('change', () => {
    const todos = getTodos().map((todo) => {
      if (todo.title === itemTitle) {
        return { ...todo, completed: checkbox.checked };
      }
      return todo;
    });

    saveTodos(todos);
  });

  // 삭제 버튼
  deleteBtn.addEventListener('click', () => {
    todoItem.remove(); //화면에서 삭제

    const todos = getTodos().filter(
      (todo) => todo.title !== titleElement.textContent
    ); //filter를 사용해 데이터 제외하고 다시 저장

    saveTodos(todos);
  });

  return todoItem;
};

const addTodoItem = (itemTitle, completed = false) => {
  const todoItem = createTodoItem(itemTitle, completed);

  todoList.appendChild(todoItem);
  return todoItem; // <- 여기서 생성한 아이템을 리턴한다

};

const loadTodoItem = () => {
  getTodos().forEach((todo) =>
    addTodoItem(todo.title, todo.completed)
  );
}

const clearTodoInput = () => {
  todoInput.value = '';
};

const handleFormSubmit = (event) => {
  event.preventDefault(); 

  const inputValue = todoInput.value.trim();

  if (inputValue === '') return;

  saveTodoItem(addTodoItem(inputValue)); // <- 여기서 실행!
  clearTodoInput();
};

const initTodoApp = () => {
  todoForm.addEventListener('submit', handleFormSubmit);
  loadTodoItem();
  clearTodoInput(); 
}

document.addEventListener('DOMContentLoaded', initTodoApp);
