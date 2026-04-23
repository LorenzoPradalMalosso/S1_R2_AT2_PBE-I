const express = require("express");

const port = 3000;
const app = express();

app.get("/users", (req, res) => {
  res.json([
    {
      id: 67,
      name: "Murilo Dovigo",
      email: "murilo.dovigo@gmail.com",
    },
  ]);
});

app.listen(port, () => {
  console.log(`O servidor USUÁRIOS está rodando em http://localhost:${port}`);
});
