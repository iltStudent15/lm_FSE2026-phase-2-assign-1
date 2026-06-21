import './style.css'
import { bindEvents } from './dom/events'
import { renderStats, renderTasks } from './dom/render'
import type { Task } from './types/task'
import {
  buildTask,
  getTaskStats,
  parseTaskTitle,
  removeTaskById,
  toggleTaskStatus,
} from './utils/task-utils'

const appElement = document.querySelector<HTMLDivElement>('#app')

if (!appElement) {
  throw new Error('App root not found.')
}

appElement.innerHTML = `
  <main class="container">
    <h1>Task Tracker</h1>
    <p class="subtitle">A beginner-friendly TypeScript + Vite app for assignment rubric coverage.</p>

    <form id="task-form" class="task-form">
      <label>
        Task
        <input id="task-title" name="title" type="text" placeholder="Example: Review TypeScript notes" />
      </label>
      <button type="submit">Add Task</button>
    </form>

    <p id="error-message" class="error-message" aria-live="polite"></p>

    <section class="controls">
      <div id="stats" class="stats"></div>
    </section>

    <ul id="task-list" class="task-list"></ul>
  </main>
`

let tasks: Task[] = []

const refreshUi = (): void => {
  renderTasks(tasks)
  renderStats(getTaskStats(tasks))
}

bindEvents({
  onAdd: (rawTitle: string): void => {
    try {
      const title = parseTaskTitle(rawTitle)
      tasks = [...tasks, buildTask(title)]
      refreshUi()
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Something went wrong.'
      const errorElement = document.querySelector<HTMLParagraphElement>('#error-message')
      if (errorElement) {
        errorElement.textContent = message
      }
    }
  },
  onToggle: (taskId: number): void => {
    tasks = tasks.map((task: Task) => (task.id === taskId ? toggleTaskStatus(task) : task))
    refreshUi()
  },
  onRemove: (taskId: number): void => {
    tasks = removeTaskById(tasks, taskId)
    refreshUi()
  },
  onClearError: (): void => {
    const errorElement = document.querySelector<HTMLParagraphElement>('#error-message')
    if (errorElement) {
      errorElement.textContent = ''
    }
  },
})

refreshUi()
