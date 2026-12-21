const userModel = require("../Models/user.model")
const registerModel = require("../Models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

async function register(req, res){
    console.log("Request body:", req.body);
    const {username, email, password} = req.body
    const emailAlreadyExist = await userModel.findOne({
        email
    })
    const usernameAlreadyExist = await userModel.findOne({
        username
    })

    if(emailAlreadyExist){
        return res.status(409).json({
            message : "Email Already registered"
        })
    }
    if(usernameAlreadyExist){
        return res.status(409).json({
            message : "Username Already Taken"
        })
    }
    
    const hashPassword = await bcrypt.hash(password, 10)

    const user = await registerModel.create({
    username,
    email,
    password: hashPassword
})

    const token = jwt.sign({
        id : user.id},
        process.env.JWT_SECRET
    )

    res.status(201).json({ 
        message : "User Registered successfully",
        user,
    })
}

module.exports = register