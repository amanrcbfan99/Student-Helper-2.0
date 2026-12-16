const express = require("express")
require(`dotenv`).config()
const userRouter = require("./Routes/user.routes")
const app = express()
app.use(express.json());
app.use("/user", userRouter)

module.exports = app