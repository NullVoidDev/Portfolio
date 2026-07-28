const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Servir arquivos estáticos da raiz do projeto
app.use(express.static(__dirname));

// Rota fallback para o index.html em SPAs/navegação
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[NullVoidDev Portfolio] Servidor iniciado na porta ${PORT}`);
});
