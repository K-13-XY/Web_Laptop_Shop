# Laptop Shop - E-commerce Website

A full-stack e-commerce web application for laptop shopping, built with Spring Boot backend and React frontend.

## Features

### User Features
- **Product Browsing**: View and search laptops with detailed specifications
- **Shopping Cart**: Add, remove, and update items in cart
- **Order Management**: Place orders, view order history and details
- **User Authentication**: Register, login with JWT-based authentication
- **Payment Integration**: VNPay payment gateway support
- **Responsive Design**: Mobile-friendly interface

### Admin Features
- **Dashboard**: Sales statistics and revenue charts
- **Product Management**: CRUD operations for laptops
- **Order Management**: View and update order status
- **User Management**: View registered users

## Tech Stack

### Backend
- **Framework**: Spring Boot 4.0.3
- **Language**: Java 21
- **Database**: MySQL
- **Security**: Spring Security + JWT
- **Payment**: VNPay API

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4
- **Routing**: React Router 7
- **Charts**: Recharts
- **HTTP Client**: Axios

## Project Structure

```
Web_Laptop_Shop/
├── backend/                    # Spring Boot backend
│   ├── src/main/java/com/laptopshop/backend/
│   │   ├── config/             # Security, CORS, JWT config
│   │   ├── controller/         # REST API controllers
│   │   ├── entity/             # JPA entities
│   │   ├── repository/         # Data repositories
│   │   ├── service/            # Business logic
│   │   └── dto/                # Data transfer objects
│   └── src/main/resources/
│       └── application.properties
└── frontend/                   # React frontend
    ├── public/                 # Static assets
    └── src/
        ├── components/         # Reusable components
        ├── contexts/           # React contexts (Auth, Cart)
        ├── layouts/            # Page layouts
        ├── pages/              # Page components
        ├── routes/             # Route configurations
        └── services/           # API service calls
```

## Getting Started

### Prerequisites

- Java 21 or higher
- Node.js 18+ and npm
- MySQL 8.0+

### Backend Setup

1. Navigate to the backend directory:
```bash
cd Web_Laptop_Shop/backend
```

2. Configure the database in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/laptopshop
spring.datasource.username=your_username
spring.datasource.password=your_password
```

3. Run the application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd Web_Laptop_Shop/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User registration |
| GET | `/api/laptops` | Get all laptops |
| GET | `/api/laptops/{id}` | Get laptop by ID |
| POST | `/api/laptops` | Create laptop (Admin) |
| PUT | `/api/laptops/{id}` | Update laptop (Admin) |
| DELETE | `/api/laptops/{id}` | Delete laptop (Admin) |
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart` | Add item to cart |
| PUT | `/api/cart/{id}` | Update cart item |
| DELETE | `/api/cart/{id}` | Remove cart item |
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | Get user orders |
| GET | `/api/admin/dashboard` | Admin dashboard stats |

## Test Accounts

### User Account
- **Email**: khachhang5@gmail.com
- **Password**: khachang5

### Admin Account
- **Email**: admin@gmail.com
- **Password**: admin123

## Payment Integration

This project integrates VNPay for payment processing. Configure VNPay credentials in `config/VNPayConfig.java`:
- `vnp_TmnCode`: Your VNPay merchant code
- `vnp_HashSecret`: Your VNPay hash secret
- `vnp_Url`: VNPay payment URL

## Build for Production

### Backend
```bash
cd Web_Laptop_Shop/backend
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

### Frontend
```bash
cd Web_Laptop_Shop/frontend
npm run build
```


