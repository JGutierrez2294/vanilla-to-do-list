export class TaskStatsView {
  constructor(statsElement) {
    this.statsElement = statsElement;
  }

  render({ total, completed, active }) {
    this.statsElement.textContent = `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
  }
}