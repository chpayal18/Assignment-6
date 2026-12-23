
let total = 0;
let completed = 0;

function addTask() {

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.innerText = task;
    span.className = "task-text";

    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            li.classList.add("completed-task");
        }
        else {
            li.classList.remove("completed-task");
        }

        updateCounts();
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCounts();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

    updateCounts();
}

function updateCounts() {

    let tasks = document.querySelectorAll("#taskList li");

    total = tasks.length;

    completed = document.querySelectorAll(
        "#taskList li input[type='checkbox']:checked"
    ).length;

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;
}
