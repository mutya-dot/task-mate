const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
dueDate.min = new Date().toLocaleDateString("en-CA");

const sampleTasks = [
    {
        id: 1,
        name: "Finish SAD documentation",
        date: "2026-12-15",
        completed: false
    },
    {
        id: 2,
        name: "Complete programming activity",
        date: "2026-12-12",
        completed: true
    },
    {
        id: 3,
        name: "Review for SAD final exam",
        date: "2026-12-16",
        completed: false
    }
];

let tasks = JSON.parse(localStorage.getItem("tasks"));

if (tasks === null) {
    tasks = sampleTasks;
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function updateDashboard() {
    const total = tasks.length;

    const pending = tasks.filter(task =>
        !task.completed
    ).length;

    const completed = tasks.filter(task =>
        task.completed
    ).length;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("completedTasks").textContent = completed;
}
function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-message">No tasks yet. Add your first task!</p>';
    }

    tasks.forEach(task => {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("done");
        }

        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const details = document.createElement("div");
        details.className = "task-details";

        const name = document.createElement("span");
        name.className = "task-name";
        name.textContent = task.name;

        const date = document.createElement("p");
        date.textContent = "Due: " + task.date;

        const status = document.createElement("p");
        status.textContent = task.completed ? "Status: Completed" : "Status: Pending";
        status.style.color = task.completed ? "#35aa78" : "#e6a23c";

        details.append(name, date, status);

        taskInfo.append(checkbox, details);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            displayTasks();
        });

        taskItem.append(taskInfo, deleteButton);
        taskList.appendChild(taskItem);
    });

    updateDashboard();
}

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const newTask = {
        id: Date.now(),
        name: taskInput.value.trim(),
        date: dueDate.value,
        completed: false
    };

    if (!newTask.name || !newTask.date) return;

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskForm.reset();
});

displayTasks();
