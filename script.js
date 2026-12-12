let tasks = [];

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const clearAllButton = document.querySelector("#clearAll");

// Save tasks in the browser
function saveTasks() {
  localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Load previously saved tasks
function loadTasks() {
  const savedTasks = localStorage.getItem("myTasks");

  if (savedTasks !== null) {
    try {
      const parsedTasks = JSON.parse(savedTasks);

      if (Array.isArray(parsedTasks)) {
        tasks = parsedTasks.filter(task =>
          task &&
          Number.isFinite(task.id) &&
          typeof task.text === "string" &&
          typeof task.completed === "boolean"
        );
      }
    } catch (error) {
      tasks = [];
    }
  }
}

// Display tasks on the page
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function(task) {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    const span = document.createElement("span");
    const deleteButton = document.createElement("button");

    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    span.textContent = task.text;
    span.classList.add("task-text");

    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-btn");
    deleteButton.type = "button";

    if (task.completed) {
      li.classList.add("completed");
    }

    // Mark a task as completed or pending
    checkbox.addEventListener("change", function() {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    // Delete one task
    deleteButton.addEventListener("click", function() {
      tasks = tasks.filter(function(item) {
        return item.id !== task.id;
      });

      saveTasks();
      renderTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  });

  // Count tasks that are not completed
  const remainingTasks = tasks.filter(function(task) {
    return !task.completed;
  }).length;

  taskCount.textContent = "Tasks remaining: " + remainingTasks;
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();
});

// Remove all tasks
clearAllButton.addEventListener("click", function() {
  if (tasks.length === 0) {
    alert("There are no tasks to clear.");
    return;
  }

  const confirmed = confirm("Delete all tasks?");

  if (confirmed) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
});

// Start the application
loadTasks();
renderTasks();
