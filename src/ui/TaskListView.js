export class TaskListView {
  constructor(containerElement) {
    this.container = containerElement;
  }

  bindActions({ onToggle, onDelete }) {
    this.container.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      const taskId = Number(target.dataset.id);
      if (Number.isNaN(taskId)) return;

      if (target.classList.contains('complete-btn')) {
        onToggle(taskId);
      } else if (target.classList.contains('delete-btn')) {
        onDelete(taskId);
      }
    });
  }

  render(tasks) {
    this.container.innerHTML = '';

    if (tasks.length === 0) {
      const emptyMessage = document.createElement('p');
      emptyMessage.className = 'empty-message';
      emptyMessage.textContent = 'No hay tareas para mostrar';
      this.container.appendChild(emptyMessage);
      return;
    }

    const fragment = document.createDocumentFragment();
    tasks.forEach((task) => fragment.appendChild(this.#createTaskElement(task)));
    this.container.appendChild(fragment);
  }

  #createTaskElement(task) {
    const taskDiv = document.createElement('div');
    taskDiv.className = task.completed ? 'task-item completed' : 'task-item';

    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;

    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'task-buttons';

    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.dataset.id = String(task.id);
    completeBtn.textContent = task.completed ? 'Reactivar' : 'Completar';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.dataset.id = String(task.id);
    deleteBtn.textContent = 'Eliminar';

    buttonsDiv.append(completeBtn, deleteBtn);
    taskDiv.append(textSpan, buttonsDiv);

    return taskDiv;
  }
}