// Step 1 (import express)
const express = require("express");
//(import route)
const router = require("./routes/route");

// Create the express app
const app = express();
//Declare the port as a variable
const port = 3000;
// Use the router imported at root path ('/')
app.use("/", router);

// Start the app -> .listen(?)
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});