const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────

// Parse incoming JSON request bodies
app.use(express.json());

// Enable Cross-Origin Resource Sharing for the React frontend
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5123',
    credentials: true,
  })
);

// ─── Routes ───────────────────────────────────────────────────────────────────

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Blog Post API is running 🚀' });
});

// Auth routes        – Step 2
app.use('/api/auth', require('./routes/authRoutes'));

// Post routes        – Step 3
app.use('/api/posts', require('./routes/postRoutes'));

// Comment routes     – Step 4
app.use('/api/comments', require('./routes/commentRoutes'));

// ─── Error Handler ────────────────────────────────────────────────────────────
// Must be registered AFTER all routes
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
