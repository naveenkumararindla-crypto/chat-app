import mongoose ,{Schema}  from "mongoose"

const user=new Schema({

    Name:{
        type:String,
        trim:true,
        minlength:3,
         maxlength: 30,
        required:true
    },
    Email:{
        type:String,
        trim:true,
        required:true,
        unique:true
    },
    Password:{
        type:String,
        required:true,
        minlength:8,
    
    },
      pic: {
      type: "String",
      required: true,
      default:
        "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg",
    },
},{
    timestamps:true
})

const User=mongoose.model("User",user);
export default User