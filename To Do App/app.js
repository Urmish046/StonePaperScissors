
const addBtn = document.getElementById("addTaskBtn");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.className = "task";
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="deleteBtn">✖</button>
    `;

    // Toggle completed on click
    li.querySelector("span").addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    // Delete button
    li.querySelector(".deleteBtn").addEventListener("click", () => {
        li.remove();
    });

    list.appendChild(li);
    input.value = "";
}
