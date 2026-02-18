const blacklistTokenModel = require("../models/blacklistToken.model")
const captainModel = require("../models/captain.model")
const captainServices = require("../services/captain.services")
const { validationResult } = require("express-validator")

const register = async (req, res, next) => {
    const error = validationResult(req)
    if (!error.isEmpty()) {
        return res.status(400).json({ message: "Validation error", error: error.array() })
    }
    const { fullname, email, password, vehicle } = req.body
    const isCaptainExist = await captainModel.findOne({ email })
    if (isCaptainExist) {
        return res.status(400).json({ message: "Captain already exists" })
    }

    const hashPassword = await captainModel.hashPassword(password)
    const captain = await captainServices.createCaptain({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashPassword,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType
    })
    const token = await captain.generateAuthToken()
    res.status(201).json({ message: "Captain registered successfully", captain, token })
}

const login = async (req, res, next) => {
    const error = validationResult(req)
    if (!error.isEmpty()) {
        return res.status(400).json({ message: "Validation error", error: error.array() })
    }
    const { email, password } = req.body
    const captain = await captainModel.findOne({ email }).select("+password")
    if (!captain) {
        return res.status(401).json({ message: "Invalid credentials" })
    }
    const isPasswordValid = await captain.comparePassword(password)
    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" })
    }
    const token = await captain.generateAuthToken()
    res.cookie("token", token)
    res.status(200).json({ message: "Captain logged in successfully", captain, token })
}

const getCaptainProfile = async (req, res, next) => {
    const captain = req.captain
    res.status(200).json({ message: "Captain profile", captain })
}

const logout = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization.split(" ")[1]
    res.clearCookie("token")
    await blacklistTokenModel.create({ token })
    res.status(200).json({ message: "Captain logged out successfully" })
}

module.exports = { register, login, getCaptainProfile, logout }