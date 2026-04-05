const express = require("express")
const upload = require("../middlewares/multer.middleware")
const isAuthenticated = require("../middlewares/auth.middleware")

const postRouter = express.Router();

const {createPost} = require("../controllers/post.controller")

postRouter.use(isAuthenticated);

postRouter.post("/create",upload.single("file"),createPost)


module.exports = postRouter;

