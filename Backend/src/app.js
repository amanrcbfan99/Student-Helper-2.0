const express = require("express")
require(`dotenv`).config()
const userRouter = require("./Routes/user.routes")
const app = express()
const cors = require("cors")
const cookieParser = require("cookie-parser")


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use("/user", userRouter)
app.use(express.json())

module.exports = app