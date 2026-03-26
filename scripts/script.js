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
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="task-card">
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <p>Priority: ${task.priority}</p>
      </div>
    `;
    taskList.appendChild(li);
  });
}
