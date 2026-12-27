const userModel = require("../Models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const crypto = require("crypto")
const nodeMailer = require("nodemailer")
// const transporter = nodeMailer.createTransport({
    
//     host : "smtp-relay.brevo.com",
//     port : 587,
//     secure : false,


//     auth :{
//         user : process.env.BREVO_SMTP_USER,
//         pass : process.env.BREVO_SMTP_KEY
//     }

// })
// async function registerVerification(req, res){

    
//     const otp = crypto.randomInt(100000, 1000000).toString()
//     otp = generatedOTP
//     await transporter.sendMail({
//     from: process.env.SENDER_EMAIL,
//     to: email,
//     subject: "OTP Verification",
//     text: `Your OTP is : ${otp}`
// })
// }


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

    res.cookie("login-cookie", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/"
    })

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
async function displayCurrentUser(req, res){
    try{
        return res.status(200).json({
            userData : req.user
        })
    }
    catch (error){
        res.status(500).json(
            error
        )
    }
}

module.exports = {register,login, displayCurrentUser}