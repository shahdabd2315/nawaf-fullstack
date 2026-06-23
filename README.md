# 🚛 شركة النواف للشحن البري
## Al Nawaf Land Shipping Management System

> **Designed & Developed by Shahd Abdulrahman & Lynn Zarifa**

A full-stack web application for managing land shipments, customers, drivers, and vehicles — built with React, Node.js, Express, and MongoDB.

---

## 📋 Project Overview

Al Nawaf is a professional logistics management platform that allows shipping companies to:

- Track and manage shipments end-to-end
- Manage customers, drivers, and fleet vehicles
- View real-time dashboard statistics and charts
- Authenticate users with JWT-based login and registration
- Search, filter, and paginate all data

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Register, Login, Logout with JWT |
| 📊 Dashboard | KPI cards, bar chart, pie chart, activity feed |
| 📦 Shipments | Full CRUD + auto tracking number generation |
| 👥 Customers | Full CRUD + search + pagination |
| 🧑‍✈️ Drivers | Full CRUD + status management |
| 🚚 Vehicles | Full CRUD + fleet management |
| 📍 Tracking | Search by tracking number with visual timeline |
| 🌙 Dark Mode | System-wide dark/light theme toggle |
| 📱 Responsive | Works on desktop, tablet, and mobile |

---

## 🛠️ Technology Stack

### Frontend
- **React.js 18** — Component-based UI
- **React Router v6** — Client-side routing
- **Recharts** — Charts and data visualization
- **Axios** — HTTP client
- **Context API** — Global auth state

### Backend
- **Node.js** — Runtime environment
- **Express.js** — REST API framework
- **MongoDB** — Database
- **Mongoose** — ODM for MongoDB
- **JWT (jsonwebtoken)** — Authentication tokens
- **bcryptjs** — Password hashing
- **morgan** — HTTP request logger

---

## 📁 Folder Structure

```
nawaf-fullstack/
│
├── client/                        # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── auth/              # ProtectedRoute
│       │   ├── layout/            # Sidebar, Topbar, AppLayout
│       │   └── ui/                # Badge, Button, Modal, Table, etc.
│       ├── context/
│       │   └── AuthContext.jsx    # Global auth state
│       ├── hooks/
│       │   └── useData.js         # useFetch, useToast, useDebounce
│       ├── pages/
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── ShipmentsPage.jsx
│       │   ├── CustomersPage.jsx
│       │   ├── DriversPage.jsx
│       │   ├── VehiclesPage.jsx
│       │   └── TrackingPage.jsx
│       ├── services/
│       │   ├── api.js             # Axios instance
│       │   └── entityServices.js  # API functions per entity
│       ├── styles/
│       │   └── global.css         # CSS variables + global styles
│       └── utils/
│           └── helpers.js         # Formatters, status maps
│
└── server/                        # Express backend
    ├── config/
    │   └── database.js            # MongoDB connection
    ├── controllers/
    │   ├── authController.js
    │   ├── customerController.js
    │   ├── driverController.js
    │   ├── vehicleController.js
    │   └── shipmentController.js
    ├── middleware/
    │   ├── authMiddleware.js      # JWT protect + authorizeAdmin
    │   └── errorMiddleware.js     # Global error handler
    ├── models/
    │   ├── User.js
    │   ├── Customer.js
    │   ├── Driver.js
    │   ├── Vehicle.js
    │   └── Shipment.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── customerRoutes.js
    │   ├── driverRoutes.js
    │   ├── vehicleRoutes.js
    │   └── shipmentRoutes.js
    ├── .env
    └── index.js                   # Entry point
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm or yarn

### Step 1 — Clone & install

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install && cd ..

# Install client dependencies
cd client && npm install && cd ..
```

### Step 2 — Configure environment

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/nawaf_shipping
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CLIENT_ORIGIN=http://localhost:3000
```

### Step 3 — Run the project

```bash
# Run both server and client together (from root)
npm run dev

# OR separately:
npm run dev:server    # Backend on http://localhost:5000
npm run dev:client    # Frontend on http://localhost:3000
```

### Step 4 — Register an account

1. Open http://localhost:3000
2. Click "إنشاء حساب جديد"
3. Fill in your details and log in

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create new account |
| POST | `/api/auth/login` | Login and receive JWT |
| GET  | `/api/auth/me` | Get logged-in user profile |

### Customers
| Method | Endpoint | Description |
|---|---|---|
| GET    | `/api/customers` | List all (paginated + search) |
| POST   | `/api/customers` | Create customer |
| PUT    | `/api/customers/:id` | Update customer |
| DELETE | `/api/customers/:id` | Delete customer |

### Drivers
| Method | Endpoint | Description |
|---|---|---|
| GET    | `/api/drivers` | List all (paginated + search) |
| POST   | `/api/drivers` | Create driver |
| PUT    | `/api/drivers/:id` | Update driver |
| DELETE | `/api/drivers/:id` | Delete driver |

### Vehicles
| Method | Endpoint | Description |
|---|---|---|
| GET    | `/api/vehicles` | List all (paginated + search) |
| POST   | `/api/vehicles` | Create vehicle |
| PUT    | `/api/vehicles/:id` | Update vehicle |
| DELETE | `/api/vehicles/:id` | Delete vehicle |

### Shipments
| Method | Endpoint | Description |
|---|---|---|
| GET    | `/api/shipments` | List all (paginated + search) |
| GET    | `/api/shipments/stats` | Dashboard statistics |
| GET    | `/api/shipments/track/:number` | Track by number (public) |
| POST   | `/api/shipments` | Create shipment |
| PUT    | `/api/shipments/:id` | Update shipment |
| DELETE | `/api/shipments/:id` | Delete shipment |

---

## 🔮 Future Improvements

- [ ] Email notifications on shipment status change
- [ ] Role-based access (admin vs staff)
- [ ] PDF invoice generation
- [ ] Google Maps integration for live tracking
- [ ] Export reports to Excel/PDF
- [ ] Push notifications (PWA)
- [ ] Multi-language support (Arabic + English)

---

## 👩‍💻 Authors

**Designed & Developed by:**

- **Shahd Abdulrahman**
- **Lynn Zarifa**

---

## 📄 License

This project was developed as part of a Software Engineering course.
