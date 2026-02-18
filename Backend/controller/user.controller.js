const blacklistTokenModel = require("../models/blacklistToken.model")
const userModel = require("../models/user.model")
const userServices = require("../services/user.services")
const { validationResult } = require("express-validator")

const register = async (req, res, next) => {

    const error = validationResult(req)

    if (!error.isEmpty()) {
        return res.status(400).json({ message: "Validation error", error: error.array() })
    }

    const { fullname, email, password } = req.body

    const isUserExist = await userModel.findOne({ email })
    if (isUserExist) {
        return res.status(400).json({ message: "User already exists" })
    }

    const hashPassword = await userModel.hashPassword(password)
    const user = await userServices.createUser({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashPassword
    })

    const token = await user.generateAuthToken()
    res.status(201).json({ message: "User registered successfully", user, token })
}

const login = async (req, res, next) => {
    const error = validationResult(req)

    if (!error.isEmpty()) {
        return res.status(400).json({ message: "Validation error", error: error.array() })
    }

    const { email, password } = req.body

    const user = await userModel.findOne({ email }).select("+password")

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
    }

    const isPasswordValid = await user.comparePassword(password)

    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" })
    }

    const token = await user.generateAuthToken()

    res.cookie("token", token)
    res.status(200).json({ message: "User logged in successfully", user, token })
}

const getUserProfile = async (req, res, next) => {
    const user = req.user
    res.status(200).json({ message: "User profile", user })
}

const logout = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization.split(" ")[1]
    res.clearCookie("token")
    await blacklistTokenModel.create({ token })
    res.status(200).json({ message: "User logged out successfully" })
}

module.exports = { register, login, getUserProfile, logout }
