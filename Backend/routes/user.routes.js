const express = require("express")
const router = express.Router()
const { body } = require("express-validator")
const { register, login, getUserProfile, logout } = require("../controller/user.controller")
const { authUser, authCaptain } = require("../middleware/auth.middleware")


router.post("/register", [
    body("fullname.firstname").isLength({ min: 3 }).withMessage("First name is required"),
    body("email").isEmail().withMessage("Email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
], register)

router.post("/login", [
    body("email").isEmail().withMessage("Email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
], login)

router.get("/profile", authUser, getUserProfile)

router.post("/logout", authUser, logout)

module.exports = router
