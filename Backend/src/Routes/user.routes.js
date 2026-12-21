const express = require("express")
const register = require("../Controller/user.controller")
const userRouter = express.Router()

userRouter.post("/auth" , register)

module.exports = userRouter