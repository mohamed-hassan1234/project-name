const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const PostRoute = require("./router/post.route.js")
const app = express()


app.use(express.json())
app.use(cors())
app.use("/api", PostRoute)
mongoose.connect("mongodb://localhost:27017/Smallapp", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})

app.get("/", (req, res) => {
  res.send("Hello World!")
})


app.listen(9003, () => {
  console.log("Server is running on port 9003")
})