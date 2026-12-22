const express = require('express')
const mongoose = require('mongoose')

const showRoutes = require("./routes/shows_routes")

const app = express()
const PORT = 3000

app.use("/shows", showRoutes)

mongoose
    .connect("mongodb+srv://junxuan26o_db_user:BuHlxKXQAuNg7o4i@b19-junxuan.lttzh1c.mongodb.net/netflix")
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, () => console.log(`Server is listening at http://localhost:${PORT}`))
    })
    .catch((e) => console.log(e))