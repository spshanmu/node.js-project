const express = require("express");

const {getTrainer,addTrainer,updateTrainer,deleteTrainer} = require("../controllers/TrainerController");

const  Trainerrouter = express.Router()

Trainerrouter.get("/", getTrainer)

Trainerrouter.post("/", addTrainer)

Trainerrouter.put("/:id", updateTrainer)

Trainerrouter.delete("/:id", deleteTrainer)

module.exports = Trainerrouter;