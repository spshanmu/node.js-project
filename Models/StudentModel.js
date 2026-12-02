const mongoose = require("mongoose")

const studentschema = new mongoose.Schema(
    {
        name: String,
        phone: String,
        age: Number,
        email: String,
        gender: String,
        qualification: String

    },
    {
        timestamps: true
    }
)

const Student = mongoose.model("Student", studentschema)

module.exports = Student