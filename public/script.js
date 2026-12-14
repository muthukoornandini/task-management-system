
const API_URL = "/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskContainer = document.getElementById("taskContainer");

// Display all tasks
async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        taskContainer.innerHTML = "";

        if (!data.tasks || data.tasks.length === 0) {
            taskContainer.innerHTML = "<p>No tasks available.</p>";
            return;
        }

        data.tasks.forEach(task => {
            const card = document.createElement("div");
            card.className = "task-card";

            const title = document.createElement("h3");
            title.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "";

            const status = document.createElement("p");
            status.textContent = "Status: " + task.status;

            const priority = document.createElement("p");
            priority.textContent = "Priority: " + task.priority;

            const completeButton = document.createElement("button");
            completeButton.textContent = "Complete";
            completeButton.onclick = () => updateTask(task._id);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.onclick = () => deleteTask(task._id);

            card.append(title, description, status, priority,
                completeButton, deleteButton);

            taskContainer.appendChild(card);
        });

    } catch (error) {
        taskContainer.textContent = "Unable to load tasks.";
        console.error(error);
    }
}

// Add a new task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const task = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        status: document.getElementById("status").value,
        priority: document.getElementById("priority").value
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            throw new Error("Task creation failed");
        }

        taskForm.reset();
        loadTasks();
        alert("Task added successfully!");

    } catch (error) {
        alert(error.message);
    }
});

// Update task status
async function updateTask(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Completed" })
    });

    if (response.ok) {
        loadTasks();
        alert("Task updated successfully!");
    } else {
        alert("Unable to update task.");
    }
}

// Delete task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        loadTasks();
        alert("Task deleted successfully!");
    } else {
        alert("Unable to delete task.");
    }
}

// Load tasks when website opens
loadTasks();
