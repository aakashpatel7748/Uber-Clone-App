const express = require("express")
const router = express.Router()
const { body } = require("express-validator")
const { register, login, getCaptainProfile, logout } = require("../controller/captain.controller")
const { authCaptain } = require("../middleware/auth.middleware")

router.post("/register", [
    body("fullname.firstname").isLength({ min: 3 }).withMessage("First name is required"),
    body("email").isEmail().withMessage("Email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    body("vehicle.color").isLength({ min: 3 }).withMessage("Color is required"),
    body("vehicle.plate").isLength({ min: 3 }).withMessage("Plate is required"),
    body("vehicle.capacity").isLength({ min: 1 }).withMessage("Capacity is required"),
    body("vehicle.vehicleType").isLength({ min: 3 }).withMessage("Vehicle type is required")
], register)

router.post("/login", [
    body("email").isEmail().withMessage("Email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
], login)

router.get("/profile", authCaptain, getCaptainProfile)

router.post("/logout", authCaptain, logout)

module.exports = router