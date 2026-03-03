const ulRef = document.querySelector("ul");
const taskInputRef = document.getElementById("taskInput");

function addTask() {
  const li = document.createElement("li");

  const content = document.createElement("span");
  let taskText = taskInputRef.value.trim();
  if (taskText === "") {
    alert("Task cannot be empty!");
    return;
  } else {
    taskText = taskText[0].toUpperCase() + taskText.slice(1);
    taskText = taskText.endsWith(".") ? taskText : taskText + ".";
    content.innerText = taskText;
  }
  content.classList.add("content");

  const buttonSpan = document.createElement("span");
  buttonSpan.classList.add("btn");

  const buttonCompleted = document.createElement("button");
  buttonCompleted.innerHTML = '<i class="fa-solid fa-check"></i>';
  buttonCompleted.classList.add("btn-completed");

  const buttonDelete = document.createElement("button");
  buttonDelete.innerHTML = '<i class="fa-solid fa-minus"></i>';
  buttonDelete.classList.add("btn-delete");

  li.appendChild(content);
  buttonSpan.appendChild(buttonCompleted);
  buttonSpan.appendChild(buttonDelete);
  li.appendChild(buttonSpan);

  ulRef.appendChild(li);
  //   ulRef.scrollTop = ulRef.scrollHeight;
  ulRef.scrollTo({
    top: ulRef.scrollHeight,
    behavior: "smooth",
  });

  taskInputRef.value = "";
}

const taskList = document.getElementById("taskList");

taskList.addEventListener("click", function (e) {
  // Completed button
  if (e.target.closest(".btn-completed")) {
    const li = e.target.closest("li");
    li.classList.toggle("completed");
  }

  // Delete button
  if (e.target.closest(".btn-delete")) {
    const li = e.target.closest("li");
    li.remove();
  }
});
