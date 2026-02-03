const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./database.js");

const app = express();
app.use(cors());
app.use(express.json());

// In a real production app, use a long, complex, secret key from environment variables
const JWT_SECRET = "your-super-secret-key-that-is-long-and-secure";

const HTTP_PORT = 8000;

// Start server
app.listen(HTTP_PORT, () => {
    console.log(`Server running on http://localhost:${HTTP_PORT}`);
});

// ====== API ENDPOINTS ======

// Register endpoint
app.post("/api/register", (req, res, next) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password){
        return res.status(400).json({"error": "Please provide name, email, and password."});
    }

    const saltRounds = 10;
    bcrypt.hash(password, saltRounds, (err, hash) => {
        if (err) {
            return res.status(500).json({"error": "Error hashing password."});
        }

        const insert = 'INSERT INTO users (name, email, password) VALUES (?,?,?)';
        db.run(insert, [name, email, hash], function (err, result) {
            if (err){
                if (err.message.includes("UNIQUE constraint failed")) {
                    return res.status(409).json({"error": "Email already exists."});
                }
                return res.status(400).json({"error": err.message});
            }
            res.json({
                "message": "success",
                "data": { "id" : this.lastID }
            });
        });
    });
});

// Login endpoint
app.post("/api/login", (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ "error": "Please provide email and password." });
    }

    const sql = "SELECT * FROM users WHERE email = ?";
    db.get(sql, [email], (err, row) => {
        if (err) {
            return res.status(400).json({"error": err.message});
        }
        if (!row) {
            return res.status(404).json({"error": "User not found."});
        }

        bcrypt.compare(password, row.password, (err, result) => {
            if (err) {
                return res.status(500).json({"error": "Error comparing passwords."});
            }
            if (!result) {
                return res.status(401).json({"error": "Incorrect password."});
            }

            // Passwords match, create JWT
            const token = jwt.sign({ id: row.id, email: row.email }, JWT_SECRET, { expiresIn: '1h' });
            
            res.json({
                "message": "success",
                "token": token,
                "user": {
                    id: row.id,
                    name: row.name,
                    email: row.email
                }
            });
        });
    });
});


// Default response for any other request
app.use(function(req, res){
    res.status(404).json({"error": "Not found"});
});
