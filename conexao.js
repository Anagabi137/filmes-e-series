const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = 3000;

// Conexão com o MySQL
const dbConfig = {
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'ADMsenha!',  // troque pela sua senha
  database: 'series'
};

// Permitir que o front-end receba JSON
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rota para listar séries
app.get('/api/series', async (req, res) => {
  try {
    const conexao = await mysql.createConnection(dbConfig);
    const [rows] = await conexao.execute('SELECT * FROM catalogo');
    await conexao.end();
    res.json(rows);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// Rota para adicionar série
app.post('/api/series', async (req, res) => {
  const { titulo, genero, ano } = req.body;
  try {
    const conexao = await mysql.createConnection(dbConfig);
    await conexao.execute('INSERT INTO catalogo (titulo, genero, ano) VALUES (?, ?, ?)', [titulo, genero, ano]);
    await conexao.end();
    res.json({ mensagem: 'Série adicionada com sucesso!' });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// Rota para deletar série
app.delete('/api/series/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const conexao = await mysql.createConnection(dbConfig);
    await conexao.execute('DELETE FROM catalogo WHERE id = ?', [id]);
    await conexao.end();
    res.json({ mensagem: 'Série deletada com sucesso!' });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.listen(PORT, () => console.log(`Servidor de séries rodando em http://localhost:${PORT}`));
