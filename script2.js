document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("in");
  const btn = document.getElementById("clk");
  const list = document.getElementById("listt");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => render(task));
  btn.addEventListener("click", () => {
    const textvalue = input.value.trim();
    if (textvalue === "") return;
    const newTask = {
      id: Date.now(),
      Data: textvalue,
      completed: false,
    };
    tasks.push(newTask);
    saveT();
    render(newTask);
    input.value = "";
    console.log(tasks);
  });
  function render(task) {
    const li = document.createElement("li");
    li.innerHTML = `<span>${task.Data}</span>
    <button>Delete</button>
    `;
    list.appendChild(li);
    list.addEventListener("click", (e) => {
      if (e.target !== "button") {
        task.completed = !task.completed;
        saveT();
      }
    });
    li.querySelector("button").addEventListener("click", () => {
      li.remove();
      saveT();
    });
  }
  function saveT() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
