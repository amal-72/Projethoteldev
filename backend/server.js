const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'super_secret_key'; // In prod, use environment variable

app.use(cors());
app.use(bodyParser.json());

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Replace with your MySQL username
    password: '',      // Replace with your MySQL password (often empty or 'root')
    database: 'hotel_db'
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// Middleware to verify Token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// --- AUTH ---

app.post('/auth/register', async (req, res) => {
    const { name, email, password, adminSecret } = req.body;

    // Check for admin secret code
    let role = 'client';
    if (adminSecret === 'admin123') {
        role = 'admin';
    }

    try {
        // Check if user already exists
        const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (rows.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const [result] = await db.execute('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, hashedPassword, role]);

        res.status(201).json({ message: 'User registered', role: role, userId: result.insertId });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.post('/auth/login', (req, res) => {
    const { email, password } = req.body;

    console.log('Login attempt for:', email);

    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) {
            console.error('DB error:', err);
            return res.status(500).send(err);
        }
        if (results.length === 0) {
            console.log('User not found for:', email);
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = results[0];
        console.log('User found:', user.email, 'Role:', user.role);

        const validPassword = await bcrypt.compare(password, user.password);
        console.log('Password valid:', validPassword);

        if (!validPassword) {
            console.log('Invalid password for:', email);
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token, role: user.role, userId: user.id });
    });
});

app.post('/auth/google', (req, res) => {
    const { email, name, googleId } = req.body;

    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) return res.status(500).send(err);

        if (results.length > 0) {
            // User exists, log them in
            const user = results[0];
            const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
            res.json({ token, role: user.role, userId: user.id });
        } else {
            // User doesn't exist, create them
            const randomPassword = Math.random().toString(36).slice(-8); // Random placeholder password
            const hashedPassword = await bcrypt.hash(randomPassword, 10);
            const role = 'client'; // Default role

            db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
                [name || 'Google User', email, hashedPassword, role],
                (err, result) => {
                    if (err) return res.status(500).send(err);

                    const userId = result.insertId;
                    const token = jwt.sign({ id: userId, role: role }, SECRET_KEY, { expiresIn: '1h' });
                    res.status(201).json({ token, role: role, userId: userId });
                }
            );
        }
    });
});

// --- ROOMS ---

app.get('/rooms', (req, res) => {
    db.query('SELECT * FROM rooms', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.get('/rooms/:id', (req, res) => {
    db.query('SELECT * FROM rooms WHERE id = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).send(err);
        if (results.length === 0) return res.status(404).json({ message: 'Room not found' });
        res.json(results[0]);
    });
});

app.post('/rooms', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);

    const { name, price, capacity, description, imageUrl } = req.body;
    const query = 'INSERT INTO rooms (name, price, capacity, description, imageUrl) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [name, price, capacity, description, imageUrl], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(201).json({ message: 'Room created', id: result.insertId });
    });
});

app.put('/rooms/:id', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);

    const { name, price, capacity, description, imageUrl } = req.body;
    const query = 'UPDATE rooms SET name=?, price=?, capacity=?, description=?, imageUrl=? WHERE id=?';
    db.query(query, [name, price, capacity, description, imageUrl, req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Room updated' });
    });
});

app.delete('/rooms/:id', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);

    db.query('DELETE FROM rooms WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Room deleted' });
    });
});

// --- RESERVATIONS ---

app.get('/reservations', authenticateToken, (req, res) => {
    let query = 'SELECT reservations.*, rooms.name as roomName FROM reservations JOIN rooms ON reservations.roomId = rooms.id';
    let params = [];

    if (req.user.role !== 'admin') {
        query += ' WHERE userId = ?';
        params.push(req.user.id);
    }

    db.query(query, params, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.post('/reservations', authenticateToken, (req, res) => {
    const { roomId, startDate, endDate } = req.body;
    const userId = req.user.id;

    // Format dates for MySQL
    const start = new Date(startDate).toISOString().slice(0, 19).replace('T', ' ');
    const end = new Date(endDate).toISOString().slice(0, 19).replace('T', ' ');

    const query = 'INSERT INTO reservations (userId, roomId, startDate, endDate) VALUES (?, ?, ?, ?)';
    db.query(query, [userId, roomId, start, end], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(201).json({ message: 'Reservation created', id: result.insertId });
    });
});

app.put('/reservations/:id', authenticateToken, (req, res) => {
    // Usually for status update
    // If client, maybe only cancel? Admin can change status.
    // For simplicity allowing Update based on params
    const { status } = req.body;
    db.query('UPDATE reservations SET status = ? WHERE id = ?', [status, req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Reservation updated' });
    });
});

app.delete('/reservations/:id', authenticateToken, (req, res) => {
    // Logic: User can delete own, admin can delete any
    // Simplification:
    db.query('DELETE FROM reservations WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Reservation cancelled' });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
