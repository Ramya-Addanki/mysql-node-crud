const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'taskdb'
});


db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
    } else {
        console.log('Connected to MySQL');
    }
});





app.post('/users', (req, res) => {
    const { name, email } = req.body;

    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';

    db.query(sql, [name, email], (err, result) => {
        if (err) {
            return res.status(500).send('Error inserting data');
        }
        res.send('User added successfully');
    });
});





app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) {
            return res.status(500).send('Error fetching data');
        }
        res.json(results);
    });
});


app.get('/users/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'SELECT * FROM users WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).send('Error fetching user');
        }

        if (result.length === 0) {
            return res.status(404).send('User not found');
        }

        res.json(result[0]);
    });
});





app.put('/users/:id', (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;

    const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';

    db.query(sql, [name, email, id], (err, result) => {
        if (err) {
            return res.status(500).send('Error updating user');
        }

        if (result.affectedRows === 0) {
            return res.status(404).send('User not found');
        }

        res.send('User updated successfully');
    });
});





app.delete('/users/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'DELETE FROM users WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).send('Error deleting user');
        }

        if (result.affectedRows === 0) {
            return res.status(404).send('User not found');
        }

        res.send('User deleted successfully');
    });
});



app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});