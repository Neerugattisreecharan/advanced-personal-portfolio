# Advanced Personal Portfolio

A modern, responsive, full-stack personal portfolio application built to showcase my profile, technical skills, projects, and contact information.

## About the Project

This project demonstrates frontend development, backend API integration, database connectivity, responsive UI design, and full-stack application development.

## Key Features

- Responsive portfolio layout.
- Modern UI with custom CSS styling.
- About Me and technical skills sections.
- Dynamic project display using backend APIs.
- MongoDB database integration.
- Backend REST APIs using Express.js.
- Contact form integration.

## Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
advanced-portfolio/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   │   ├── Project.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── projectRoutes.js
│   │   └── contactRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Neerugattisreecharan/advanced-personal-portfolio.git
cd advanced-personal-portfolio
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

http://localhost:5173

### 3. Setup Backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Add your own MongoDB Atlas connection string. Never upload your actual database credentials to GitHub.

Start the backend:

```bash
node server.js
```

Backend runs at:

http://localhost:5000

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/projects` | Retrieve portfolio projects |
| POST | `/api/projects` | Add a new project |
| POST | `/api/contact` | Submit a contact message |

## Database

MongoDB is used to store portfolio project information and contact messages. Mongoose handles database schemas and operations.

## Learning Outcomes

- Understanding React component-based development.
- Implementing responsive layouts with CSS.
- Connecting frontend applications with REST APIs.
- Building backend services using Node.js and Express.js.
- Integrating MongoDB using Mongoose.
- Understanding full-stack application architecture.

## GitHub Repository

https://github.com/Neerugattisreecharan/advanced-personal-portfolio

## Author

**N. Sree Charan**

B.Tech – Computer Science and Engineering (Artificial Intelligence)

GitHub: https://github.com/Neerugattisreecharan

---

*Developed as a Full Stack Development internship project.*
