import mongoose, { Schema } from "mongoose";

const Message=new Schema({
    sender:{
     type: mongoose.Schema.Types.ObjectId, 
        ref: "User" 
    },
    content:{
        type:String,


    },

      chat: { 
        type: mongoose.Schema.Types.ObjectId, 

        ref: "Chat" },
    readBy: [{
         type: mongoose.Schema.Types.ObjectId, 
         
        ref: "User" }],
  },

{
    timestamps:true,
})