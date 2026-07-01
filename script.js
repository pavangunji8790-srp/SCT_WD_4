/* ==========================================
   To-Do Web Application
   SkillCraft Technology Internship
==========================================*/

// ==========================================
// Load Tasks from Local Storage
// ==========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// ==========================================
// Select HTML Elements
// ==========================================

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskPriority = document.getElementById("taskPriority");

const addTaskBtn = document.getElementById("addTaskBtn");

const searchInput = document.getElementById("searchInput");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const filterButtons =
document.querySelectorAll(".filter-btn");

// ==========================================
// Set Minimum Date
// ==========================================

taskDate.min =
new Date().toISOString().split("T")[0];

// ==========================================
// Event Listeners
// ==========================================

// Add Task Button

addTaskBtn.addEventListener("click", addTask);

// Press Enter to Add Task

taskInput.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        addTask();

    }

});

// Search Tasks

searchInput.addEventListener("input", function(){

    displayTasks();

});

// Filter Buttons

filterButtons.forEach(function(button){

    button.addEventListener("click", function(){

        filterButtons.forEach(function(btn){

            btn.classList.remove("active");

        });

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        displayTasks();

    });

});

// ==========================================
// Save Tasks
// ==========================================

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}
// ==========================================
// Add New Task
// ==========================================

function addTask(){

    const text = taskInput.value.trim();

    if(text === ""){

        alert("Please enter a task.");

        taskInput.focus();

        return;

    }

    const task = {

        id: Date.now(),

        text: text,

        dueDate: taskDate.value,

        dueTime: taskTime.value,

        priority: taskPriority.value,

        completed: false

    };

    tasks.unshift(task);

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
    taskPriority.value = "Medium";

    taskInput.focus();

    displayTasks();

}

// ==========================================
// Display Tasks
// ==========================================

function displayTasks(){

    taskList.innerHTML = "";

    const searchText =
    searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(function(task){

        const searchMatch =
        task.text.toLowerCase().includes(searchText);

        let filterMatch = true;

        if(currentFilter === "pending"){

            filterMatch = !task.completed;

        }

        else if(currentFilter === "completed"){

            filterMatch = task.completed;

        }

        return searchMatch && filterMatch;

    });

    if(filteredTasks.length === 0){

        taskList.innerHTML = `

        <li style="
            text-align:center;
            padding:30px;
            color:#64748b;
            list-style:none;
            font-size:16px;
        ">

            No tasks found.

        </li>

        `;

        updateCounters();

        return;

    }

    filteredTasks.forEach(function(task){

        const li = document.createElement("li");

        li.className = "task-item";

        li.innerHTML = `

        <div class="task-content">

            <div class="task-details">

                <h3 class="${task.completed ? "completed" : ""}">

                    ${task.text}

                </h3>

                <p>

                    📅 <strong>Date:</strong>
                    ${task.dueDate || "Not Set"}

                </p>

                <p>

                    ⏰ <strong>Time:</strong>
                    ${task.dueTime || "Not Set"}

                </p>

                <p>

                    ⭐ <strong>Priority:</strong>

                    <span class="${task.priority.toLowerCase()}">

                        ${task.priority}

                    </span>

                </p>

            </div>

            <div class="task-buttons">

                <button
                    onclick="toggleComplete(${task.id})">

                    ${task.completed ? "Undo" : "Complete"}

                </button>

                <button
                    onclick="editTask(${task.id})">

                    Edit

                </button>

                <button
                    onclick="deleteTask(${task.id})">

                    Delete

                </button>

            </div>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateCounters();

}
// ==========================================
// Complete / Undo Task
// ==========================================

function toggleComplete(id){

    const task = tasks.find(task => task.id === id);

    if(task){

        task.completed = !task.completed;

        saveTasks();

        displayTasks();

    }

}

// ==========================================
// Edit Task
// ==========================================

function editTask(id){

    const task = tasks.find(task => task.id === id);

    if(!task) return;

    taskInput.value = task.text;
    taskDate.value = task.dueDate;
    taskTime.value = task.dueTime;
    taskPriority.value = task.priority;

    tasks = tasks.filter(item => item.id !== id);

    saveTasks();

    displayTasks();

    taskInput.focus();

}

// ==========================================
// Delete Task
// ==========================================

function deleteTask(id){

    const confirmDelete = confirm(
        "Delete this task?"
    );

    if(!confirmDelete){

        return;

    }

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    displayTasks();

}

// ==========================================
// Update Statistics
// ==========================================

function updateCounters(){

    totalTasks.textContent = tasks.length;

    const completedCount =
    tasks.filter(task => task.completed).length;

    completedTasks.textContent =
    completedCount;

    pendingTasks.textContent =
    tasks.length - completedCount;

}

// ==========================================
// Initial Load
// ==========================================

displayTasks();