# MERN Task Tracker

A full-stack task management web application built with **MongoDB**, **Express.js**, **React (Vite)**, and **Node.js**. Plan, prioritize, filter, and track tasks in real time with a clean, responsive UI.

## Features

- **Create Tasks:** Add tasks with a title, optional description, status (`Todo`, `In Progress`, `Done`), and priority (`Low`, `Medium`, `High`).
- **Update Status:** Change a task's status directly from its card with instant persistence in MongoDB.
- **Delete Tasks:** Remove tasks with a single click.
- **Search & Filter:** Filter tasks by status or search by title (powered by backend query parameters).
- **Responsive Design:** Modern light-mode UI that adapts cleanly across desktop and mobile screens.

## Tech Stack

- **Frontend:** React, Vite, Axios, CSS3
- **Backend:** Node.js, Express.js, Mongoose, CORS, Dotenv
- **Database:** MongoDB Atlas

## Project Structure

```text
task-tracker-mern/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
API EndpointsMethodEndpointDescriptionGET/api/tasksGet all tasks (supports ?status= and ?search= query params)POST/api/tasksCreate a new taskPUT/api/tasks/:idUpdate a task (e.g., status)DELETE/api/tasks/:idDelete a task by IDGetting StartedPrerequisitesNode.js (v18+ recommended)A MongoDB Atlas cluster (or local MongoDB instance)1. Clone the repositoryBashgit clone https://github.com/sadashiv15/task-tracker-mern.git
cd task-tracker-mern
2. Setup the BackendBashcd backend
npm install
Create a .env file inside the backend/ folder:Code snippetMONGO_URI=your_mongodb_connection_string
PORT=5000
Start the backend server:Bashnpm start
The API will run at http://localhost:5000.3. Setup the FrontendOpen a second terminal:Bashcd frontend
npm install
npm run dev
The app will run at http://localhost:5173.AuthorSadashiv Karhale – @sadashiv15
After you click **Commit changes...**, you can run `git pull` in your VS Code terminal (`E:\task-tracker-mern`) to download the new `README.md` to your local folder as well.

<FollowUp label="Want me to add a Screenshots or Live Demo section once you deploy it?" query="How do I deploy this MERN Task Tracker for free on Render and Vercel and add the live URL to README.md?" />
