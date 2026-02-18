require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const studentRoutes = require('./routes/studentRoutes');

// Initialize Express application
const app = express();

// Connect to MongoDB
connectDB();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/**
 * METHOD OVERRIDE MIDDLEWARE
 * Allows HTML forms to use PUT and DELETE methods
 * Forms send POST with ?_method=PUT or ?_method=DELETE
 */
app.use((req, res, next) => {
  if (req.query._method) {
    req.method = req.query._method.toUpperCase();
  }
  next();
});

// Routes
app.get('/', (req, res) => {
  res.redirect('/students');
});

// Student routes
app.use('/students', studentRoutes);

// 404 handler
app.use(notFound);

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 Student Management System Started`);
  console.log(`📂 Environment: ${process.env.NODE_ENV}`);
});
