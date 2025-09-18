const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (HTML, CSS, images)
app.use(express.static(path.join(__dirname)));

// Home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'food.html'));
});

app.listen(PORT, () => {
  console.log(`Foodblog app running at http://localhost:${PORT}`);
});
