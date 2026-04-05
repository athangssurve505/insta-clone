const postModel = require("../models/post.model")
const client = require("../config/imagekit.config");


async function createPost(req,res){
    try{
        const {caption } = req.body
        const file = req.file;

        console.log(file)

        const result = await client.files.upload({
            file:file.buffer.toString("base64"),
            fileName:file.originalname,
            folder:"/insta-clone"
        })

        const post = await postModel.create({
            caption,
            image_Url:result.url,
            user:req.user._id

        })

        res.status(201).json({
            message:"Post created",
            post
        })

     }
    catch(err) {
        res.status(500).json({ error: err.message })
    }
    

}


module.exports = {createPost}