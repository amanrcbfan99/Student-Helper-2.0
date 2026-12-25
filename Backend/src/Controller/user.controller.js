const userModel = require("../Models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const crypto = require("crypto")


async function register(req, res){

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

    const otp = crypto.randomInt(100000, 999999).toString()
    
    const hashPassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({
    username,
    email,
    password: hashPassword
})

    const token = jwt.sign({
        id : user._id},
        process.env.JWT_SECRET
    )

    res.status(201).json({ 
        message : "User Registered successfully",
        user,
    })
}
async function login(req, res){
    
    const {usernameOrEmail, password}= req.body
    try {
        const userExists = await userModel.findOne({
        $or : [
        {email : usernameOrEmail},
        {username : usernameOrEmail}
        ]
    })
    if(!userExists){
        return res.status(404).json({
            message : "User not found"
        })
    }
    console.log("Entered password:", password)
    console.log("Stored password:", userExists.password)
    console.log("username or email :", usernameOrEmail)

    const passValid = await bcrypt.compare(password, userExists.password)
    if(!passValid){
        return res.status(401).json({
            message : "Incorrect password"
        })
    }

    const token = jwt.sign({
        id : userExists._id
    }, process.env.JWT_SECRET)

    res.cookie("login-cookie", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/"
    })
    res.status(200).json({
        message : "Logged in succesfully"
    })
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message : "Something went wrong during login"
        })
    }
    
}

module.exports = {register,login}