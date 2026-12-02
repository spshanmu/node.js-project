const mongoose = require("mongoose");
const connectdb = async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/test")
        console.log("db connected")
    
    }catch(err){
        console.log(err,"db error")
    }
}

module.exports = connectdb;