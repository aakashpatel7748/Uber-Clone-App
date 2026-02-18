const { validationResult } = require("express-validator")
const { getCoordinates, getDirections, getSuggestion } = require("../services/map.services")


module.exports.getCoordinates = async (req, res, next) => {

    const { address } = req.query

    try {
        const error = validationResult(req)
        if (!error.isEmpty()) {
            return res.status(400).json({ message: "Validation error", error: error.array() })
        }
        const coordinates = await getCoordinates(address)
        res.status(200).json({ message: "Coordinates fetched successfully", coordinates })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error", error: error.message })
    }
}

module.exports.getDirections = async (req, res, next) => {
    const { origin, destination } = req.query
    try {
        const error = validationResult(req)
        if (!error.isEmpty()) {
            return res.status(400).json({ message: "Validation error", error: error.array() })
        }
        const directions = await getDirections(origin, destination)
        res.status(200).json({ message: "Directions fetched successfully", directions })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error", error: error.message })
    }
}

module.exports.getSuggestion = async (req, res, next) => {
    const { input } = req.query
    try {
        const error = validationResult(req)
        if (!error.isEmpty()) {
            return res.status(400).json({ message: "Validation error", error: error.array() })
        }
        const suggestions = await getSuggestion(input)
        res.status(200).json(suggestions.map(s => s.display_name))
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error", error: error.message })
    }
}
