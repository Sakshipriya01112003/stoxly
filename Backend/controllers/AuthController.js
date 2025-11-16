const User = require("../model/UserModel")
const {createSecretToken} = require("../Util/SecretToken");

const bcrypt = require("bcrypt.js");

module.exports.signup = async(res,req,next)  => {
   try {
    const {email, password, username , createdAt} = req.body;
     const existingUser = User.findOne({email});

     if(existingUser)
     {
      return res.json({message : "User already exists"});

     }

     const user = await User.create({email, password, username , createdAt});

     const token = createSecretToken(user._id);

     res.cookie("Token", token , {
      withCredentials: true,
      httpOnly: false,
     })

     res.status(201).json({
      
     })
    
   } catch (error) {
     console.log(error)
   }
};