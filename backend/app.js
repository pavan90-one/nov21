const express = require("express");
const app = express();
const cors = require("cors");
const helmt = require("helmet");
const dotenv = require("dotenv");
const bodyParser = require('body-parser');
const config = require("./src/config/config");
const connectDB = require("./src/database/database")
dotenv.config();
app.use(bodyParser.json());
app.use(helmt());
app.use(cors());
const userRoutes = require("./src/routes/user.routes");
app.use("/",userRoutes);
const PORT = config.port || 6001;

connectDB().then(()=>{
    console.log("database connected success")
    app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}/`)
})
}).catch((err)=>{
    console.log("Error"+err);
})



module.exports = app;