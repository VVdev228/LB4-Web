const selectors = {
  form: document.getElementById("todoForm"),
  input: document.getElementById("taskInput"),
  list: document.getElementById("tasksList"),
  emptyState: document.getElementById("emptyState"),
};

const createId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const state = {
  // Початкові задачі для прикладу зі зразка.
  tasks: [
    { id: "task-1", text: "Task 1", deleted: false },
    { id: "task-2", text: "Task 2", deleted: false },
    { id: "task-3", text: "Task 3", deleted: true },
  ],
};

const renderTasks = () => {
  const { list, emptyState } = selectors;
  list.innerHTML = "";

  state.tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "todo-item";
    if (task.deleted) {
      item.classList.add("todo-item--deleted");
    }

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "todo-remove";
    remove.textContent = "X";
    remove.disabled = task.deleted;

    if (!task.deleted) {
      remove.setAttribute("aria-label", `Видалити задачу «${task.text}»`);
      remove.addEventListener("click", () => deleteTask(task.id));
    } else {
      remove.setAttribute("aria-hidden", "true");
    }

    item.append(text, remove);
    list.appendChild(item);
  });

  emptyState.hidden = state.tasks.length > 0;
};

const addTask = () => {
  const description = selectors.input.value.trim();
  if (!description) {
    return;
  }

  state.tasks.unshift({
    id: createId(),
    text: description,
    deleted: false,
  });

  selectors.input.value = "";
  selectors.input.focus();
  renderTasks();
};

const deleteTask = (taskId) => {
  const index = state.tasks.findIndex((task) => task.id === taskId);
  if (index === -1) {
    return;
  }

  const [task] = state.tasks.splice(index, 1);
  if (task.deleted) {
    state.tasks.push(task);
    renderTasks();
    return;
  }

  task.deleted = true;
  state.tasks.push(task);
  renderTasks();
};

selectors.form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask();
});

selectors.input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addTask();
  }
});

renderTasks();
