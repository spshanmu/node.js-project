// const express = require("express");
// const connectdb = require("./config/db.config")
// const Studentroute = require("./Routers/StudentRoutes")
// const Trainerroute = require ("./Routers/TrainerRoutes")

// const app = express();
// app.use(express.json());

// connectdb()

// app.use("/students", Studentroute)
// app.use("/Trainer", Trainerroute)

// app.listen(3000, () =>{
//     console.log("server started port 3000");
// });


const express = require("express");
const connectdb = require("./config/db.config");
const Studentroute = require("./Routers/StudentRoutes");
const Trainerroute = require("./Routers/TrainerRoutes");

const app = express();

app.use(express.json());

app.use("/students", Studentroute);
app.use("/Trainer", Trainerroute);

const PORT = process.env.PORT || 3000;

connectdb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    });
});