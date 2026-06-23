let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let dueDate = document.getElementById("dueDate").value;
  let priority = document.getElementById("priority").value;
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let task = {
    text: taskText,
    dueDate: dueDate,
    priority: priority,
    completed: false
  };

  if (editIndex === null) {
    tasks.push(task);
  } else {
    task.completed = tasks[editIndex].completed;
    tasks[editIndex] = task;
    editIndex = null;
    document.getElementById("addButton").innerText = "Add Task";
  }

  saveTasks();
  displayTasks();

  taskInput.value = "";
  document.getElementById("dueDate").value = "";
  document.getElementById("priority").value = "Medium";
}

function displayTasks() {
  let taskList = document.getElementById("taskList");
  let totalTasks = document.getElementById("totalTasks");
  let completedTasks = document.getElementById("completedTasks");
  let filterValue = document.getElementById("filterTasks").value;

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(function(task) {
    if (filterValue === "completed") {
      return task.completed;
    }

    if (filterValue === "pending") {
      return !task.completed;
    }

    return true;
  });

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `<li class="empty-message">No tasks found</li>`;
  }

  filteredTasks.forEach(function(task) {
    let originalIndex = tasks.indexOf(task);

    let completedClass = task.completed ? "completed" : "";
    let priorityClass = "priority-" + task.priority.toLowerCase();

    let dueDateText = task.dueDate ? "Due: " + task.dueDate : "No due date";

    taskList.innerHTML += `
      <li class="task-item">
        <div class="task-left">
          <input
            type="checkbox"
            ${task.completed ? "checked" : ""}
            onchange="toggleTask(${originalIndex})"
          >

          <div class="task-details">
            <span class="task-name ${completedClass}">${task.text}</span>
            <span class="task-extra">${dueDateText}</span>
            <span class="${priorityClass}">${task.priority} Priority</span>
          </div>
        </div>

        <div class="task-buttons">
          <button class="edit-btn" onclick="editTask(${originalIndex})">Edit</button>
          <button class="delete-btn" onclick="deleteTask(${originalIndex})">Delete</button>
        </div>
      </li>
    `;
  });

  let completedCount = tasks.filter(function(task) {
    return task.completed;
  }).length;

  totalTasks.innerText = "Total Tasks: " + tasks.length;
  completedTasks.innerText = "Completed: " + completedCount;
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

function editTask(index) {
  let task = tasks[index];

  document.getElementById("taskInput").value = task.text;
  document.getElementById("dueDate").value = task.dueDate;
  document.getElementById("priority").value = task.priority;

  editIndex = index;

  document.getElementById("addButton").innerText = "Update Task";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

function clearAllTasks() {
  if (tasks.length === 0) {
    alert("There are no tasks to clear");
    return;
  }

  let confirmClear = confirm("Do you want to delete all tasks?");

  if (confirmClear) {
    tasks = [];
    saveTasks();
    displayTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

document.getElementById("taskInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

displayTasks();