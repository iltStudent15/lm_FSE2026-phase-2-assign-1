import type { Task, TaskStats } from '../types/task'

const createIdGenerator = (start: number = 1): (() => number) => {
  let nextId = start

  return (): number => {
    const id = nextId
    nextId += 1
    return id
  }
}

const getNextTaskId = createIdGenerator()

export const parseTaskTitle = (rawTitle: string): string => {
  const title = rawTitle.trim()

  if (!title) {
    throw new Error('Please enter a task title before submitting.')
  }

  return title
}

export const buildTask = (title: string): Task => ({
  id: getNextTaskId(),
  title,
  status: 'todo',
})

export const toggleTaskStatus = (task: Task): Task => {
  const { status } = task
  const nextStatus = status === 'todo' ? 'done' : 'todo'

  return {
    ...task,
    status: nextStatus,
  }
}

export const removeTaskById = (tasks: Task[], taskId: number): Task[] =>
  tasks.filter((task: Task) => task.id !== taskId)

export const getTaskStats = (tasks: Task[]): TaskStats => {
  const stats: TaskStats = {
    total: tasks.length,
    todo: 0,
    done: 0,
  }

  tasks.forEach((task: Task): void => {
    if (task.status === 'done') {
      stats.done += 1
    } else {
      stats.todo += 1
    }
  })

  return stats
}
