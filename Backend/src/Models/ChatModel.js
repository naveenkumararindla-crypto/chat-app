import mongoose, { Schema } from "mongoose";
const ChatModel=new Schema({
chatName:{
    type:String,
    trim:true,
    
},
isGroup:{
    type:Boolean,
    default:false
},
users:[{
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
}],

latestMessage:[{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Message"
}],
   
groupAdmin: { type: mongoose.Schema.Types.ObjectId, 
        ref: "User" },},

  { timestamps: true }

)

const chat=mongoose.model("chat",ChatModel);
 export default chat;