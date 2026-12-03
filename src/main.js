import './styles/style.css'
import { LocalStorageTaskRepository } from './repositories/LocalStorageTaskRepository.js';
import { TaskService } from './services/TaskService.js';
import { TaskListView } from './ui/TaskListView.js';
import { TaskStatsView } from './ui/TaskStatsView.js';
import { TaskFilterView } from './ui/TaskFilterView.js';
import { TaskController } from './controllers/TaskController.js';

document.addEventListener('DOMContentLoaded', () => {
  const storage = new LocalStorageTaskRepository('tasks');
  const taskService = new TaskService(storage);

  const listView = new TaskListView(document.getElementById('taskList'));
  const statsView = new TaskStatsView(document.getElementById('stats'));
  const filterView = new TaskFilterView(document.querySelectorAll('.filter-btn'));

  const controller = new TaskController({
    taskService,
    listView,
    statsView,
    filterView,
    inputElement: document.getElementById('taskInput'),
    addButton: document.getElementById('addBtn'),
  });

  controller.init();
});
