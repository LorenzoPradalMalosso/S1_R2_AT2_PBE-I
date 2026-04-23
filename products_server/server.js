const express = require("express");

const port = 3001;
const app = express();

app.get("/products", (req, res) => {
  res.json([
    {
      id: 67,
      name: "Mouse Logitekkkkk",
      price: 67.67,
      stock: 6767,
    },
  ]);
});

app.listen(port, () => {
  console.log(`O servidor PRODUTOS está rodando em http://localhost:${port}`);
});
