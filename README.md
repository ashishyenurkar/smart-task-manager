# 📝 Smart Task Manager (Fullstack Assignment)

A **Smart Task Manager Web Application** built with **Next.js 15 (App Router + TypeScript)** for frontend and **Node.js + Express (in-memory DB)** for backend.

This project allows users to **create, assign, and track tasks in real-time**, including support for **priorities, statuses, dependencies, blocked tasks, and My Tasks**.

---

## 🚀 Tech Stack

- **Frontend:** Next.js 15 (App Router), React, TypeScript
- **Backend:** Node.js, Express.js
- **Database:** In-memory (JS objects, no external DB)

---

## 📂 Project Structure

### Backend
backend/
│── server.js
│── config/
│ └── store.js
│── routes/
│ ├── userRoutes.js
│ └── taskRoutes.js
│── controllers/
│ ├── userController.js
│ └── taskController.js
│── models/
│ ├── userModel.js
│ └── taskModel.js
│── utils/
│ └── idGenerator.js

shell
Copy
Edit

### Frontend
frontend/
│── app/
│ ├── page.tsx # Login / Create User
│ ├── tasks/page.tsx # Task Dashboard
│ ├── users/page.tsx # All Users
│ └── layout.tsx # Layout with Header
│
│── components/
│ ├── Header.tsx
│ ├── TaskForm.tsx
│ ├── TaskList.tsx
│ ├── FilterBar.tsx
│ └── BlockedTasks.tsx
│
│── types/
│ ├── user.ts
│ └── task.ts

markdown
Copy
Edit

---

## ✨ Features

### 👤 User Actions
- ✅ Create a new user  
- ✅ Login user (mock authentication)  
- ✅ View all users  
- ✅ Logout  

### ✅ Task Actions
- ✅ Create a new task with:
  - Title  
  - Description  
  - Priority (Low / Medium / High)  
  - Status (To Do / In Progress / Done)  
  - Assign to user  
  - Dependencies (Task B depends on Task A)  
- ✅ Update / Delete task  
- ✅ Mark task as complete (only when dependencies are done)  
- ✅ View all tasks for a user (**My Tasks**)  
- ✅ View blocked tasks (cannot be marked as done yet)  

### 🎁 Bonus
- ✅ Filter tasks by priority (High / Medium / Low)  
- ✅ Navigation Header with user info & logout  
- ✅ Show **All Blocked Tasks** (system-wide)  
- ✅ Extendable to **My Blocked Tasks** (per user)  

---

## 🛠️ Installation & Setup

### 1️⃣ Clone Repo
```bash
git clone https://github.com/your-username/smart-task-manager.git
cd smart-task-manager
2️⃣ Setup Backend
bash
Copy
Edit
cd backend
npm install
npm start
Backend runs on: http://localhost:5000

3️⃣ Setup Frontend
bash
Copy
Edit
cd ../frontend
npm install
npm run dev
Frontend runs on: http://localhost:3000

📌 API Endpoints
👤 User Routes (/users)
Method	Endpoint	Description	Body Example
POST	/users/create	Create new user	{ "username": "Ashish" }
POST	/users/login	Login user (mock auth)	{ "username": "Ashish" }
GET	/users	Get all users	–

📋 Task Routes (/tasks)
Method	Endpoint	Description	Body Example
POST	/tasks/create	Create new task	{ "title": "Task 1", "description": "Demo", "priority": "High", "status": "To Do", "assignedTo": 1, "dependencies": [2] }
PUT	/tasks/:id	Update task	{ "status": "In Progress" }
DELETE	/tasks/:id	Delete task	–
POST	/tasks/:id/complete	Mark task as complete (if deps done)	–
GET	/tasks/user/:userId	Get tasks assigned to a specific user	–
GET	/tasks/blocked	Get all blocked tasks (system-wide)	–
GET	/tasks	Get all tasks	–

📸 Screenshots (add yours)
🔑 Login / Create User
Create a new user or login.

📋 Task Dashboard
Create, filter, update, delete, mark complete tasks.

Add dependencies between tasks.

View blocked tasks.

👨‍💻 Author
Ashish Yenurkar – Fullstack Developer

Tech Stack: MERN, Next.js, PostgreSQL, MongoDB, MySQL, Express, Node.js

📌 Notes
Uses in-memory DB (store.js) → data will reset when server restarts.

Meant for assignment/demo purposes only.