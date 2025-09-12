// Import required packages
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// --- Database Connection ---
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected... ✅');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

connectDB();

// --- A simple test route ---
app.get('/', (req, res) => {
  res.send('API is running...');
});

// --- Mount Routers ---
const issueRoutes = require('./routes/issueRoutes');
const authRoutes = require('./routes/authRoutes'); // Import auth routes

app.use('/api/issues', issueRoutes);
app.use('/api/auth', authRoutes); // Mount auth routes

// --- Start the server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT} 🔥`));