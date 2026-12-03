export class Task {
  constructor({ id, text, completed = false, createdAt = new Date().toISOString() }) {
    const cleanText = typeof text === 'string' ? text.trim() : '';

    if (!cleanText) {
      throw new Error('Por favor escribe una tarea');
    }

    this.id = id;
    this.text = cleanText;
    this.completed = Boolean(completed);
    this.createdAt = createdAt;
  }

  toggle() {
    this.completed = !this.completed;
  }
}