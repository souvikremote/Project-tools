const express = require('express');
const cors = require('cors');
const db = require('./database/connection'); // Database connection
const apiRoutes = require('./routes/api');

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.send('COLC Backend is ready. Please use the /api routes.');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log('This is a scaffolded project. Please run "npm install" and then "npm run dev" to start the server locally.');
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      return console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});