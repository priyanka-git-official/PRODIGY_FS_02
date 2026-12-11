WorkSphere – Employee Management System

WorkSphere is a full-stack Employee Management System built using the MERN stack. It provides an admin interface to manage employee records, monitor workforce information, and perform essential employee management operations.

Features

- Admin Authentication: Admin registration and login using JWT authentication.
- Protected Routes: Restricts access to authorized users.
- Session Management: Restores the admin session after refreshing the browser.
- Dashboard: Displays total employees, departments, and employee records.
- Employee Management: Add, view, update, and delete employee records.
- Employee Search: Search employees by name, email, department, or position.
- Form Validation: Client-side and server-side validation for employee details.
- Error Handling: Displays appropriate loading indicators and error messages.
- Responsive Interface: Designed to work across desktop and mobile screens.

Tech Stack

Frontend

- React.js
- JavaScript
- Bootstrap
- Axios
- React Router DOM
- Vite

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Cookie Parser

Project Structure

WorkSphere/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── package.json
│
├── .gitignore
└── README.md

Installation and Setup

1. Clone the repository

git clone https://github.com/priyanka-git-official/WorkSphere.git
cd WorkSphere

2. Set up the backend

cd backend
npm install

Create a ".env" file inside the backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Start the backend:

npm run dev

3. Set up the frontend

Open another terminal:

cd frontend
npm install
npm run dev

Open the local URL provided by Vite, usually:

http://localhost:5173

Usage

1. Register an admin account.
2. Log in using the admin credentials.
3. Access the dashboard.
4. Add and manage employee records.
5. Search, edit, or delete employee information.

Security

- Passwords are hashed using bcryptjs.
- JWT authentication is implemented using HTTP-only cookies.
- Protected backend routes verify authentication.
- Environment variables are used for sensitive configuration.

Future Improvements

- Employee attendance management.
- Leave management.
- Advanced analytics and reporting.
- Role-based access for additional user types.

Author

Priyanka Maradana

GitHub: "priyanka-git-official" (https://github.com/priyanka-git-official)

---

This project was developed as a hands-on full-stack application to practice MERN stack development and build practical employee management functionality.