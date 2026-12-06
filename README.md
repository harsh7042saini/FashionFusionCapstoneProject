# 🛍️ FashionFusion – MERN Stack E-Commerce Website

FashionFusion is a full-stack e-commerce web application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). It provides users with a seamless online shopping experience where they can explore fashion products, manage their shopping carts, create wishlists, and place orders.

## 🚀 Project Overview

FashionFusion is designed to make online fashion shopping simple, convenient, and user-friendly. It includes product management, user authentication, shopping cart functionality, and order management.

## ✨ Key Features

### 👤 User Features
- User Registration and Login
- Secure Authentication
- Browse Fashion Products
- Product Search and Filtering
- Product Categories
- Product Details
- Shopping Cart Management
- Wishlist Management
- Place Orders
- Order History
- User Profile Management

### 🔐 Admin Features
- Admin Dashboard
- Add New Products
- Update Product Details
- Delete Products
- Manage Orders
- Manage Products

### ⭐ Additional Features
- Responsive User Interface
- Product Reviews and Ratings
- Interactive Notifications
- Dynamic Product Listings

## 💻 Technology Stack

### Frontend
- React.js
- Vite
- JavaScript (ES6+)
- CSS
- Redux Toolkit
- React Router DOM
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- Bcrypt.js
- Multer

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git & GitHub
- MongoDB Compass
- Thunder Client

## 📁 Project Structure

```text
FashionFusion/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── package.json
│   └── server.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Folder

```bash
cd FashionFusion
```

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Start Backend:

```bash
npm start
```

If your backend uses nodemon:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file if required:

```env
VITE_API_URL=http://localhost:5000
```

Start Frontend:

```bash
npm run dev
```

## 🌐 Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB

## 🎯 Project Objective

The main objective of FashionFusion is to develop a complete full-stack e-commerce platform that demonstrates practical implementation of frontend development, backend APIs, database management, authentication, and CRUD operations.

## 👨‍💻 Developer

**Harsh Saini**

B.Tech – Computer Science and Engineering

Full Stack Web Development Capstone Project

## 📜 License

This project is developed for academic and educational purposes.
