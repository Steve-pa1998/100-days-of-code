// DOM elements
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const todosList = document.getElementById("todos-list");
const filters = document.querySelectorAll(".filter");
const itemsLeft = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const emptyState = document.querySelector(".empty-state");
const dateEl = document.getElementById("date");

// State
let todos = [];
let currentFilter = "all";

// Event listeners
addTaskBtn.addEventListener("click", () => {
    addTodo(taskInput.value);
});

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTodo(taskInput.value);
});

clearCompletedBtn.addEventListener("click", clearCompleted);

// Filters
filters.forEach((filter) => {
    filter.addEventListener("click", function () {
        setActiveFilter(this.getAttribute("data-filter"));
    });
});

// Load on page load
window.addEventListener("DOMContentLoaded", function () {
    loadTodos();
    setDate();
});

// --- Functions ---

function setDate() {
    const today = new Date();
    const options = { weekday: "long", month: "short", day: "numeric" };
    dateEl.textContent = today.toLocaleDateString("en-US", options);
}

function addTodo(text) {
    if (text.trim() === "") return;

    const todo = {
        id: Date.now(),
        text,
        completed: false
    };

    todos.push(todo);
    saveTodos();
    renderTodos();
    updateItemsCount();
    checkEmptyState();

    taskInput.value = "";
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
    const stored = localStorage.getItem("todos");
    if (stored) {
        todos = JSON.parse(stored);
    }
    renderTodos();
    updateItemsCount();
    checkEmptyState();
}

function renderTodos() {
    todosList.innerHTML = "";
    const filteredTodos = filterTodos(currentFilter);

    filteredTodos.forEach((todo) => {
        const todoItem = document.createElement("li");
        todoItem.classList.add("todo-item");
        if (todo.completed) todoItem.classList.add("completed");

        // Checkbox
        const checkboxContainer = document.createElement("label");
        checkboxContainer.classList.add("checkbox-container");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("todo-checkbox");
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", () => toggleTodo(todo.id));

        const checkmark = document.createElement("span");
        checkmark.classList.add("checkmark");

        checkboxContainer.appendChild(checkbox);
        checkboxContainer.appendChild(checkmark);

        // Text
        const todoText = document.createElement("span");
        todoText.classList.add("todo-item-text");
        todoText.textContent = todo.text;

        // Delete
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

        // Assemble
        todoItem.appendChild(checkboxContainer);
        todoItem.appendChild(todoText);
        todoItem.appendChild(deleteBtn);
        todosList.appendChild(todoItem);
    });
}

function filterTodos(filter) {
    switch (filter) {
        case "active":
            return todos.filter((todo) => todo.completed === false);
        case "completed":
            return todos.filter((todo) => todo.completed === true);
        default:
            return todos;
    }
}

function toggleTodo(id) {
    todos = todos.map((todo) => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });
    saveTodos();
    renderTodos();
    updateItemsCount();
    checkEmptyState();
}

function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    saveTodos();
    renderTodos();
    updateItemsCount();
    checkEmptyState();
}

function clearCompleted() {
    todos = todos.filter((todo) => todo.completed === false);
    saveTodos();
    renderTodos();
    updateItemsCount();
    checkEmptyState();
}

function updateItemsCount() {
    const uncompleted = todos.filter((todo) => todo.completed === false);
    itemsLeft.textContent = `${uncompleted.length} item${uncompleted.length !== 1 ? "s" : ""} left`;
}

function checkEmptyState() {
    const filteredTodos = filterTodos(currentFilter);
    if (filteredTodos.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }
}

function setActiveFilter(filter) {
    currentFilter = filter;
    filters.forEach((item) => {
        if (item.getAttribute("data-filter") === filter) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
    renderTodos();
    checkEmptyState();
}   
