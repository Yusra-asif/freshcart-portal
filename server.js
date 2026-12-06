const express = require('express');
const multer = require('multer');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = 3000;

const fs = require('fs');

// Automatically create the uploads folder if it doesn't exist
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// 1. Setup Database
const db = new sqlite3.Database('./database.db');
db.run(`CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference TEXT UNIQUE,
    type TEXT,
    description TEXT,
    name TEXT,
    email TEXT,
    phone TEXT,
    photo TEXT,
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

// 2. Setup File Uploads (Multer)
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') cb(null, true);
        else cb(new Error('Only JPEG and PNG images are allowed'));
    }
});

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); // Serve CSS/JS
app.use('/uploads', express.static('uploads')); // Serve uploaded photos

// 3. Server Route for Form Submission
app.post('/api/submit', upload.single('photo'), (req, res) => {
    const { type, description, name, email, phone } = req.body;
    
    // Server-side validation
    if (!type || !description || !name || !email || !phone || !req.file) {
        return res.status(400).json({ error: "Missing required fields or photo." });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format." });
    }

    // Generate Reference Number (e.g., FC-2026-A1B2)
    const reference = `FC-2026-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    // Save to Database
    const sql = `INSERT INTO requests (reference, type, description, name, email, phone, photo) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.run(sql, [reference, type, description, name, email, phone, req.file.filename], function(err) {
        if (err) {
            return res.status(500).json({ error: "Database error." });
        }
        res.json({ success: true, reference: reference });
    });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));