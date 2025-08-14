const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Route: GET /  -> send homepage
app.get('/', (req, res) => {
  // Use an absolute path to send the file
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route: GET /contact  -> send contact page
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});