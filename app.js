const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const authorRoutes = require('./routes/authorRoutes');
const bookRoutes = require('./routes/bookRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send("John Paul Cambiado");
});

// Endpoint routes
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/author', authorRoutes);
app.use('/api/book', bookRoutes);
app.use('/api/admin', adminRoutes); // admin routes

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
