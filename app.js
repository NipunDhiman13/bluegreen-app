const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
const version = process.env.COLOR || "blue";

app.get("/", (_, res) => {
  res.send(`<h1>Hello from ${version}!</h1>`);
});

app.listen(port, () => console.log(`Running ${version} on port ${port}`));
