interface EventHandlers {
  onAdd: (title: string) => void
  onToggle: (taskId: number) => void
  onRemove: (taskId: number) => void
  onClearError: () => void
}

export const bindEvents = (handlers: EventHandlers): void => {
  const formElement = document.querySelector<HTMLFormElement>('#task-form')
  const listElement = document.querySelector<HTMLUListElement>('#task-list')

  formElement?.addEventListener('submit', (event: SubmitEvent): void => {
    event.preventDefault()

    const titleInput = document.querySelector<HTMLInputElement>('#task-title')

    const title = titleInput?.value ?? ''

    handlers.onClearError()
    handlers.onAdd(title)
    formElement.reset()
  })

  listElement?.addEventListener('click', (event: Event): void => {
    const target = event.target as HTMLElement | null
    const button = target?.closest<HTMLButtonElement>('button[data-action]')

    if (!button) {
      return
    }

    const actionType = button.dataset.action
    const taskIdValue = button.dataset.taskId

    if (!taskIdValue) {
      return
    }

    const taskId = Number(taskIdValue)

    if (Number.isNaN(taskId)) {
      return
    }

    if (actionType === 'toggle') {
      handlers.onToggle(taskId)
      return
    }

    handlers.onRemove(taskId)
  })
}
