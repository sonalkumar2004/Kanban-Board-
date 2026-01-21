let boardData = JSON.parse(localStorage.getItem("kanbanBoard")) || {
  todo: [],
  doing: [],
  done: []
};

const lists = {
  todo: document.getElementById("todo"),
  doing: document.getElementById("doing"),
  done: document.getElementById("done")
};

function saveBoard() {
  localStorage.setItem("kanbanBoard", JSON.stringify(boardData));
}

function renderBoard() {
  Object.keys(lists).forEach(status => {
    lists[status].innerHTML = "";

    boardData[status].forEach((taskText, index) => {
      const task = document.createElement("div");
      task.className = "task";
      task.draggable = true;
      task.textContent = taskText;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "×";
      deleteBtn.onclick = () => {
        boardData[status].splice(index, 1);
        saveBoard();
        renderBoard();
      };

      task.appendChild(deleteBtn);

      task.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", JSON.stringify({ status, index }));
      });

      lists[status].appendChild(task);
    });
  });
}

/* Add Task */
function addTask(status) {
  const text = prompt("Enter task");
  if (!text) return;

  boardData[status].push(text);
  saveBoard();
  renderBoard();
}

/* Drag & Drop */
Object.values(lists).forEach(list => {
  list.addEventListener("dragover", e => {
    e.preventDefault();
    list.classList.add("drag-over");
  });

  list.addEventListener("dragleave", () => {
    list.classList.remove("drag-over");
  });

  list.addEventListener("drop", e => {
    e.preventDefault();
    list.classList.remove("drag-over");

    const { status, index } = JSON.parse(e.dataTransfer.getData("text/plain"));
    const task = boardData[status][index];

    boardData[status].splice(index, 1);
    list.id && boardData[list.id].push(task);

    saveBoard();
    renderBoard();
  });
});

renderBoard();
