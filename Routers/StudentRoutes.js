const express = require("express");
const {getStudents,addStudent,updateStudent,deleteStudent} = require("../controllers/StudentContoller");

const  Studentrouter = express.Router()

Studentrouter.get("/", getStudents)

Studentrouter.post("/", addStudent)

Studentrouter.put("/:id", updateStudent)

Studentrouter.delete("/:id", deleteStudent)

module.exports = Studentrouter ;