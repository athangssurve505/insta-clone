const mongoose = require("mongoose");
require("dotenv").config();

async function connectToDatabase() {
    try{
         await   mongoose.connect(`${process.env.MONGO_URI}insta-clone`);
         console.log("Connected To Database")
    }
    catch(err){
        console.log("Error occured: ",err.message)
    }
    
}

module.exports = connectToDatabase;