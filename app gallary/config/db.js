require('dotenv').config();
const mongoose = require("mongoose");
// for mongoose connection
const URL = process.env.MONGO_URI;
async function dbconnect (){
    try{
        await mongoose.connect(URL);
        console.log("database connected seccussfully")
    }catch(err){
        console.log(err.message)
    }
}
dbconnect();
module.exports= dbconnect;