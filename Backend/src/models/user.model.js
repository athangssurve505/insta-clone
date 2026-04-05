const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unquie:true
    },
    password:String,
    bio:String,
    profilePic:{
        type:String,
        default:"https://ik.imagekit.io/4tbrgzml8/Insta-Clone/137420f5b9c39bc911e472f5d20f053e.webp"
    },
  
})

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
