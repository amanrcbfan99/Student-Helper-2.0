
const jwt = require("jsonwebtoken")
const userModel = require("../Models/user.model")

async function checkCurrentUser(req, res, next) {
    try {

        const token = req.cookies["login-cookie"]

        if (!token) {
            return res.status(401).json({
                message: "Login first"
            })
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        const user = await userModel.findById(decoded.id).select("-password")

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            })
        }

        req.user = user

        next()

    } catch (error) {
        console.log(error)
        return res.status(401).json({
            message: "Unauthorized"
        })
    }
}

module.exports = checkCurrentUser
