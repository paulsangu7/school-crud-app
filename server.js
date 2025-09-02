const express = require('express');
const mysql = require('mysql2');
const app = express();
app.use(express.json());

// DB Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'P@ulo200',
  database: 'schoolDB'
});

// Add student
app.post('/students', (req, res) => {
  const { name, email } = req.body;
  db.query(
    'INSERT INTO Students (name, email) VALUES (?, ?)',
    [name, email],
    (err, result) => {
      if (err) throw err;
      res.json({ message: 'Student added', id: result.insertId });
    }
  );
});

// List students
app.get('/students', (req, res) => {
  db.query('SELECT * FROM Students', (err, rows) => {
    if (err) throw err;
    res.json(rows);
  });
});

// Update student
app.put('/students/:id', (req, res) => {
  const { name, email } = req.body;
  db.query(
    'UPDATE Students SET name=?, email=? WHERE student_id=?',
    [name, email, req.params.id],
    (err) => {
      if (err) throw err;
      res.json({ message: 'Student updated' });
    }
  );
});

// Delete student
app.delete('/students/:id', (req, res) => {
  db.query(
    'DELETE FROM Students WHERE student_id=?',
    [req.params.id],
    (err) => {
      if (err) throw err;
      res.json({ message: 'Student deleted' });
    }
  );
});

app.listen(3000, () => console.log('Server running on port 3000'));
