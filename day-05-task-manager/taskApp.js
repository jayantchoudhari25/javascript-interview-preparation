import { loadTasks, saveTasks } from "./taskStorage.js";

//Appplication State

let tasks = loadTasks();

// Data Operations

function addTask(taskTitle) {
  const title = taskTitle.trim();
  if (!title) {
    return false;
  }
  const newTask = {
    id: crypto.randomUUID(),
    title: title,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks = [...tasks, newTask];
  saveTasks(tasks);
  return true;
}

function completeTask(taskId) {
  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  saveTasks(tasks);
}

function deletTask(taskId) {
  tasks = tasks.filter((task) => {
    return task.id !== taskId;
  });
  saveTasks(tasks);
}

// DOM ELEMENT SELECTION

const taskForm = document.querySelector("#taskForm");

const taskInput = document.querySelector("#taskInput");

const totalTasks = document.querySelector("#totalTasks");

const completedTasks = document.querySelector("#completedTasks");

const pendingTasks = document.querySelector("#pendingTasks");

const emptyMessage = document.querySelector("#emptyMessage");

// 4. RENDERING FUNCTIONS

function updateSummary() {
  const total = tasks.length;

  const completed = tasks.filter((task) => {
    return task.completed;
  }).length;

  const pending = total - completed;

  totalTasks.textContent = total;
  completedTasks.textContent = completed;
  pendingTasks.textContent = pending;
}

function renderTasks() {
  taskList.replaceChildren();

  emptyMessage.hidden = tasks.length > 0;

  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    const listItem = document.createElement("li");

    listItem.className = "task-item";

    listItem.dataset.taskId = task.id;

    if (task.completed) {
      listItem.classList.add("completed");
    }

    const taskText = document.createElement("span");

    taskText.className = "task-text";

    // Safe text rendering
    taskText.textContent = task.title;

    const actions = document.createElement("div");

    actions.className = "task-actions";

    const completeButton = document.createElement("button");

    completeButton.type = "button";

    completeButton.className = "complete-btn";

    completeButton.dataset.action = "complete";

    completeButton.textContent = task.completed ? "Undo" : "Complete";

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.className = "delete-btn";

    deleteButton.dataset.action = "delete";

    deleteButton.textContent = "Delete";

    actions.append(completeButton, deleteButton);

    listItem.append(taskText, actions);

    fragment.appendChild(listItem);
  });

  taskList.appendChild(fragment);

  updateSummary();
}

// Add task
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskTitle = taskInput.value;

  const isAdded = addTask(taskTitle);

  if (!isAdded) {
    taskInput.focus();
    return;
  }

  taskInput.value = "";

  renderTasks(); // Display the updated task list

  taskInput.focus(); // Move cursor back to input field
});

// Event delegation for complete/delete
taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || !taskList.contains(button)) {
    return;
  }

  const listItem = button.closest(".task-item");
  console.log(listItem);

  const taskId = listItem?.dataset.taskId;
  console.log(taskId);

  if (!taskId) {
    return;
  }

  const action = button.dataset.action;
  console.log(action);

  if (action === "complete") {
    completeTask(taskId);
  } else if (action === "delete") {
    deletTask(taskId);
  }

  renderTasks();
});

// 6. INITIAL APPLICATION RENDER

renderTasks();
