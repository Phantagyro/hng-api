const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

app.get('/health', (req, res) => {
  res.json({ message: 'healthy' });
});

app.get('/me', (req, res) => {
  res.json({
    name: 'Jamiu Adeniran',
    email: 'jamiuadeniran195@gmail.com',
    github: 'https://github.com/Phantagyro'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
