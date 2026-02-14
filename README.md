# Student Feedback System (MERN Stack)

 Project Overview

The **Student Feedback System** is a full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js). It allows students to submit feedback for faculty members, and administrators to view, manage, and analyze feedback data.

This system ensures structured feedback collection and provides insights such as average ratings and visual charts.

---

##  Features

 Student Features

* Student registration and login
* Submit feedback with:

  * Faculty name
  * Rating (1–5)
  * Feedback comments
* Secure access using authentication
* Clean and user-friendly dashboard

#Admin Features

* Admin login
* View all student feedback
* Delete feedback entries
* View average rating per faculty
* Chart visualization of ratings
* Secure admin dashboard
* Logout functionality

---

##  Tech Stack

### Frontend

* React.js
* Axios
* React Router
* Chart.js (for visualization)
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt (password encryption)

---

## 📁 Folder Structure

```
student-feedback-system/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── feedbackController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Feedback.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── feedbackRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── StudentDashboard.js
│   │   │   └── AdminDashboard.js
│   │   ├── components/
│   │   │   └── ProtectedRoute.js
│   │   ├── App.js
│   │   └── index.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/yourusername/student-feedback-system.git
cd student-feedback-system
```

---

### 2. Setup Backend

```
cd backend
npm install
```

Create `.env` file in backend folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```
node server.js
```

or

```
npm start
```

---

### 3. Setup Frontend

Open new terminal:

```
cd frontend
npm install
npm start
```

Frontend runs on:

```
http://localhost:3000
```

Backend runs on:

```
http://localhost:5000
```

---

## 🔐 Authentication

Uses JWT (JSON Web Token):

* Student login → student dashboard
* Admin login → admin dashboard
* Protected routes prevent unauthorized access

---

## 📊 Database Schema

### User Schema

```
name
email
password
role (student/admin)
```

### Feedback Schema

```
studentName
facultyName
rating
comment
date
```

---

## 📈 Future Improvements

* Faculty-wise filtering
* Export feedback reports
* Email notifications
* Profile management
* Mobile responsive UI improvements

---

## 🧪 Test Accounts

Admin:

```
Email: admin@gmail.com
Password: admin123
```

Student:

```
Register new account
```


