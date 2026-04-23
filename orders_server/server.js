const express = require("express");

const port = 3002;
const app = express();

app.get("/orders", (req, res) => {
  res.json([
    {
      id: 67,
      userId: 67,
      productId: 67,
      quantity: 1,
    },
  ]);
});

app.listen(port, () => {
  console.log(`O servidor PEDIDOS está rodando em http://localhost:${port}`);
});
