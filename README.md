# Task Management System

A RESTful Task Management System built using **Node.js, Express.js, and MongoDB**. This application allows users to create, view, update, delete, search, and filter tasks through REST APIs, with a simple web interface for managing daily tasks.

## 🌐 Live Demo

**[Visit Task Management System](https://task-management-system-shd8.onrender.com/)**

## 📌 Project Overview

The Task Management System is a backend-focused web application designed to simplify task organization and management. It provides CRUD operations, task status updates, priority management, and database integration using MongoDB Atlas.

## ✨ Features

- Create new tasks.
- View all available tasks.
- Retrieve individual tasks by ID.
- Update existing task details.
- Delete tasks.
- Search and filter tasks.
- Manage task status and priority.
- Store task information in MongoDB Atlas.
- Responsive web interface for task management.
- RESTful API architecture.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Postman | API testing |
| Render | Cloud deployment |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
task-management-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## 🔗 API Endpoints

Base URL:

```text
https://task-management-system-shd8.onrender.com/api/tasks
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a new task |
| GET | `/` | Retrieve all tasks |
| GET | `/:id` | Retrieve a task by ID |
| PATCH | `/:id` | Update a task |
| DELETE | `/:id` | Delete a task |

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/muthukoornandini/task-management-system.git
```

### 2. Navigate to the project folder

```bash
cd task-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string.

### 5. Start the application

```bash
npm start
```

For development:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5000
```

## ☁️ Deployment

The application is deployed using **Render**, with MongoDB Atlas providing cloud database connectivity.

**Live Application:**  
https://task-management-system-shd8.onrender.com/

## 🎯 Learning Outcomes

- Developed RESTful APIs using Express.js.
- Implemented CRUD operations.
- Integrated MongoDB Atlas with Mongoose.
- Practised API testing using Postman.
- Implemented search and filtering functionality.
- Deployed a Node.js application to Render.
- Connected a frontend interface with backend APIs.

## 👩‍💻 Author

**Muthu Koornandini**

B.Tech – Artificial Intelligence and Data Science

**GitHub:** [muthukoornandini](https://
