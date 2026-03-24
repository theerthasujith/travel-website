const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

// 1. Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'tiger', // Replace with your actual password
    database: 'travel_agency'
});

db.connect((err) => {
    if (err) console.log("❌ Connection Error: " + err.message);
    else console.log("✅ MySQL Connected to Workbench...");
});
// This tells the server to show your index.html when you visit the site
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. The Booking Route
app.post('/book', (req, res) => {
    const { name, email, destination, date, passengers } = req.body;

    const sql = "INSERT INTO bookings (customer_name, email, destination, travel_date, passengers) VALUES (?, ?, ?, ?, ?)";
    
    db.query(sql, [name, email, destination, date, passengers], (err, result) => {
        // Inside your db.query callback (around line 34-36)
if (err) {
    console.log(err);
    return res.status(500).send("Database Error");
}

// --- ADD THIS EMAIL SECTION BELOW ---
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'theerthasujith05@gmail.com', // Your actual Gmail
        pass: 'lhmw noaf gbtr jdxa'      // Your 16-digit Google App Password
    }
});

const mailOptions = {
    from: 'your-email@gmail.com',
    to: email, // This uses the 'email' variable you got from req.body
    subject: 'Booking Confirmation',
    text: `Hello ${name}, your trip to ${destination} is confirmed!`
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log("Email error: " + error);
    } else {
        console.log("Email sent: " + info.response);
    }
});
// --- EMAIL SECTION ENDS ---

// Then your existing res.send logic follows
res.send(`...`);
      // 3. The Success Page (MUST use backticks ` ` to work)
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <style>
                    body { font-family: 'Segoe UI', sans-serif; background-color: #f0f8ff; display: flex;
                     justify-content: center; align-items: center; height: 100vh; margin: 0; }
                    .card { background: white; padding: 40px; border-radius: 20px; box-shadow: 0 10px 30px 
                    rgba(0,0,0,0.1); text-align: center; }
                    h1 { color: #2ecc71; margin-bottom: 10px; }
                    .btn { display: inline-block; margin-top: 20px; padding: 10px 25px; background: #3498db; 
                    color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
                </style>
            </head>
            <body>
                <div class="card">
                    <h1>✔ Trip Confirmed!</h1>
                    <p>Thank you <strong>${name}</strong>!</p>
                    <p>Your journey to <strong>${destination}</strong> is booked.</p>
                    <a href="/" class="btn">Return to Home</a>
                </div>
            </body>
            </html>
        `); // Closing backtick and parenthesis
    }); // Closing db.query
}); // Closing app.post

// Ensure this is at the very bottom
app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));