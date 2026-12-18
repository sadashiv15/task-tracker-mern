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


## AI Development Experience (Code0)

I used the **Code0 VS Code Extension** throughout development to speed up scaffolding, debugging, and verification while reviewing and testing all code independently.

1. **Backend API & Mongoose Schema Setup**
   - **How Code0 helped:** Assisted in structuring the `Task` schema (`backend/models/Task.js`) with validation rules for `title`, `status`, and `priority`, and drafting the REST endpoints in `backend/routes/taskRoutes.js`.
   - **What I verified:** Tested `POST`, `GET`, `PUT`, and `DELETE` endpoints directly against MongoDB Atlas and confirmed proper HTTP status codes and error handling for missing fields or invalid IDs.
   - **Outcome:** Clean, modular Express API with reliable CRUD operations.

2. **Search & Status Filtering**
   - **How Code0 helped:** Suggested implementing backend query parameters (`?status=` and `?search=`) using Mongoose filters instead of filtering only on the client side.
   - **What I verified:** Checked case-insensitive title searches and combined status + search queries in the browser to confirm accurate results from the database.
   - **Outcome:** Faster, scalable filtering directly powered by MongoDB.

3. **React Components & State Management**
   - **How Code0 helped:** Helped scaffold `TaskForm.jsx` and `TaskList.jsx` and wire Axios calls in `App.jsx` to keep the UI synced with backend updates.
   - **What I verified:** Manually tested adding a task, updating its status dropdown (`Todo` → `In Progress` → `Done`), deleting a task, and refreshing the page to confirm persistence.
   - **Outcome:** Responsive, real-time task board with clean component separation.

4. **Security & Repository Hygiene**
   - **How Code0 helped:** Highlighted that the Vite-generated `frontend/.gitignore` did not cover the root `backend/.env` file or `backend/node_modules/`.
   - **What I verified:** Created a root `.gitignore`, ran `git status` before committing, and confirmed no secrets or `node_modules/` were pushed to GitHub.
   - **Outcome:** Secure public repository with clean documentation and setup instructions.


