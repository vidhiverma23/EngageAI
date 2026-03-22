# EngageAI – Customer Engagement Intelligence Platform

EngageAI is a premium, full-stack SaaS platform designed to help sales teams manage leads, orchestrate email campaigns, and analyze engagement metrics with actionable AI-driven insights. 

The application utilizes a beautiful dark-mode glassmorphism design system on the frontend and a scalable, secure Node.js architecture on the backend.

![EngageAI Dashboard](https://client-chi-wine.vercel.app/favicon.ico)

## 🚀 Live Demo

- **Frontend Application:** [https://client-chi-wine.vercel.app](https://client-chi-wine.vercel.app)
- **Backend API:** Hosted on Render.

*Test Account Credentials:*
- **Email:** demo@engageai.com
- **Password:** demo123

---

## 🏗️ Architecture

EngageAI is engineered as a modern decoupled full-stack application:

* **Frontend:** React + Vite SPA
* **Styling:** Custom CSS implementing a consistent Design System (Glassmorphism, Animations, Gradients)
* **Backend:** Node.js + Express
* **Database:** In-memory document storage (designed to be hot-swappable with MongoDB)
* **Authentication:** Stateless JWT Implementation

---

## 📂 Project Structure

This repository is structured as a monorepo containing both the frontend client and the backend server.

```text
EngageAI/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, Sidebar, Charts)
│   │   ├── context/        # React Context for global Auth state
│   │   ├── pages/          # Individual route components (Dashboard, Leads, etc.)
│   │   └── services/       # API integration layer
│   └── package.json
└── server/                 # Express backend application
    ├── data/               # In-memory JSON files simulating a database
    ├── middleware/         # Custom Express middleware (e.g., JWT Auth Verify)
    ├── models/             # Data models and schemas
    ├── routes/             # Express API routers
    └── package.json
```

---

## 💻 Local Development

Follow these steps to run the platform locally on your machine.

### Prerequisites

Ensure you have **Node.js** (v18+) and **npm** installed.

### 1. Start the Backend Server

```bash
# Navigate to the server directory
cd server

# Install dependencies
npm install

# Start the server (runs on http://localhost:5001 by default)
npm run start
```

### 2. Start the Frontend Application

```bash
# Open a new terminal and navigate to the client directory
cd client

# Install dependencies
npm install

# Start the Vite development server (runs on http://localhost:5173 by default)
npm run dev
```

The frontend will automatically proxy API requests to http://localhost:5001 in development mode, or you can supply your own API URL by creating a .env file in the client/ directory with VITE_API_URL=http://localhost:5001.

---

## 🌟 Key Features

1. **Intelligent CRM:** Manage hot, warm, and cold leads dynamically. Include detailed interaction logs and tagging systems.
2. **Campaign Orchestration:** Schedule and dispatch batch email campaigns. Track dynamic open, click, and conversion rates in real-time.
3. **Analytics Timeline:** Beautiful SVG-based charts tracking daily engagement timelines and full-funnel lead pipeline conversions.
4. **AI Output Engine:** Built-in intelligence algorithms to calculate the optimal send time, detect low-engagement alerts automatically, and identify high-value conversion opportunities.
5. **Robust Security:** JWT authentication protecting all sensitive API routes.
