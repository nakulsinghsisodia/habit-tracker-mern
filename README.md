# Habit Tracker

A modern MERN stack application to help you track your daily habits, build consistent routines, and achieve your goals.

## Project Structure

This is a full-stack MERN project separated into two main directories:

-   [`frontend`](./frontend/): Contains the React frontend application.
-   [`Backend`](./Backend/): Contains the Node.js/Express backend server.

## Features

-   User Authentication (Signup, Login, Protected Routes)
-   Create, Read, Update, and Delete habits
-   Track daily progress
-   Responsive and aesthetic UI

## Getting Started

### Prerequisites

-   Node.js (v14 or higher)
-   MongoDB (Local instance or MongoDB Atlas)

### Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/nakulsinghsisodia/habit-tracker-mern
    cd "Habit Tracker"
    ```

2.  **Install Backend dependencies:**
    ```bash
    cd Backend
    npm install
    ```

3.  **Install Frontend dependencies:**
    ```bash
    cd ../frontend
    npm install
    ```

4.  **Environment Variables:**
    - Create a `.env` file in the `Backend` directory containing your MongoDB connection string, JWT Secret, and port. Example:
      ```env
      PORT=5000
      MONGO_URI=your_mongodb_connection_string
      JWT_SECRET=your_jwt_secret
      ```
    - Create a `.env` file in the `frontend` directory (if using Vite, prefix with `VITE_` for your API URL).

### Running the Application Local

You need to run both the backend and frontend servers in separate terminal windows.

**Run the Backend Server:**
```bash
cd Backend
npm run dev
# or: npx nodemon .\app.js (depending on your scripts)
```
*The backend should default to `http://localhost:5000`*

**Run the Frontend Development Server:**
```bash
cd frontend
npm run dev
```
*The frontend usually runs on `http://localhost:5173` (Vite) or `http://localhost:3000` (Create React App)*

## Technologies Used

*   **MongoDB:** Database
*   **Express.js:** Backend framework
*   **React:** Frontend library
*   **Node.js:** Runtime environment
*   **Tailwind CSS:** Styling
