Sweet Shop Management System

A full-stack Sweet Shop Management System built using Spring Boot, MySQL, React.js, and JWT Authentication. This project supports secure user authentication, role-based access (USER / ADMIN), sweet listing, search & filter, and purchase management.

🚀 Features
👤 Authentication & Security

User Registration & Login

JWT-based Authentication

Role-based Authorization (USER / ADMIN)

Protected API endpoints

🍭 Sweet Management

View all available sweets

Search sweets by name

Filter by category

Filter by min & max price

Purchase sweets (stock updates automatically)

🛠 Admin Features

Add new sweets

Update sweet details

Delete sweets

Real-time refresh on updates

🖥 Frontend

Responsive UI (React + CSS)

Dashboard with role-based UI

Protected routes

Axios interceptor for JWT handling

🧰 Tech Stack
Backend

Java 8+

Spring Boot

Spring Security

JWT (JSON Web Token)

MySQL

Hibernate / JPA

Frontend

React.js (Vite)

JavaScript (ES6)

Axios

CSS

⚙️ How to Run the Project
1️⃣ Backend Setup

Create MySQL database

Update credentials in:

backend/src/main/resources/application.properties

Start backend:
cd backend
mvn spring-boot:run

Backend runs on:
http://localhost:8081

Frontend Setup
cd frontend
npm install
npm run dev

Frontend runs on:

http://localhost:5173


🔐 API Security

JWT token stored in localStorage

Automatically attached using Axios interceptor

Unauthorized access redirects to Login page


🙌 Learning Outcome

This project helped me strengthen:

Spring Security & JWT

REST API design

Role-based authentication

React protected routing

Full-stack integration

