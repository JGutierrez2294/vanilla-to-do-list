import { Task } from '../models/Task.js';
import { applyTaskFilter } from '../strategies/taskFilters.js';

export class TaskService {
  constructor(storage) {
    this.storage = storage;
    this.tasks = this.storage.load();
    this.nextId = this.#calculateNextId();
  }

  #calculateNextId() {
    if (this.tasks.length === 0) return 1;
    return Math.max(...this.tasks.map((task) => task.id)) + 1;
  }

  getTasks(filter = 'all') {
    return applyTaskFilter(this.tasks, filter);
  }

  addTask(text) {
    const newTask = new Task({ id: this.nextId, text });
    this.nextId += 1;
    this.tasks.push(newTask);
    this.storage.save(this.tasks);
    return newTask;
  }

  toggleTask(id) {
    const targetTask = this.tasks.find((task) => task.id === id);
    if (!targetTask) return;

    targetTask.toggle();
    this.storage.save(this.tasks);
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.storage.save(this.tasks);
  }

  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((task) => task.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }
}