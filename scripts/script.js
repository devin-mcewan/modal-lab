//Task Array
const tasks = [];
//Add Task Button
const addTaskButton = document.getElementById("add-task");
//Events for Add Task Button?
//DOM Elements
const titleInput = document.getElementById("task-title");
const descriptionInput = document.getElementById("task-description");
const priorityInput = document.getElementById("task-priority");
const taskList = document.getElementById("task-list");
const inProgressList = document.getElementById("in-progress");
const completedList = document.getElementById("completed");

addTaskButton.addEventListener("click", addTask);

//Creating a task from the input values and adding it to the task list
function addTask() {
  const title = titleInput.value;
  const description = descriptionInput.value;
  const priority = priorityInput.value;
  if (!title || !description || !priority) {
    alert("Please fill in all fields.");
    return;
  }
  const newTask = {
    id: Date.now(), // Unique ID based on timestamp - creates timestamp reference as well
    title: title,
    description: description,
    priority: priority,
    status: "created",
  };
  tasks.push(newTask);
  renderTasks();
  // Clear input fields after adding task
  titleInput.value = "";
  descriptionInput.value = "";
  priorityInput.value = "";
}

//Render tasks to the DOM
function renderTasks() {
  taskList.innerHTML = "";
  inProgressList.innerHTML = "";
  completedList.innerHTML = "";
  //   tasks.forEach((task) => {
  //     const li = document.createElement("li");
  //     li.innerHTML = `
  //       <div class="task-card">
  //         <h3>${task.title}</h3>
  //         <p>${task.description}</p>
  //         <p>Priority: ${task.priority}</p>
  //         <p>Status: ${task.status}</p>
  //         <button onclick="updateStatus(${task.id}, 'in-progress')">Start Task</button>
  //         <button onclick="updateStatus(${task.id}, 'completed')">Complete Task</button>
  //       </div>
  //     `;
  //     taskList.appendChild(li);
  //   });
  tasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.status === "created") {
      li.innerHTML = `
      <div class="task-card">
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <p>Priority: ${task.priority}</p>
        <p>Status: ${task.status}</p>
        <button onclick="updateStatus(${task.id}, 'in-progress')">Start Task</button>
        <button onclick="updateStatus(${task.id}, 'completed')">Complete Task</button>
      </div>
    `;

      taskList.appendChild(li);
    } else if (task.status === "in-progress") {
      li.innerHTML = `
      <div class="task-card">
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <p>Priority: ${task.priority}</p>
        <p>Status: ${task.status}</p>
        <button onclick="updateStatus(${task.id}, 'completed')">Complete Task</button>
      </div>
    `;
      inProgressList.appendChild(li);
    } else if (task.status === "completed") {
      li.innerHTML = `
      <div class="task-card">
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <p>Priority: ${task.priority}</p>
        <p>Status: ${task.status}</p>
    <p>Well done!</p>
      </div>
    `;
      completedList.appendChild(li);
    }
  });
}

function updateStatus(taskId, newStatus) {
  const task = tasks.find((t) => t.id === taskId);
  if (task) {
    task.status = newStatus;
    renderTasks();
  }
}
