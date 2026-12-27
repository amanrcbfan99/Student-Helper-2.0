const mongoose = require("mongoose")

const userSchema= new mongoose.Schema(
    {
        username : {
            type : String,
            required : true,
            unique : true,
            lowercase: true,
            trim: true
        },
        email  :{
            type : String,
            required : true,
            unique : true,
            lowercase: true,
            trim: true
        }, 
        password : {
            type : String,
            trim: true,
            required : true,
        },
        role : {
            type : String,
            enum: ["user", "admin"],
            default: "user"
        },
        avtar : {
            type : String,
            default : ""
        },
        isEmailVerified : {
            type  :Boolean,
            default : false
        },
        iSUserActive : {
            type : Boolean,
            default : true
        },
        course : {
            type : String,
            default : ""
        },
        AcedmicLevel : {
            type : String,
            enum : ["semester", "class"],
            default : "semester"
        },
        Instution : {
            type : String,
            enum : ["College", "University", "School"],
            default : "College"
        }, 
        loyalityPoints : {
            type : String,
            default : "0"

        }
    }
)

const userModel = mongoose.model("user", userSchema)

module.exports = userModel