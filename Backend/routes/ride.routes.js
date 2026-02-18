const express = require('express');
const router = express.Router();
const { authUser, authCaptain } = require('../middleware/auth.middleware');
const { body, query } = require('express-validator');
const rideController = require('../controller/ride.controller');

router.post('/create',
    authUser,
    body('pickup').isString().isLength({ min: 3 }).withMessage('Invalid pickup address'),
    body('destination').isString().isLength({ min: 3 }).withMessage('Invalid destination address'),
    body('vehicleType').isString().isIn(['auto', 'car', 'motorcycle']).withMessage('Invalid vehicle type'),
    rideController.createRide
);

router.get('/get-fare',
    authUser,
    query('pickup').isString().isLength({ min: 3 }).withMessage('Invalid pickup address'),
    query('destination').isString().isLength({ min: 3 }).withMessage('Invalid destination address'),
    rideController.getFare
)

// captain side na conform ki ride 
router.get("/confirm",
    query('rideId').isString().isLength({ min: 3 }).withMessage('Invalid ride ID'),
    authCaptain, rideController.confirmRide)

router.get('/start-ride',
    authCaptain,
    query('rideId').isString().isLength({ min: 3 }).withMessage('Invalid ride id'),
    query('otp').isString().isLength({ min: 6, max: 6 }).withMessage('Invalid OTP'),
    rideController.startRide
)

router.post('/end-ride',
    authCaptain,
    body('rideId').isMongoId().withMessage('Invalid ride id'),
    rideController.endRide
)



module.exports = router;
