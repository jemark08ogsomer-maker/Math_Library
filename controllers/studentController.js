const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const getAllStudent = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT student_id, first_name, last_name, username, email, created_at, updated_at 
      FROM student
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get student by ID
const getStudentById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(`
      SELECT student_id, first_name, last_name, username, email, created_at, updated_at 
      FROM student WHERE student_id = ?
    `, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Student not found!' });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Register student
const createStudent = async (req, res) => {
  const { first_name, last_name, username, email, password } = req.body;

  // Validate required fields
  const requiredFields = { first_name, last_name, username, email, password };
  for (const [key, value] of Object.entries(requiredFields)) {
    if (!value || value.trim() === '') {
      return res.status(400).json({ error: `${key.replace('_', ' ')} is required.` });
    }
  }

  // Enforce CBSUA email
  if (!email.endsWith('@cbsua.edu.ph')) {
    return res.status(400).json({ error: 'Email must be a valid CBSUA email (@cbsua.edu.ph)' });
  }

  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    // Check if username already exists
    const [existing] = await conn.query('SELECT username FROM student WHERE username = ?', [username]);
    if (existing.length > 0) {
      await conn.rollback();
      return res.status(400).json({ error: 'Username already taken' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await conn.query(
      `INSERT INTO student (first_name, last_name, username, email, password)
       VALUES (?, ?, ?, ?, ?)`,
      [first_name, last_name, username, email, hashedPassword]
    );

    await conn.commit();

    res.status(201).json({ 
      message: 'Student Registered Successfully'
    });

  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
};


const updateStudent = async (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, username, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      `UPDATE student 
       SET first_name = ?, last_name = ?, username = ?, email = ?, password = ?
       WHERE student_id = ?`,
      [first_name, last_name, username, email, hashedPassword, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ message: 'Student updated successfully' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete student
const deleteStudent = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query('DELETE FROM student WHERE student_id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found!' });
    }

    res.json({ message: 'Student deleted successfully.' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login student
const loginStudent = async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await pool.query(
      'SELECT * FROM student WHERE username = ?',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const student = rows[0];

    // Enforce CBSUA email check
    if (!student.email.endsWith('@cbsua.edu.ph')) {
      return res.status(403).json({ error: 'Only CBSUA emails (@cbsua.edu.ph) are allowed' });
    }

    const isMatch = await bcrypt.compare(password, student.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const token = jwt.sign(
      {
        student_id: student.student_id,
        username: student.username
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRATION_TIME || '12h' }
    );

    res.json({ token });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllStudent,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  loginStudent
};