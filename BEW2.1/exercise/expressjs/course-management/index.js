const express = require("express");
const mongoose = require("mongoose");
const route = require("./routes/route");
const courses_routes = require("./routes/courses-routes")
require("dotenv").config()

const app = express();
const PORT = 3000;

app.use("/instructor", route);
app.use("/course", courses_routes)

mongoose
  .connect(
    process.env.MONGO_DB_URI,
  )
  .then(() => {
    console.log("MongooseDB Connected");
    app.listen(PORT, async () => {
      console.log(`Server is running http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));
