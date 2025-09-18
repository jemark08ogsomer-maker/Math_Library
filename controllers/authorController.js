const pool = require('../config/database');


const getAllAuthor = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT author_id, author_name 
      FROM author
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const getAuthorById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      `SELECT author_id, author_name 
       FROM author WHERE author_id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Author not found!' });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new author
const createAuthor = async (req, res) => {
  const { author_name } = req.body;

  if (!author_name || author_name.trim() === '') {
    return res.status(400).json({ error: 'Author name is required' });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO author (author_name) VALUES (?)`,
      [author_name]
    );

    res.status(201).json({ 
      message: 'Author created successfully',
      author_id: result.insertId
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update author
const updateAuthor = async (req, res) => {
  const { id } = req.params;
  const { author_name } = req.body;

  if (!author_name || author_name.trim() === '') {
    return res.status(400).json({ error: 'Author name is required' });
  }

  try {
    const [result] = await pool.query(
      `UPDATE author
       SET author_name = ?
       WHERE author_id = ?`,
      [author_name, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Author not found' });
    }

    res.json({ message: 'Author updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete author
const deleteAuthor = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query(
      'DELETE FROM author WHERE author_id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Author not found!' });
    }

    res.json({ message: 'Author deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllAuthor,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
};