# Assignment 4 - Task Tracker (Vite + TypeScript)

This repository contains a small interactive Task Tracker built with Vite and Vanilla TypeScript for WA3666 and WA3835.

## Run the project

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Project structure

- `src/main.ts` - app bootstrap and state updates
- `src/types/task.ts` - TypeScript types and interfaces
- `src/utils/task-utils.ts` - pure task utility functions
- `src/dom/events.ts` - event listeners and handlers
- `src/dom/render.ts` - DOM rendering logic
- `src/style.css` - simple styles
- `RATIONALE.md` - written explanation for the assignment

## Features included (rubric scope)

- Add tasks
- Toggle task status (todo/done)
- Remove tasks
- Live stats summary
- TypeScript strict mode and modular ES imports/exports
