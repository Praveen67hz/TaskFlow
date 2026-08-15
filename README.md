# TaskFlow - Task Board Application

A lightweight Trello-style task board built with **React, Node.js, Express, and SQLite**.

## 🚀 Features

* **Board View** — To Do, In Progress, and Done columns
* **Task Management** — Create, Edit, Move, and Delete tasks
* **Priority Levels** — Low, Medium, and High with color badges
* **Dark Mode** — Light and dark themes
* **Responsive Design** — Desktop and mobile support

## 🛠️ Tech Stack

| Layer    | Technology                     |
| -------- | ------------------------------ |
| Frontend | React 19, Vite, Tailwind CSS 4 |
| Backend  | Node.js, Express               |
| Database | SQLite, Sequelize ORM          |
| Testing  | Jest                           |

## ⚡ Getting Started

### Prerequisites

* Node.js v18+
* npm

### 1. Clone the Repository

git clone https://github.com/Praveen67hz/TaskFlow.git
cd TaskFlow

### 2. Install Dependencies

**Backend**

cd backend
npm insta'l

**Frontend**

cd ../frontend
npm install

### 3. Set Up the Database

From the backend directory:

cd ../backend
node src/seed.js

### 4. Run the Application

Open two terminals.

**Terminal 1 — Backend**

cd backend
npm run server


**Terminal 2 — Frontend**

cd frontend
npm run dev

Then open:

http://localhost:5173

## 📊 Database Schema

### Board

| Column     | Type         |
| ---------- | ------------ |
| id         | INTEGER (PK) |
| name       | STRING       |
| created_at | DATE         |

### Column

| Column     | Type         |
| ---------- | ------------ |
| id         | INTEGER (PK) |
| name       | STRING       |
| board_id   | INTEGER (FK) |
| order      | INTEGER      |
| created_at | DATE         |

### Task

| Column      | Type                     |
| ----------- | ------------------------ |
| id          | INTEGER (PK)             |
| title       | STRING                   |
| description | TEXT                     |
| priority    | ENUM (Low, Medium, High) |
| column_id   | INTEGER (FK)             |
| created_at  | DATE                     |
| updated_at  | DATE                     |

## 📝 API Endpoints

| Method | Endpoint              | Description                      |
| ------ | --------------------- | -------------------------------- |
| GET    | `/api/boards/:id`     | Get board with columns and tasks |
| GET    | `/api/tasks`          | Get all tasks                    |
| POST   | `/api/tasks`          | Create a new task                |
| PUT    | `/api/tasks/:id`      | Update a task                    |
| DELETE | `/api/tasks/:id`      | Delete a task                    |
| PATCH  | `/api/tasks/:id/move` | Move task to another column      |

## 🔍 SQL Queries

### 1. Count Tasks Per Column

SELECT c.name, COUNT(t.id) AS task_count
FROM columns c
LEFT JOIN tasks t ON t.column_id = c.id
WHERE c.board_id = 1
GROUP BY c.id, c.name;


### 2. High-Priority Tasks, Newest First

SELECT title, priority, created_at
FROM tasks
WHERE priority = 'High'
ORDER BY created_at DESC;


## 🧪 Testing

cd backend
npm test

## 📹 Demo

https://drive.google.com/file/d/1-Rhm-vbOThqRYj8XMA_-KwM5q0C3kG9t/view?usp=sharing

## ⏱️ Time Spent

| Area                    |          Time |
| ----------------------- | ------------: |
| Setup & Database        |       2 hours |
| Backend APIs            |       3 hours |
| Frontend Board          |       4 hours |
| Testing & Documentation |       2 hours |
| Dark Mode & Polish      |        1 hour |
| **Total**               | **~12 hours** |

##  Decisions & Assumptions

* SQLite was used for simplicity and can be replaced with PostgreSQL.
* The application currently supports a single board.
* Authentication was not implemented.
* A dropdown was used for moving tasks instead of drag-and-drop.

## Future Improvements

* Drag-and-drop task movement
* User authentication
* Multiple boards
* Activity logs
* File attachments
* WebSocket-based real-time updates

## 🎯 Key Learning

One part I struggled with a little was setting up the relationships between Board, Column, and 
Task using Sequelize.

I already understood foreign keys from SQL, but Sequelize's hasMany and belongsTo were 
new to me. At first, I wasn't completely clear on which model should have the foreign key 
and how Sequelize would use it.

For this project, I ended up setting them up like this:

Board.hasMany(Column, { foreignKey: 'board_id' });
Column.belongsTo(Board, { foreignKey: 'board_id' });

Column.hasMany(Task, { foreignKey: 'column_id' });
Task.belongsTo(Column, { foreignKey: 'column_id' });

I also had to spend some time understanding the as option and how it works with 
include when fetching related data.

Once I understood how the relationships were connected, fetching a board with 
its columns and tasks became much easier. This was probably the part of Sequelize 
I learned the most from while building the project.

## 🙏 Thank You

Thank you for reviewing my submission!
