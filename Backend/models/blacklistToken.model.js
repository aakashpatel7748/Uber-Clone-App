const mongoose = require("mongoose")


const blacklistTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 60 * 60 * 24 * 7
    }
}, { timestamps: true })

const blacklistTokenModel = mongoose.model("blacklistToken", blacklistTokenSchema)

module.exports = blacklistTokenModel