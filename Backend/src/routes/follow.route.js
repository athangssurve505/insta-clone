const {Router} = require("express");

const followRouter = Router();
const authMiddleware = require("../middlewares/auth.middleware")
const {followUser, updateRequestStatus}= require("../controllers/follow.controller")

followRouter.use(authMiddleware)
followRouter.post("/:username",followUser)
followRouter.patch("/:username",updateRequestStatus)



module.exports = followRouter