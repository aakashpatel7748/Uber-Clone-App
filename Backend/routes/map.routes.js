const express = require('express')
const { authUser } = require('../middleware/auth.middleware')
const { getCoordinates, getDirections, getSuggestion } = require('../controller/map.controller')
const router = express.Router()
const { check } = require('express-validator')


router.get("/get-coordinates",
    check("address").notEmpty().withMessage("Address is required"),
    authUser, getCoordinates)

router.get("/get-directions",
    check("origin").notEmpty().withMessage("Origin is required"),
    check("destination").notEmpty().withMessage("Destination is required"),
    authUser, getDirections)

router.get("/get-suggestion",
    check("input").notEmpty().withMessage("Input is required"),
    authUser, getSuggestion)

module.exports = router