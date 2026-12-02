const mongoose = require("mongoose")

const Trainerschema = new mongoose.Schema(
    {
        name: String,
        phone: String,
        age: Number,
        email: String,
        gender: String,
        experience: Number,
        designation: String

    },
    {
        timestamps: true
    }
)

const Trainer = mongoose.model("trainer", Trainerschema)

module.exports = Trainer