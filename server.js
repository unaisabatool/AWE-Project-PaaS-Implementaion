const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'home.html')));
app.get('/dice', (req, res) => res.sendFile(path.join(__dirname, 'views', 'dice.html')));
app.get('/drum', (req, res) => res.sendFile(path.join(__dirname, 'views', 'drum.html')));
app.get('/cv', (req, res) => res.sendFile(path.join(__dirname, 'views', 'cv.html')));
app.get('/leapchecker', (req, res) => res.sendFile(path.join(__dirname, 'views', 'leapchecker.html')));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
