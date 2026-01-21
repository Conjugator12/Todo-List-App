let input = document.getElementById("task-input");
let add_Button = document.getElementById("addButton");
let list = document.getElementById("task-list");
let clearAll = document.getElementById("clearButton");
let taskCounter = document.getElementById("taskCounter");
let darkModeButton = document.getElementById("darkModeButton");

// Function to update task counter
const taskCount = () => {
  let totalTasks = document.querySelectorAll("#task-list li").length;
  let completedTasks = document.querySelectorAll("#task-list li.done").length;
  let remainingTasks = totalTasks - completedTasks;
  taskCounter.textContent = `Total Tasks: ${totalTasks} | Completed: ${completedTasks} | Remaining: ${remainingTasks}`;
};

// Save tasks to local storage
function saveTasks() {
  let tasks = [];
  document.querySelectorAll("#task-list li").forEach((li) => {
    tasks.push({
      text: li.firstChild.textContent,
      done: li.classList.contains("done"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from local storage
function loadTasks() {
  try {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    // Loop through each saved task and add it to the UI
    tasks.forEach((task) => {
      addTask(task.text, task.done);
    });
  } catch (error) {
    console.log("Error loading tasks from local storage:", error);
  }
}

// Add new task
function addTask(text, done = false) {
  let newItem = document.createElement("li");
  newItem.textContent = text;
  if (done) {
    newItem.classList.add("done");
  }

  // Add fade-in effect
  newItem.classList.add("fade-in");

  // Toggle done class on click
  newItem.addEventListener("click", () => {
    newItem.classList.toggle("done");
    saveTasks();
    taskCount();
  });

  // Delete button
  let deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.style.marginLeft = "10px";
  deleteButton.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent triggering the li click event
    newItem.classList.add("fade-out");
    newItem.addEventListener("animationend", () => {
      newItem.remove();
      saveTasks();
      taskCount();
    });
  });

  newItem.appendChild(deleteButton);
  list.appendChild(newItem);
  saveTasks();
  taskCount();
}

// Add task when add button clicked
add_Button.addEventListener("click", () => {
  let taskText = input.value.trim();
  if (taskText !== "") {
    addTask(taskText);
    input.value = "";
  }
});

// Clear all tasks
clearAll.addEventListener("click", () => {
  list.innerHTML = "";
  saveTasks();
  taskCount();
});

// Dark mode toggle
darkModeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
});

// Load dark mode preference
function themeLoader() {
  let darkMode = localStorage.getItem("darkMode");
  if (darkMode === "enabled") {
    document.body.classList.add("dark-mode");
  }
}

// Initialize
themeLoader();
loadTasks();
taskCount();
