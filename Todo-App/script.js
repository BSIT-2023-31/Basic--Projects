const btn = document.querySelector("button");
const input = document.querySelector("input");
const dataDiv = document.querySelector(".data-area");
btn.addEventListener("click", function () {
  const task = input.value;
  console.log(task);

  // Create a container for the task and its button
  const taskContainer = document.createElement("div");

  // Create task text
  const newTask = document.createElement("p");
  newTask.textContent = task;

  // Create remove button
  const btn1 = document.createElement("button");
  btn1.textContent = "Remove";

  // Add click event to remove the task
  btn1.addEventListener("click", function () {
    dataDiv.removeChild(taskContainer);
  });

  // Add task and button to the container
  taskContainer.appendChild(newTask);
  taskContainer.appendChild(btn1);

  // Add the container to the dataDiv
  dataDiv.appendChild(taskContainer);

  // Clear the input field
  input.value = "";
});
