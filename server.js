const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

app.use(express.static(__dirname, { index: false }));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "Project-data-Base.html"));
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, "Project-data-Base.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
