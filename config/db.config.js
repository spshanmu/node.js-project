// const mongoose = require("mongoose");
// const connectdb = async()=>{
//     try{
//         await mongoose.connect("mongodb://localhost:27017/test")
//         console.log("db connected")
    
//     }catch(err){
//         console.log(err,"db error")
//     }
// }

// module.exports = connectdb;

const mongoose = require("mongoose");

const connectdb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB Atlas connected successfully");
    } catch (err) {
        console.log(err, "Database connection error");
        process.exit(1);
    }
};

module.exports = connectdb;