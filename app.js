// app.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello Mr.Shah from AWS CodeBuild + Docker + Node.js!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

