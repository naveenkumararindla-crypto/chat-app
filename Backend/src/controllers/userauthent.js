
import validate from "../utilities/validator.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../Models/userModel.js"
import cloudinary from "../config/cluodinary.js"


const register=async(req,res)=>{
    try{
           validate(req.body);
        const {Name,Email,Password}=req.body;
 
       
         
       const check = await User.findOne({ Email });

if (check) {
    throw new Error("User already exists");
}
         req.body.Password=await bcrypt.hash(Password,10);
       

          let pic;

        if (req.file) {
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: "ChatApp/profilePictures" },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(result);
                        }
                    }
                ).end(req.file.buffer);
            });

            pic = result.secure_url;
        }

         const user = await User.create({
    ...req.body,
    pic
});
        const reply={
            Name:user.Name,
            Email:user.Email,
            pic:user.pic,
            _id:user._id
        }
        const token=jwt.sign({emailid:user.Email,_id:user._id},
            process.env.JWT_KEY,{expiresIn:"30d"});
            res.cookie("token", token, {
    maxAge: 30 * 24 * 60 * 60 * 1000,
    httpOnly: true,
   
    sameSite: "lax"
});

            res.status(200).json({
                user:reply,
                message:"User Registered Successfully"
            })

    }
    catch(error){
         res.status(400).json({
        message: error.message
    });
    }
}

const login=async(req,res)=>{
    try{

           const{Email,Password}=req.body;

        if (!Email) {
            throw new Error("Email is invalid");
        }

        if (!Password) {
            throw new Error("Password is invalid");
        }

        const user=await User.findOne({Email});

         if (!user) {
            throw new Error("User not found");
        }
       
        const match = await bcrypt.compare(Password, user.Password);
        
                if (!match) {
                    throw new Error("Invalid credentials");
                }

                 const reply={
            Name:user.Name,
            Email:user.Email,
            pic:user.pic,
            _id:user._id
        }
        const token=jwt.sign({emailid:user.Email,_id:user._id},
            process.env.JWT_KEY,{expiresIn:"30d"});
            res.cookie('token',token,
                {maxAge:30*24*60*60*1000,
                    httpOnly: true,
   
               sameSite: "lax"
                })

            res.status(200).json({
                user:reply,
                message:"User loggined Successfully"
            })
    }
    catch(error){
        return res.status(401).json({ 
            message: error.message 
        });
    }
}


const logout=async(req,res)=>{
    try{


res.clearCookie("token",{
    httpOnly:true,
    sameSite:"lax"
    
})
     res.status(200).send("Successfully logged out");
    }
    catch(err){
      res.status(500).send("Error "+err.message);
    }
}
export {register,login,logout};