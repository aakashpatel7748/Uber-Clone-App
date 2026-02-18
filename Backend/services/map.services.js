
const axios = require("axios");
const captainModel = require("../models/captain.model");

const axiosInstance = axios.create({
    headers: {
        "User-Agent": "aakash-uber-clone"
    }
});

module.exports.getCoordinates = async (address) => {
    if (!address) {
        throw new Error("Address is required")
    }

    try {
        const geocodingUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json`;
        const response = await axiosInstance.get(geocodingUrl);
        if (response.data && response.data.length > 0) {
            return response.data[0];
        }
        throw new Error("Location not found");
    } catch (error) {
        console.error("Error fetching coordinates:", error.message);
        throw error;
    }
}

module.exports.getDistanceTime = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error("Origin and destination are required");
    }

    const originRes = await axiosInstance.get(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(origin)}&format=json`,
        { headers: { "User-Agent": "uber-clone-app" } }
    );

    const destRes = await axiosInstance.get(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(destination)}&format=json`,
        { headers: { "User-Agent": "uber-clone-app" } }
    );

    if (!originRes.data.length || !destRes.data.length) {
        throw new Error("Location not found");
    }

    const originLat = originRes.data[0].lat;
    const originLon = originRes.data[0].lon;

    const destLat = destRes.data[0].lat;
    const destLon = destRes.data[0].lon;

    try {
        const routeRes = await axiosInstance.get(
            `https://router.project-osrm.org/route/v1/driving/${originLon},${originLat};${destLon},${destLat}?overview=false`
        );

        if (!routeRes.data.routes.length) {
            throw new Error("Route not found");
        }

        return {
            distance: routeRes.data.routes[0].distance, // in meters
            duration: routeRes.data.routes[0].duration  // in seconds
        };
    } catch (error) {
        console.error("OSRM service error, using fallback calculation:", error.message);

        // Fallback: Haversine distance calculation
        const R = 6371; // Earth radius in km
        const dLat = (destLat - originLat) * Math.PI / 180;
        const dLon = (destLon - originLon) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(originLat * Math.PI / 180) * Math.cos(destLat * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distanceKm = R * c;

        // Multiply by 1.2 to simulate road distance vs as-the-crow-flies
        const estimatedDistanceMeters = distanceKm * 1000 * 1.2;

        // Estimate time: assuming average speed of 30km/h (8.33 m/s)
        const estimatedDurationSeconds = estimatedDistanceMeters / 8.33;

        return {
            distance: Math.round(estimatedDistanceMeters),
            duration: Math.round(estimatedDurationSeconds)
        };
    }
}

module.exports.getDirections = async (origin, destination) => {
    const distanceTime = await module.exports.getDistanceTime(origin, destination);

    const totalMinutes = distanceTime.duration / 60;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.floor(totalMinutes % 60);

    return {
        distance: `${(distanceTime.distance / 1000).toFixed(2)} km`,
        duration: `${hours} hours ${minutes} minutes`
    };
}


module.exports.getSuggestion = async (input) => {
    if (!input) {
        throw new Error("Input is required")
    }

    try {
        const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(input)}&limit=10`;
        const response = await axiosInstance.get(url);

        // Transform Photon GeoJSON response to match the expected display_name format
        const suggestions = response.data.features.map(feature => {
            const { name, street, city, state, country } = feature.properties;
            const addressParts = [...new Set([name, street, city, state, country])].filter(Boolean);
            return {
                display_name: addressParts.join(", ")
            };
        });

        return suggestions;
    } catch (error) {
        console.error("Error fetching suggestions:", error.message);
        throw error;
    }
}


module.exports.getNearestCaptains = async (latitude, longitude, radius) => {
    // console.log(latitude, longitude);
    const captains = await captainModel.find({
        location: {
            $geoWithin: {
                $centerSphere: [[parseFloat(longitude), parseFloat(latitude)], radius / 6371] // radius in km
            },
        }
    });
    return captains;
}
