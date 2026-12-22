//Import the express module
const express = require("express");
const apiRoutes = require("./routes/api");

// Create an instance of express
const app = express();

// This will allow your express app to accept incoming body as json
// app.use(express.json())

app.use(express.urlencoded({ extended: true }));

// Will come out in exam
app.use(express.static("public"));
// Useful if your express app only serve files

//Define a middleware function
app.use((req, res, next) => {
  console.log(`Request method ${req.method}, Request URL： ${req.url}`);
  next();
});
app.use((req, res, next) => {
  console.log("Middleware 1");
  next();
});
app.use((req, res, next) => {
  console.log("Middleware 2");
  next();
});

// Application Level Middleware
app.use((req, res, next) => {
  console.log("Time: ", Date.now());
  next();
}); // This middleware is application level,because it si written at the
// root app file, it will run no matter what route is being

// Request -> What comes in
// Response -> What goes out

//Error handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something Broke!");
  next(err);
});

app.get("/error", (req, res, next) => {
  const err = new Error("Oh No! Something went Wrong !");
  next(err);
});

//Define a route
app.get("/", (req, res) => {
  res.send("Hello world!");
});

app.post("/", (req, res) => {
  res.send(`Message received: ${req.body.msg}`);
});

//Route Parameters
app.get("/users/:userID", (req, res) => {
  res.send(`User ID :${req.params.userId}`);
});

app.use("/api", apiRoutes);

app.get("/hello", (req, res) => {
  res.send("with a slash hello!");
});

// Start the server
const port = 3000; // Define the port as a constant variable
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
