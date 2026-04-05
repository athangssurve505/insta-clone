const mongoose = require("mongoose");


const followSchema =  mongoose.Schema({
    user:{
        type:String,
        required:true
    },
       followedBy:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["pending","accepted","rejected"],
        default:"pending"
    }

},{timestamps:true})

followSchema.index({ user: 1, followedBy: 1 }, { unique: true });
const followModel = mongoose.model("follow",followSchema);

module.exports = followModel