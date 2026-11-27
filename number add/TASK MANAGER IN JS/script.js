console.log("connected")
  function append() {
    const input = document.querySelector(".task-enter");
    const taskText = input.value.trim();
    if (taskText === "") return;
    const taskContainer = document.getElementById("display-text");
    const taskNumber = taskContainer.children.length + 1;
    const paragraph = document.createElement("p");
    paragraph.textContent = `${taskNumber}.${taskText.toUpperCase()} `;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    paragraph.appendChild(checkbox);
    taskContainer.appendChild(paragraph);
    input.value = "";
  }