const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// DB file path (local SQLite file)
const dbPath = path.join(__dirname, 'database.sqlite');

// Open database connection
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Create documents table if it doesn't exist
db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS documents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      filepath TEXT NOT NULL,
      filesize INTEGER NOT NULL,
      created_at TEXT NOT NULL
    )`,
    (err) => {
      if (err) {
        console.error('Error creating documents table:', err.message);
      } else {
        console.log('documents table is ready.');
      }
    }
  );
});

module.exports = db;
