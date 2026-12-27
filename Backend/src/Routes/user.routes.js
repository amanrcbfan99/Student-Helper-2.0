const express = require("express")
const {register,login, displayCurrentUser} = require("../Controller/user.controller")
const userRouter = express.Router()
const checkCurrentUser = require("../Middleware/user.middleware")

userRouter.post("/register" , register)
userRouter.post("/login", login)
userRouter.get("/me", checkCurrentUser, displayCurrentUser)

module.exports = userRouter