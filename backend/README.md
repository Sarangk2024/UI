# AgriDetectAI - Backend

This is the Node.js backend for the AgriDetectAI project. It provides user authentication (login/register) and can be extended for other functionalities.

## Tech Stack

- **Node.js**
- **Express.js** for the API server
- **SQLite** as the file-based database
- **bcrypt** for password hashing
- **JSON Web Tokens (JWT)** for authentication
- **CORS** for cross-origin resource sharing

## Setup and Running

### 1. Navigate to the Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
If you haven't already, install the necessary packages:
```bash
npm install
```

### 3. Run the Server
This command will start the backend server, which will run on `http://localhost:8000`. It will also automatically create the `database.db` file if it doesn't exist.
```bash
npm start
```
