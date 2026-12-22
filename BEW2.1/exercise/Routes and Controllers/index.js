const express = require("express");
const router = require("./routes/author_routes");

const app = express();
const port = 3000;

app.use("/", router);

app.listen(port, () => {
  console.log(`Bookstore API is running at http://localhost:${port}`);
});