const mongoose  = require("mongoose");
require("dotenv").config();
async function connectDB(){
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log("DB CONNECTED"); 
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectDB;