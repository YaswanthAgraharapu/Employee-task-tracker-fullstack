# Employee Task Tracker

A full-stack MERN application designed as an internal tool for managing employee tasks within a company. The system features two distinct roles: Admins, who have full control over employees and tasks, and Employees, who can view their assigned tasks.

This project demonstrates a modern web application architecture with a clear separation between the frontend (React) and backend (Node.js/Express) layers, communicating via a RESTful API.

## Features

- **Role-Based Access Control:**
  - **Admin:** Can view all employees and their tasks, create new tasks, assign tasks, and view a summary dashboard.
  - **Employee:** Can only view tasks specifically assigned to them.
- **Task Management:** Admins can create tasks with a title, description, and due date, and assign them to any employee.
- **Dashboard Summary:** A high-level overview of key metrics, including total employees, total tasks, and task completion rate.
- **Status Filtering:** Both Admins and Employees can filter tasks by their status (e.g., Pending, In Progress, Completed).
- **Secure Authentication:** User login is handled using JSON Web Tokens (JWT) to ensure secure access to the API.

## Tech Stack

- **Frontend:** React, Vite, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (with Mongoose)
- **Authentication:** JSON Web Tokens (JWT), bcryptjs for password hashing

## Architecture Overview

The application follows a standard client-server model:

- **Frontend (`/frontend`):** A single-page application built with React. It handles all user interface logic and makes API calls to the backend to fetch or modify data. It does not contain any business logic.
- **Backend (`/backend`):** A RESTful API built with Node.js and Express. It is responsible for all business logic, database interactions, and user authentication.
- **Database (`/database`):** Contains a seeding script to populate the MongoDB database with initial data for testing and demonstration purposes.

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm (usually comes with Node.js)
- MongoDB installed and running locally on its default port (`27017`).

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd employee-task-tracker-full
    ```

2.  **Setup the Backend:**
    ```bash
    # Navigate to the backend directory
    cd backend

    # Install dependencies
    npm install

    # Create a .env file in the 'backend' directory and add the following:
    # You can change the JWT_SECRET to any random string.
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/employee_task_tracker
    JWT_SECRET=your_super_secret_key_here

    # Seed the database with initial data (users and tasks)
    npm run seed

    # Start the backend server
    npm run dev
    ```
    The backend API will be running at `http://localhost:5000`.

3.  **Setup the Frontend:**
    (Open a new, separate terminal for this step)
    ```bash
    # Navigate to the frontend directory from the project root
    cd frontend

    # Install dependencies
    npm install

    # Start the frontend development server
    npm run dev
    ```
    The frontend application will be running at `http://localhost:5173`.

### Login Credentials

You can use the following credentials created by the seed script to test the application:

-   **Admin Login:**
    -   **Email:** `admin@prou.com`
    -   **Password:** `Admin@123`

-   **User Login:**
    -   **Email:** `alice@prou.com`
    -   **Password:** `User@123`

## API Documentation

| Method | Endpoint                  | Description                                       | Access   |
| :----- | :------------------------ | :------------------------------------------------ | :------- |
| `POST` | `/api/auth/login`         | Authenticate a user and receive a JWT.            | Public   |
| `GET`  | `/api/employees`          | Get a list of all employees.                      | Admin    |
| `GET`  | `/api/employees/with-tasks` | Get all employees with their assigned tasks.      | Admin    |
| `GET`  | `/api/employees/me-with-tasks` | Get the logged-in user's profile and tasks.    | Employee |
| `POST` | `/api/tasks`              | Create a new task.                                | Admin    |
| `GET`  | `/api/tasks`              | Get tasks (all for Admin, assigned for Employee). | Private  |
| `GET`  | `/api/tasks/summary`      | Get dashboard summary statistics.                 | Private  |
| `PUT`  | `/api/tasks/:id`          | Update an existing task.                          | Private  |
| `DELETE`| `/api/tasks/:id`          | Delete a task.                                    | Admin    |

## Deployment ("Uploading")

To deploy this application to the web, you need to host the three main parts separately: the database, the backend API, and the frontend application.

### 1. Database (MongoDB Atlas)

1.  Create a free account on MongoDB Atlas.
2.  Create a new free cluster.
3.  Under "Database Access", create a new database user and save the username and password.
4.  Under "Network Access", add your current IP address or allow access from anywhere (`0.0.0.0/0` - for development only).
5.  Go to your cluster's "Connect" button, select "Drivers", and copy the **Connection String**. Replace `<username>` and `<password>` with the credentials you created.

### 2. Backend (Render)

1.  Create a free account on Render.
2.  Create a new "Web Service".
3.  Connect your GitHub repository.
4.  Configure the service:
    -   **Name:** `employee-task-tracker-api` (or your choice)
    -   **Build Command:** `npm install`
    -   **Start Command:** `npm start`
5.  Go to the "Environment" tab and add the following environment variables:
    -   `MONGO_URI`: The connection string you copied from MongoDB Atlas.
    -   `JWT_SECRET`: A long, random, and secret string for your JWTs.
    -   `PORT`: `5000` (Render will manage the external port automatically).
6.  Click "Create Web Service". Render will build and deploy your API. Copy the live URL (e.g., `https://your-api-name.onrender.com`).

### 3. Frontend (Vercel)

1.  Create a free account on Vercel.
2.  Create a new "Project".
3.  Connect your GitHub repository.
4.  Vercel will automatically detect that it's a Vite project and configure the build settings.
5.  Go to the project's "Settings" -> "Environment Variables" and add one variable:
    -   **Name:** `VITE_API_URL`
    -   **Value:** The live URL of your backend API from Render (e.g., `https://your-api-name.onrender.com/api`).
6.  Deploy the project. Vercel will give you a live URL for your frontend application.

