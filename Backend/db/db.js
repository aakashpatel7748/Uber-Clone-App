const mongoose = require("mongoose")


function connectToDB() {
    try {
        mongoose.connect(process.env.MONGO_URI,)
            .then(() => {
                console.log("Mongoose connection successful")
            })
            .catch((error) => {
                console.log("Mongoose connection error", error)
            })
    } catch (error) {
        console.log("Mongoose connection error", error)
    }
}

module.exports = connectToDB
