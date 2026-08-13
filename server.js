const express = require("express");
const fs = require("fs");
const path = require("path");
const Papa = require("papaparse");

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get("/api/horarios", (req, res) => {
  const csvFilePath = path.join(__dirname, "Consultar-Horário.csv");
  const file = fs.readFileSync(csvFilePath, "utf8");

  const parsed = Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
  });

  res.json(parsed.data);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
