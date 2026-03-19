const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Main route - serve the calculator
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check endpoint (useful for Railway)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Super Calculator is running!' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
  ╔═══════════════════════════════════════════════════╗
  ║                                                   ║
  ║   ███████╗██╗   ██╗██████╗ ███████╗██████╗       ║
  ║   ██╔════╝██║   ██║██╔══██╗██╔════╝██╔══██╗      ║
  ║   ███████╗██║   ██║██████╔╝█████╗  ██████╔╝      ║
  ║   ╚════██║██║   ██║██╔═══╝ ██╔══╝  ██╔══██╗      ║
  ║   ███████║╚██████╔╝██║     ███████╗██║  ██║      ║
  ║   ╚══════╝ ╚═════╝ ╚═╝     ╚══════╝╚═╝  ╚═╝      ║
  ║                                                   ║
  ║   CALCULATOR // INDUSTRIAL GRADE MATHEMATICS      ║
  ║                                                   ║
  ║   Server running on port ${PORT}                     ║
  ║   http://localhost:${PORT}                           ║
  ║                                                   ║
  ╚═══════════════════════════════════════════════════╝
  `);
});
