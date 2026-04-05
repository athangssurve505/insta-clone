const userModel  = require("../models/user.model")
const followModel = require("../models/follow.model")

async function followUser(req,res){
    const {username} = req.params;

    if(username === req.user.username) return res.status(400).json({message:"You cannot follow yourself"})

    const userExist =await userModel.findOne({username})

    if(!userExist) return res.status(404).json({message:"User you are trying to follow does not exist"})

        const follow = await followModel.create({
            user:username,
            followedBy:req.user.username
        })

        res.status(201).json({message:`You have followed: ${username} `,follow})
}




async function updateRequestStatus (req,res){
    const {username} = req.params
    const {status} = req.body

      if (!["accepted", "rejected"].includes(status)) {
    return res.status(400).json({
      message: "Invalid status value"
    });
  }

  
    const followRequest = await followModel.findOne({
        user:req.user.username,followedBy:username
    });

     if(!followRequest) return res.status(404).json({message:"No Such follow Request"})

    if(followRequest.user !== req.user.username) return res.status(403).json({ message: "You are not allowed to update this request"});

    if(status=== "rejected") {
        await followModel.deleteOne({
      user: req.user.username,
      followedBy: username
    });

    return res.status(200).json({
    message: `Follow request ${status}`,
    data: followRequest
  });
    }
       
     followRequest.status = status;
    await followRequest.save();

    return res.status(200).json({
    message: `Follow request ${status}`,
    data: followRequest
  });
}
module.exports = {followUser,updateRequestStatus}