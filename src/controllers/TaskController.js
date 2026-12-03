export class TaskController {
  constructor({ taskService, listView, statsView, filterView, inputElement, addButton }) {
    this.taskService = taskService;
    this.listView = listView;
    this.statsView = statsView;
    this.filterView = filterView;
    this.inputElement = inputElement;
    this.addButton = addButton;
    this.currentFilter = 'all';
  }

  init() {
    this.#bindEvents();
    this.refreshView();
  }

  #bindEvents() {
    this.addButton.addEventListener('click', () => this.#handleAddTask());

    this.inputElement.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        this.#handleAddTask();
      }
    });

    this.listView.bindActions({
      onToggle: (id) => this.#handleToggleTask(id),
      onDelete: (id) => this.#handleDeleteTask(id),
    });

    this.filterView.bindFilterChange((filter) => this.#handleFilterChange(filter));
  }

  #handleAddTask() {
    try {
      this.taskService.addTask(this.inputElement.value);
      this.inputElement.value = '';
      this.refreshView();
    } catch (error) {
      alert(error.message);
    }
  }

  #handleToggleTask(id) {
    this.taskService.toggleTask(id);
    this.refreshView();
  }

  #handleDeleteTask(id) {
    this.taskService.deleteTask(id);
    this.refreshView();
  }

  #handleFilterChange(filter) {
    this.currentFilter = filter;
    this.filterView.setActiveFilter(filter);
    this.refreshView();
  }

  refreshView() {
    const visibleTasks = this.taskService.getTasks(this.currentFilter);
    this.listView.render(visibleTasks);
    this.statsView.render(this.taskService.getStats());
  }
}
