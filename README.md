# AgriDetectAI - Full Stack Application

This project is a full-stack web application for detecting diseases in wheat and pumpkin crops using AI. It features a React frontend and a Node.js/Express backend.

## Project Structure

-   `/frontend`: Contains the React single-page application built with Vite.
-   `/backend`: Contains the Node.js API server for user authentication and other services.

## Prerequisites

-   [Node.js](https://nodejs.org/) (v16 or later recommended)
-   An API key from [OpenWeatherMap](https://openweathermap.org/price) for the weather feature.

## How to Run the Full Application

To run this project, you need to have both the backend and frontend servers running concurrently in two separate terminals.

### 1. Backend Setup

First, set up and run the backend server.

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Run the server
npm start
```
The backend will be running on `http://localhost:8000`.

### 2. Frontend Setup

Next, set up the frontend.

**Important:** Before running the frontend, you need to configure the weather API key.

1.  Create a file named `.env.local` inside the `frontend` directory.
2.  Add your OpenWeatherMap API key to this file:
    ```
    VITE_OPENWEATHER_API_KEY=your_api_key_here
    ```

Now, you can run the frontend server.

```bash
# In a new terminal, navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```
The frontend application will be available at `http://localhost:5173`.

You can now open your browser to `http://localhost:5173` to use the application. The frontend will automatically connect to the backend running on port 8000.
