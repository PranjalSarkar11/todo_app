# React To-Do List

A simple, lightweight To-Do List web application built with **React** and **Vite**. Add tasks, mark them as completed, and delete them with instant UI updates using immutable React state management.

## Features

- **Add Tasks** – Submit new tasks via the **Add** button or by pressing **Enter**. Empty or whitespace-only inputs are ignored.
- **Toggle Completion** – Check or uncheck any task to mark it as done (with strikethrough styling).
- **Delete Tasks** – Remove individual tasks from the list.
- **Empty State Handling** – Displays a friendly prompt when there are no tasks yet.

## Tech Stack

- [React](https://react.dev/) (`useState` hook)
- [Vite](https://vite.dev/)
- JavaScript (ES6+), HTML5, CSS3

## Project Structure

```text
my-react-app/
├── public/
├── src/
│   ├── components/
│   │   └── Header.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js

Getting Started
Clone the repository

Bash
git clone [https://github.com/PranjalSatkar11/todo_app.git](https://github.com/PranjalSatkar11/todo_app.git)
cd todo_app
Install dependencies

Bash
npm install
Run the development server

Bash
npm run dev
Build for production

Bash
npm run build
How It Works
taskText state manages the controlled text input.

todos state stores an array of task objects ({ id, text, done }), with unique IDs generated using crypto.randomUUID().

All state updates (add, toggle, delete) use functional updaters and immutable array methods (spread operator, .map(), and .filter()).