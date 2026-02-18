const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


const userSchema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            require: true,
            min: [3, "First name must be at least 3 characters long"],
            trim: true
        },
        lastname: {
            type: String,
            min: [3, "Last name must be at least 3 characters long"],
            trim: true
        }
    },
    email: {
        type: String,
        require: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        require: true,
        min: [6, "Password must be at least 6 characters long"],
        select: false
    },
    socketId: {
        type: String,
    }
}, { timestamps: true })

userSchema.methods.generateAuthToken = function () {
    const token = jwt.sign({ id: this._id }, process.env.JWT_SECRET, { expiresIn: "1h" })
    return token
}

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}

userSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10)
}

const userModel = mongoose.model("user", userSchema)

module.exports = userModel
