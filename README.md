📝 Redux Todo App

A modern Todo Application built with React, Redux Toolkit, and Tailwind CSS.

This project demonstrates how to use Redux for global state management while building a clean and interactive task management application.

🚀 Features

✅ Add new tasks
✅ Edit existing tasks
✅ Mark tasks as completed
✅ Filter tasks by:

All
Done
Not Done

✅ Global state management using Redux Toolkit
✅ Responsive UI with Tailwind CSS
✅ Beginner-friendly project structure

🛠️ Technologies Used
⚛️ React
🧠 Redux Toolkit
🎨 Tailwind CSS
🪝 React Hooks
📦 React Redux
📁 Project Structure
src/
│
├── components/
│ ├── AddTask.jsx
│ ├── Filter.jsx
│ ├── ListTask.jsx
│ └── Task.jsx
│
├── redux/
│ ├── store.js
│ └── taskSlice.js
│
├── App.jsx
├── main.jsx
└── index.css
⚙️ Installation
1️⃣ Clone the repository
git clone <your-repository-url>
2️⃣ Navigate into the project
cd redux-todo-app
3️⃣ Install dependencies
npm install
4️⃣ Install Redux Toolkit
npm install @reduxjs/toolkit react-redux
5️⃣ Start development server
npm run dev
🧠 Redux Concepts Used

This project demonstrates:

configureStore
createSlice
reducers
actions
useDispatch
useSelector
Global state management
Immutable state updates using Redux Toolkit
📌 Task Object Structure

Each task contains:

{
id: Number,
description: String,
isDone: Boolean
}
🎯 Functionalities
➕ Add Task

Users can create a new task using the input field.

✏️ Edit Task

Users can update an existing task description.

✅ Toggle Task Status

Tasks can be marked as:

Done
Not Done
🎯 Filter Tasks

Tasks can be filtered by:

All Tasks
Completed Tasks
Pending Tasks
🎨 UI Design

The application uses:

Tailwind utility classes
Responsive layouts
Dark mode inspired interface
Modern card-based design
📸 Preview

Example UI:

📝 Redux Todo App

[ Add task input ] [ Add Button ]

[ All ] [ Done ] [ Not Done ]

☐ Learn Redux
☑ Build Todo App
🚀 Future Improvements

Possible upgrades:

💾 Save tasks using localStorage
🗑 Delete task feature
🌙 Dark/Light mode toggle
📅 Due dates
🔥 Drag and drop sorting
☁ Backend integration
🔔 Notifications
👨‍💻 Author

Developed by Ronald Mwangi

📄 License

This project is open source and available for learning purposes.
