const mongoose = require("mongoose");

const postSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId
    },
    caption:{
        type:String,
        required:true
    },
    image_Url:{
        type:String,
        required:true
    },
    likes:{
       type:mongoose.Schema.Types.ObjectId
    }
})

const postModel = mongoose.model("posts", postSchema);

module.exports = postModel;