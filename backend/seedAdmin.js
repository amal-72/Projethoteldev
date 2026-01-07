const mysql = require('mysql2');
const bcrypt = require('bcrypt');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'hotel_db'
});

const seedAdmin = async () => {
    db.connect(err => {
        if (err) {
            console.error('❌ Error connecting to MySQL:', err.message);
            console.log('💡 Tip: Make sure XAMPP/WAMP MySQL is running.');
            process.exit(1);
        }
        console.log('✅ Connected to MySQL database');

        const email = 'admin@hotel.com';
        const password = 'admin123';
        const name = 'Admin User';
        const role = 'admin';

        db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
            if (err) {
                console.error('Error checking user:', err);
                process.exit(1);
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            if (results.length === 0) {
                // Create new admin
                const query = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
                db.query(query, [name, email, hashedPassword, role], (err, result) => {
                    if (err) {
                        console.error('❌ Error creating admin:', err);
                    } else {
                        console.log(`✅ Admin user created: ${email} / ${password}`);
                    }
                    db.end();
                });
            } else {
                // Update existing to be admin (and reset password to be sure)
                const query = 'UPDATE users SET role = ?, password = ? WHERE email = ?';
                db.query(query, [role, hashedPassword, email], (err, result) => {
                    if (err) {
                        console.error('❌ Error updating admin:', err);
                    } else {
                        console.log(`✅ Admin user updated: ${email} / ${password}`);
                    }
                    db.end();
                });
            }
        });
    });
};

seedAdmin();
