# Mini Task Manager

A small task manager built with **React**, **Context API** and **Tailwind CSS**.

## Features

- Add tasks and mark them as completed
- Filter tasks with tabs
- Notifications on user actions
- Tasks are saved in `localStorage` and survive a page reload
- Simulated server requests to work with async state

## Tech stack

React · Vite · Tailwind CSS v4 · Context API · custom hooks · Prettier

## Project structure

```
src/components/   TodoAdd, TodoList, FilterTabs, Notification
src/context/      TodoContext, FilterContext
src/hooks/        useTodo, useFilter
src/utils/        localStorage helpers, fake API request
```

## Getting started

```bash
npm install
npm run dev
```
