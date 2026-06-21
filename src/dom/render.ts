import type { Task, TaskStats } from '../types/task'

export const renderStats = (stats: TaskStats): void => {
  const statsElement = document.querySelector<HTMLDivElement>('#stats')

  if (!statsElement) {
    return
  }

  const statsSummary = Object.entries(stats)
    .map(([label, value]: [string, number]) => `${label}: ${value}`)
    .join(' | ')

  statsElement.textContent = `Summary -> ${statsSummary}`
}

export const renderTasks = (tasks: Task[]): void => {
  const listElement = document.querySelector<HTMLUListElement>('#task-list')

  if (!listElement) {
    return
  }

  if (tasks.length === 0) {
    listElement.innerHTML = '<li class="empty-state">No tasks yet. Add your first task.</li>'
    return
  }

  listElement.innerHTML = tasks
    .map((task: Task): string => {
      const { id, title, status } = task

      return `
        <li class="task-item ${status === 'done' ? 'is-done' : ''}">
          <h2 class="task-title">${title}</h2>
          <div class="task-actions">
            <button class="secondary" data-action="toggle" data-task-id="${id}">
              Mark as ${status === 'todo' ? 'done' : 'todo'}
            </button>
            <button class="secondary" data-action="remove" data-task-id="${id}">Remove</button>
          </div>
        </li>
      `
    })
    .join('')
}
