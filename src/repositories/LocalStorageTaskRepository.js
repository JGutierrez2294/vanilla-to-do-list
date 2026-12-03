import { TaskStorage } from './TaskStorage.js';
import { Task } from '../models/Task.js';

export class LocalStorageTaskRepository extends TaskStorage {
  constructor(storageKey = 'tasks') {
    super();
    this.storageKey = storageKey;
  }

  load() {
    try {
      const rawData = localStorage.getItem(this.storageKey);
      if (!rawData) return [];

      const parsed = JSON.parse(rawData);
      if (!Array.isArray(parsed)) return [];

      return parsed
        .filter((item) => item && typeof item.text === 'string' && item.text.trim() !== '')
        .map((item) => new Task(item));
    } catch (error) {
      console.error('Error al leer las tareas desde localStorage:', error);
      return [];
    }
  }

  save(tasks) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error al guardar las tareas en localStorage:', error);
      throw new Error('No se pudieron guardar los cambios en el almacenamiento local');
    }
  }
}