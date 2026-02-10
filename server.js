const express = require("express");

const app = express();
app.use(express.json());

let clientes = [];
let nextId = 1;

// Health check
app.get("/", (req, res) => {
  res.json({ ok: true, message: "API online" });
});

// GET /clientes - listar
app.get("/clientes", (req, res) => {
  res.json(clientes);
});

// GET /clientes/:id - buscar por id
app.get("/clientes/:id", (req, res) => {
  const id = Number(req.params.id);
  const cliente = clientes.find((c) => c.id === id);

  if (!cliente) return res.status(404).json({ mensagem: "Cliente não encontrado" });

  res.json(cliente);
});

// POST /clientes - criar
app.post("/clientes", (req, res) => {
  const { nome, cidade } = req.body;

  if (!nome || !cidade) {
    return res.status(400).json({ mensagem: "Informe nome e cidade" });
  }

  const novoCliente = { id: nextId++, nome, cidade };
  clientes.push(novoCliente);

  res.status(201).json(novoCliente);
});

// PUT /clientes/:id - atualizar
app.put("/clientes/:id", (req, res) => {
  const id = Number(req.params.id);
  const { nome, cidade } = req.body;

  const cliente = clientes.find((c) => c.id === id);
  if (!cliente) return res.status(404).json({ mensagem: "Cliente não encontrado" });

  if (!nome || !cidade) {
    return res.status(400).json({ mensagem: "Informe nome e cidade" });
  }

  cliente.nome = nome;
  cliente.cidade = cidade;

  res.json(cliente);
});

// DELETE /clientes/:id - remover
app.delete("/clientes/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = clientes.length;
  clientes = clientes.filter((c) => c.id !== id);

  if (clientes.length === before) {
    return res.status(404).json({ mensagem: "Cliente não encontrado" });
  }

  res.json({ mensagem: "Cliente removido" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
