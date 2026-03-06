#Online Grocery Store Management System


##Overview
The Online Grocery Store Management System is a Full Stack MERN (MongoDB, Express.js, React.js, Node.js) application designed to manage grocery store products efficiently. The system allows users to perform complete CRUD operations on products and provides features such as searching products, filtering by category, filtering by stock availability, and sorting by price.
This project demonstrates full-stack architecture, RESTful API development, database modeling, and modular frontend component design for managing grocery store inventory.


##Features

###Product Management (CRUD Operations)

Create new grocery products with validation
Retrieve and display all products
View individual product details
Update existing product information
Delete products from the inventory
Automatic createdAt and updatedAt timestamps using Mongoose


###Search, Filter and Sort

Search products by product name
Filter products by category (Fruits, Vegetables, Dairy Products, Grains, Snacks)
Filter products based on stock availability
Sort products by price (Low to High and High to Low)


###User Interface

Responsive layout
Loading state handling
Empty state handling when no products are available
Clean UI using Tailwind CSS and DaisyUI
Icons used from Lucide React
Interactive Navbar with search and filter options


##Tech Stack

###Frontend
React.js
React Router
Axios
Tailwind CSS
DaisyUI
Lucide React
Vite

###Backend
Node.js
Express.js
MongoDB
Mongoose
CORS
dotenv

--

##System Architecture
Client (React Frontend)
↓
REST API (Express Backend)
↓
MongoDB Database
The frontend communicates with the backend using RESTful APIs. The backend processes requests, applies business logic, and interacts with MongoDB using Mongoose models.

--

##CRUD Implementation

###Create
Products are created using a POST request with product details such as name, description, category, brand, price, and stock availability. The data is validated and stored in MongoDB.

###Read
All products are retrieved using GET requests and displayed dynamically on the homepage using product cards.

###Update
Product details can be updated using PUT requests. The updated information is stored in MongoDB and displayed instantly in the UI.

###Delete
Products can be removed from the database using DELETE requests when they are no longer required in the inventory.

--

##API Endpoints

GET     /products
GET     /products/:id
POST    /products
PUT     /products/:id
DELETE  /products/:id

--

##Database Schema

Each product document includes:

productName (String)
description (String)
category (String)
brand (String)
price (Number)
stock (Number)
createdAt (Date)
updatedAt (Date)

--

##Project Structure


grocery_store/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── productController.js
│   │   ├── models/
│   │   │   └── productModel.js
│   │   ├── routes/
│   │   │   └── productRoutes.js
│   │   └── server.js
│   │
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductNotFound.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── CreateProduct.jsx
│   │   │   └── ProductDetail.jsx
│   │   │
│   │   ├── lib/
│   │   │   ├── axios.js
│   │   │   └── utils.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md

--

##Installation and Setup

###Backend Setup

cd backend
npm install
npm start


###Frontend Setup

cd frontend
npm install
npm run dev

--

##Learning Outcomes

Full Stack MERN development
REST API design and implementation
Database schema modeling using Mongoose
React component based architecture
State management in React
Conditional rendering
Implementing Search, Filter, and Sorting functionality
Building responsive UI using Tailwind CSS

##Author
Saba Shaikh