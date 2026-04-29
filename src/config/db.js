const mongoose = require("mongoose")

function connectToDB() {
    const mongoUri = process.env.MONGO_URI

    if (!mongoUri) {
        console.error("Missing MONGO_URI environment variable. Create a .env file or set MONGO_URI in your environment.")
        process.exit(1)
    }

    mongoose.connect(mongoUri)
        .then(() => {
            console.log("Server is connected to DB")
        })
        .catch(err => {
            console.error("Error connecting to DB:", err.message || err)
            process.exit(1)
        })
}

module.exports = connectToDB