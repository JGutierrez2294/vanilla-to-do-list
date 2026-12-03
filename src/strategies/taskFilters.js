export const TASK_FILTERS = Object.freeze({
  all: () => true,
  active: (task) => !task.completed,
  completed: (task) => task.completed,
});

export function applyTaskFilter(tasks, filterKey = 'all') {
  const predicate = TASK_FILTERS[filterKey] ?? TASK_FILTERS.all;
  return tasks.filter(predicate);
}