const app = require("./src/app")
require("dotenv").config();
const connectToDatabase = require("./src/config/database.config")


connectToDatabase();

app.listen(process.env.PORT,()=>{
    console.log("Server has Started");

})