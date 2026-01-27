const express = require("express");
const app = express();
const port = 3000;

app.get("/", (request, response) => {
  response.send("Server started");
});

app.listen(port, () => {
  console.log(`Start app on http://localhost:${port}`);
});
