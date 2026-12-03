export class TaskFilterView {
  constructor(filterButtons) {
    this.filterButtons = Array.from(filterButtons);
  }

  bindFilterChange(onFilterChange) {
    this.filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedFilter = button.dataset.filter ?? 'all';
        onFilterChange(selectedFilter);
      });
    });
  }

  setActiveFilter(activeFilter) {
    this.filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === activeFilter;
      button.classList.toggle('active', isActive);
    });
  }
}