const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'db', 'registros.json');

app.use(express.json());
app.use(express.static('public'));

app.post('/registrar', (req, res) => {
  const registros = JSON.parse(fs.readFileSync(DB_PATH));
  registros.push(req.body);
  fs.writeFileSync(DB_PATH, JSON.stringify(registros, null, 2));
  res.sendStatus(200);
});

app.get('/registros', (req, res) => {
  const registros = JSON.parse(fs.readFileSync(DB_PATH));
  res.json(registros);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
