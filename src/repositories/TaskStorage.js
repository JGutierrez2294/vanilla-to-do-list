export class TaskStorage {
  load() {
    throw new Error('El método load() debe ser implementado por una subclase');
  }

  save(_tasks) {
    throw new Error('El método save() debe ser implementado por una subclase');
  }
}