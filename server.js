const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();

// 1. Connect to your SQL Database
const db = new sqlite3.Database('./travel_agency.db');

// 2. Middleware to read the form data
app.use(express.urlencoded({ extended: true }));

// 3. Serve your HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 4. THE BRIDGE: Handle the form submission
app.post('/book', (req, res) => {
    const { name, email, destination } = req.body;
    
    const sql = `INSERT INTO bookings (name, email, destination) VALUES (?, ?, ?)`;
    
    db.run(sql, [name, email, destination], (err) => {
        if (err) {
            console.error(err.message);
            return res.send("Internal Server Error");
        }
        res.send(`<h1>Success!</h1><p>Thank you ${name}, your trip to ${destination} is booked!</p><a href="/">Go Back</a>`);
    });
});

// 5. Start the server
app.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});
