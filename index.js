const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Welcome to the backend!');
});

app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running successfully' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
