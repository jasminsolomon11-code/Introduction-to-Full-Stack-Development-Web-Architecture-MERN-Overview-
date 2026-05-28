const express = require('express');
const app = express();
const PORT = 5000;

// Middleware to allow the frontend browser client to connect across ports safely
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Basic API route returning system architecture data
app.get('/api/status', (req, res) => {
  return res.status(200).json({
    status: "Online",
    layer: "Backend Server (Node.js/Express)",
    databaseConnection: "Conceptual (MongoDB Stack ready)",
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend engine listening on http://localhost:${PORT}`);
});