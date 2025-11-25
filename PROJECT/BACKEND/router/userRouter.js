const express = require("express")
const userRouter = express.Router()

const { registerUser, getUser, removeUser, loginUser } = require("../controller/userController")

userRouter.post("/register" , registerUser)
userRouter.get("/users" , getUser)
userRouter.delete("/remove/:id" , removeUser)
userRouter.post("/login" , loginUser)

module.exports = userRouter