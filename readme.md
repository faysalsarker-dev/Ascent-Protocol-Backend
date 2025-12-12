# AI Fitness Coach Backend

A **Node.js + Express** backend for an AI-powered fitness coach and general AI chat application. This project is designed with a **modular structure**, uses **PostgreSQL** via **Prisma ORM**, and implements **JWT authentication** with **bcryptjs password hashing**.  

The backend supports:

- User authentication and authorization  
- Fitness tracking and workout management  
- AI-powered fitness guidance and chat  
- Secure password handling and token-based authentication  

---

## Features

- **Modular project structure** for scalability  
- **JWT authentication** for secure user sessions  
- **Password hashing** with bcryptjs  
- **Prisma ORM** for database modeling and migrations  
- **PostgreSQL** database integration  
- **AI-powered chat and fitness insights**  

---

## Tech Stack

- **Node.js**  
- **Express.js**  
- **Prisma ORM**  
- **PostgreSQL**  
- **bcryptjs** for password hashing  
- **jsonwebtoken (JWT)** for authentication  
- **ES Modules pattern** for project structure  

---

## Project Structure

```text
project-root/
│
├─ src/
│  ├─ controllers/       # Request handlers
│  ├─ services/          # Business logic
│  ├─ models/            # Prisma models or DB schemas
│  ├─ routes/            # API route definitions
│  ├─ middleware/        # Auth & other middleware
│  ├─ utils/             # Helper functions
│  ├─ config/            # Env config & DB setup
│  └─ app.js             # Express app entry
│
├─ prisma/
│  ├─ schema.prisma      # Prisma DB schema
│  └─ migrations/        # Prisma migrations
│
├─ .env                  # Environment variables
├─ package.json
└─ README.md

# AI Fitness Coach Backend

This repository contains the backend service for the AI Fitness Coach application. It is built using Node.js, Express, and PostgreSQL, leveraging Prisma as the ORM.

## 🚀 Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

* **Node.js** ($>= 18.x$)
* **PostgreSQL** database
* **npm** or **yarn**

### 💻 Installation

Follow these steps to set up your development environment:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/yourusername/ai-fitness-coach-backend.git](https://github.com/yourusername/ai-fitness-coach-backend.git)
    cd ai-fitness-coach-backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Setup environment variables:**
    Create a file named `.env` in the root directory and populate it with your configuration.

    ```bash
    DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
    JWT_SECRET="your_jwt_secret" # Use a strong, random secret
    PORT=5000
    ```

4.  **Initialize the database:**
    Run the migrations and generate the Prisma client:

    ```bash
    npx prisma migrate dev --name init
    npx prisma generate
    ```

5.  **Start the server:**
    The server will run in development mode with auto-restarting enabled.

    ```bash
    npm run dev
    # or
    yarn dev
    ```
    The server should now be running and accessible at `http://localhost:5000`.

---

## 🔒 Authentication

The application uses JSON Web Tokens (JWT) for authentication.

| Route | Method | Description |
| :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Create a new user account. |
| `/api/auth/login` | `POST` | Authenticate a user and receive a JWT. |

> **Protected routes** require a JWT token to be passed in the `Authorization` header:
>
> `Authorization: Bearer <token>`

Passwords are securely hashed using `bcryptjs` before being stored in the database.

---

## 🗺️ API Overview

Here is a brief overview of the main API endpoints:

| Endpoint | Method | Description | Protected |
| :--- | :--- | :--- | :--- |
| `/api/users/me` | `GET` | Get the profile of the currently authenticated user. | Yes |
| `/api/workouts` | `POST` | Add a new workout record for the user. | Yes |
| `/api/workouts` | `GET` | Retrieve the list of all workouts for the user. | Yes |
| `/api/ai/chat` | `POST` | Send a fitness-related message for advice from the AI coach. | Yes |
| `/api/stats` | `GET` | Fetch the user's aggregate fitness statistics. | Yes |

*Full API documentation is currently in progress.*

---

## ⚙️ Scripts

Commonly used scripts for development and deployment:

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `npm run dev` | Start the development server (watches for changes). |
| `build` | `npm run build` | Compile the project for production. |
| `start` | `npm start` | Start the server in production mode. |
| `migrate` | `npx prisma migrate dev` | Apply database migrations. |
| `studio` | `npx prisma studio` | Open the Prisma Studio GUI for database management. |

---

## 🤝 Contributing

We welcome contributions to the AI Fitness Coach Backend!

1.  **Fork** the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  **Commit** your changes (`git commit -m 'Add some AmazingFeature'`).
4.  **Submit a pull request**.