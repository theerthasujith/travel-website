require('dotenv').config();
const mysql = require('mysql2');
const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// 1. Setup the connection to MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'tiger', // Ensure this is your correct password
    database: 'travel_agency'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err.message);
        return;
    }
    console.log('Successfully connected to MySQL Workbench!');
});

// 2. The Booking Route
app.post('/book', (req, res) => {
    // 1. Capture the data from your HTML form
    const { name, email, destination, date, passengers } = req.body;

    // 2. MYSQL: Save details to your 'bookings' table
    const sql = 'INSERT INTO bookings (customer_name, email, destination, travel_date, passengers) VALUES (?, ?, ?, ?, ?)';
    
    db.query(sql, [name, email, destination, date, passengers], (err, result) => {
        if (err) {
            console.error("Database Error:", err.message);
            return res.status(500).send("Error saving booking to database.");
        }

        // --- UPDATED EMAIL LOGIC ---
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER, // Gets email from .env
                pass: process.env.EMAIL_PASS  // Gets password from .env
            }
        });
        
        // 4. EMAIL: Define the content
        const mailOptions = {
            from: 'theerthasujith05@gmail.com',
            to: email, // This sends it to the customer
            subject: `Booking Confirmed: ${destination}`,
            html: `
                <h3>Hello ${name},</h3>
                <p>Your trip to <b>${destination}</b> is confirmed!</p>
                <ul>
                    <li>Date: ${date}</li>
                    <li>Passengers: ${passengers}</li>
                </ul>
                <p>Enjoy your vacation!</p>`
        };

        // 5. Send the mail
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("Email Error:", error);
            } else {
                console.log('Confirmation sent to: ' + email);
            }
        });

        // 6. Final success message to the browser
        res.send(`<h1>Success!</h1><p>Booking confirmed for ${name}. A confirmation email has been sent to ${email}.</p>`);
    });
});

// Start the server
app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});