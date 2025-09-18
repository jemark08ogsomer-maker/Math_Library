const pool = require('../config/database');

// CREATE Book
const createBook = async (req, res) => {
  const { book_name, author_id, year_published, description, preview, file_path } = req.body;

  try {
    const [result] = await pool.query(
      `INSERT INTO book (book_name, author_id, year_published, description, preview, file_path) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [book_name, author_id, year_published, description, preview, file_path]
    );

    res.status(201).json({ message: 'Book created successfully', bookId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ All Books
const getAllBooks = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM book');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ Single Book by ID
const getBookById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query('SELECT * FROM book WHERE book_id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE Book
const updateBook = async (req, res) => {
  const { id } = req.params;
  const { book_name, author_id, year_published, description, preview, file_path } = req.body;

  try {
    const [result] = await pool.query(
      `UPDATE book 
       SET book_name = ?, author_id = ?, year_published = ?, description = ?, preview = ?, file_path = ?
       WHERE book_id = ?`,
      [book_name, author_id, year_published, description, preview, file_path, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json({ message: 'Book updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE Book
const deleteBook = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query('DELETE FROM book WHERE book_id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook
};