
// backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/auth');

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json()); // Important: parses JSON body

// Routes
app.use('/api', authRoutes);

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
