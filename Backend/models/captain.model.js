const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const captainSchema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            require: true,
            min: [3, "First name must be at least 3 characters long"],
            trim: true
        },
        lastname: {
            type: String,
            min: [3, "Last name must be at least 3 characters long"],
            trim: true
        }
    },
    email: {
        type: String,
        require: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        require: true,
        min: [6, "Password must be at least 6 characters long"],
        select: false
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "inactive"
    },
    vehicle: {
        color: {
            type: String,
            require: true
        },
        plate: {
            type: String,
            require: true,
            min: [3, "Plat must be at least 3 characters long"]
        },
        capacity: {
            type: Number,
            require: true,
            min: [1, "Capacity must be at least 1"]
        },
        vehicleType: {
            type: String,
            require: true,
            enum: ["car", "motorcycle", "auto"]
        }
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number],
        }
    },
    socketId: {
        type: String,
    }
}, { timestamps: true })

captainSchema.methods.generateAuthToken = function () {
    const token = jwt.sign({ id: this._id }, process.env.JWT_SECRET, { expiresIn: "1h" })
    return token
}

captainSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}

captainSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10)
}

captainSchema.index({ location: '2dsphere' });

const captainModel = mongoose.model("captain", captainSchema)

module.exports = captainModel