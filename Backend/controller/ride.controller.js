const mapServices = require('../services/map.services');
const rideService = require('../services/ride.services');
const { validationResult } = require('express-validator');
const { sendMessageToSocketId } = require('../socket');


module.exports.createRide = async (req, res, next) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({ errors: error.array() });
    }

    try {
        const { pickup, destination, vehicleType } = req.body;
        const ride = await rideService.createRide({ user: req.user._id, pickup, destination, vehicleType });

        res.status(201).json(ride);

        const coordinates = await mapServices.getCoordinates(pickup);
        const latitude = coordinates.lat;
        const longitude = coordinates.lon;

        const getNearestCaptains = await mapServices.getNearestCaptains(latitude, longitude, 50);

        if (!getNearestCaptains.length) {
            return;
        }
        const rideWithUser = await rideService.getRideById({ rideId: ride._id });
        getNearestCaptains.map((captain) => {
            sendMessageToSocketId(captain.socketId, {
                event: 'new-ride',
                data: rideWithUser
            });
        });

    } catch (error) {
        console.log("--- B_ERROR: Exception in createRide ---", error.message);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

module.exports.getFare = async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({ errors: error.array() });
    }

    const { pickup, destination } = req.query;

    try {
        const fare = await rideService.getFare(pickup, destination);
        return res.status(200).json(fare);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

module.exports.confirmRide = async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({ errors: error.array() });
    }

    try {
        const { rideId } = req.query;

        const ride = await rideService.confirmRide(rideId, req.captain._id);
        if (!ride) {
            return res.status(404).json({ message: "Ride not found" });
        }

        sendMessageToSocketId(ride.userId.socketId, {
            event: 'ride-confirmed',
            data: ride
        })
        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

module.exports.startRide = async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({ errors: error.array() });
    }

    try {
        const { rideId, otp } = req.query;

        const ride = await rideService.startRide(rideId, otp);
        if (!ride) {
            return res.status(404).json({ message: "Ride not found" });
        }

        sendMessageToSocketId(ride.userId.socketId, {
            event: 'ride-started',
            data: ride
        })
        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

module.exports.endRide = async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({ errors: error.array() });
    }

    try {
        const { rideId } = req.body;

        const ride = await rideService.endRide(rideId, req.captain._id);
        if (!ride) {
            return res.status(404).json({ message: "Ride not found" });
        }


        sendMessageToSocketId(ride.userId.socketId, {
            event: 'ride-ended',
            data: ride
        })
        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}


