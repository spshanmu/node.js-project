const express = require("express");

const {getTrainer,addTrainer,updateTrainer,deleteTrainer} = require("../controllers/TrainerController");

const  Trainerrouter = express.Router()

Trainerrouter.get("/", getTrainer)

Trainerrouter.post("/", addTrainer)

Trainerrouter.put("/", updateTrainer)

Trainerrouter.delete("/", deleteTrainer)

module.exports = Trainerrouter;