const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./travel_agency.db');

// This code creates your SQL table to store travel bookings
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    destination TEXT
  )`);
  console.log("Success! Your SQL Database 'travel_agency.db' is created.");
});