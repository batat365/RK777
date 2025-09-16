const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public"))); // Serve os arquivos estáticos (html, css, js)

// Rota principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "chat.html"));
});

// Rota que responde mensagens
app.post("/chat", (req, res) => {
  const { message } = req.body;

  // Simulação de resposta automática
  res.json({
    reply: `Atendente: recebi sua mensagem -> "${message}"`,
  });
});

// Rodar servidor na porta 1550
app.listen(1550, () => {
  console.log("🚀 Servidor rodando em http://localhost:1550");
});
