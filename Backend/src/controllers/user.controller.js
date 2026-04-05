const bcrypt = require("bcrypt")
const userModel = require("../models/user.model");
const jwt  = require("jsonwebtoken")
require("dotenv").config()

async function registerUser(req, res) {
  const { username, email, password, bio } = req.body;

  const existingUser = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  let usernameExists = false;
  let emailExists = false;

 if (existingUser) {
  if (existingUser.username === username) usernameExists = true;
  if (existingUser.email === email) emailExists = true;
}

  if (usernameExists || emailExists) {
   return res.status(409).json({
      message: {
        username: usernameExists ? "Username already taken" : null,
        email: emailExists ? "Email already registered" : null,
      },
    });
  }

  const hashedPassword = await bcrypt.hash(password,10) ;

  const user = userModel.create({
    username,password:hashedPassword,bio,email
  })

  const token = jwt.sign({ userId:user._id,username:username},process.env.JWT_SECRET,{expiresIn:"1d"})

  res.cookie("token",token)

  res.status(201).json({
    message:"User registered",
    sucess:true
  })
}

async function loginUser (req,res){
    const {username,email,password} = req.body;

    const user = await userModel.findOne({
        $or:[{username},{email}]
    })

    if(!user) res.status(401).json({message:"Invalid Credentails"});

    const isPasswordValid = await bcrypt.compare(password,user.password);

    if(!isPasswordValid) return res.status(401).json({message:"Invalid Credentails"});

    const token = jwt.sign({userId:user.id,username:username},process.env.JWT_SECRET,{expiresIn:"1d"})
    console.log(token)

    res.cookie("loginToken",token);
    console.log(req.headers.authorization
      
    )

    res.status(200).json({message:"User Logged In"})
}

module.exports = {registerUser ,loginUser}