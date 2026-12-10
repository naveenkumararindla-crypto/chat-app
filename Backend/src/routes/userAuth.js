import express from "express";
import { register,login,logout } from "../controllers/userauthent.js";
import upload from "../middleware/multer.js";


const authRouter=express.Router();

authRouter.post('/register', upload.single("profilePicture"),register);
authRouter.post('/login',login);
authRouter.post('/logout',logout);

authRouter.get('/check', (req, res)=>{

  const reply={
            Name:req.user.Name,
            Email:req.user.Email,
            pic:req.user.pic,
            _id:req.user._id
        }

        res.status(200).json({
user: reply,
message:"Valid User"

})
    }
)
export default authRouter