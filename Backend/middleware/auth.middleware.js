const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt");
const blacklistTokenModel = require("../models/blacklistToken.model");
const captainModel = require("../models/captain.model");


const authUser = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }
    const isTokenBlacklisted = await blacklistTokenModel.findOne({ token: token })
    if (isTokenBlacklisted) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decodedToken.id)
        req.user = user
        next()

    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" })
    }
}

const authCaptain = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    const isTokenBlacklisted = await blacklistTokenModel.findOne({ token: token })
    if (isTokenBlacklisted) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const captain = await captainModel.findById(decodedToken.id)
        if (!captain) {
            return res.status(401).json({ message: "Captain not found" })
        }
        req.captain = captain
        next()

    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" })
    }
}

module.exports = { authUser, authCaptain }