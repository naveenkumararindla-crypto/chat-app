
import User from "../Models/userModel.js";

import  Chat from "../Models/ChatModel.js"




const accessChat = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }


        const user = await User.findById(userId);

if (!user) {
    return res.status(404).json({
        message: "User not found"
    });
}

        // Check whether chat already exists
        const isChat = await Chat.findOne({
            isGroup: false,
            users: { $all: [req.user._id, userId] }
        });

        // Return existing chat
        if (isChat) {
            return res.status(200).json(isChat);
        }

        // Create a new chat
        const chatData = {
            chatName: "sender",
            isGroup: false,
            users: [req.user._id, userId]
        };

        const createdChat = await Chat.create(chatData);

        const fullChat = await Chat.findById(createdChat._id)
            .populate("users", "-Password");

        return res.status(200).json(fullChat);

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

// fetch all chats for a user


const fetchChats = async (req, res) => {
    try {
        const chats = await Chat.find({
            users: req.user._id
        })
        .populate("users", "-Password")
        .populate("groupAdmin", "-Password")
        .populate({
            path: "latestMessage",
            populate: {
                path: "sender",
                select: "Name Email pic"
            }
        })
        .sort({ updatedAt: -1 });

        return res.status(200).json(chats);

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};


const createGroupChat = async (req, res) => {

    if (!req.body.users || !req.body.name) {
        return res.status(400).json({
            message: "Please fill all the fields"
        });
    }

    try {
        let users = req.body.users;

        if (!Array.isArray(users)) {
            return res.status(400).json({
                message: "Users must be an array"
            });
        }

        if (users.length < 2) {
            return res.status(400).json({
                message: "At least two other users are required"
            });
        }

        users.push(req.user._id);

        const groupChat = await Chat.create({
            chatName: req.body.name,
            users: users,
            isGroup: true,
            groupAdmin: req.user._id
        });

        const fullGroupChat = await Chat.findById(groupChat._id)
            .populate("users", "-Password")
            .populate("groupAdmin", "-Password");

        return res.status(200).json(fullGroupChat);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

       const renameGroup=async(req,res)=>{

        const {chatId,chatName}=req.body;

          const updatedChat=await Chat.findByIdAndUpdate(
            chatId,

            {
                chatName:chatName,
            },
            {
                new:true,
            }
          )
          .populate("users","-Password")
          .populate("groupAdmin","-Password");

          if(!updatedChat){
            return res.status(400).json({
                message:"Chat Not Found"
            })
          }

          return res.status(200).json(updatedChat);
       }


     

      const removeFromGroup = async (req, res) => {
    try {
        const { chatId, userId } = req.body;

        if (!chatId || !userId) {
            return res.status(400).json({
                message: "Chat ID and User ID are required"
            });
        }

        const chat = await Chat.findById(chatId);

        if (!chat) {
            return res.status(404).json({
                message: "Chat Not Found"
            });
        }

        // Check whether it is a group chat
        if (!chat.isGroup) {
            return res.status(400).json({
                message: "This is not a group chat"
            });
        }

        // Check whether the logged-in user is the group admin
        if (chat.groupAdmin.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Only group admin can remove members"
            });
        }

        // Check whether the user belongs to this group
        if (!chat.users.some(id => id.toString() === userId)) {
            return res.status(404).json({
                message: "User is not a member of this group"
            });
        }

        const removed = await Chat.findByIdAndUpdate(
            chatId,
            {
                $pull: { users: userId }
            },
            { new: true }
        )
        .populate("users", "-Password")
        .populate("groupAdmin", "-Password");

        return res.status(200).json(removed);

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

const addToGroup = async (req, res) => {
    try {
        const { chatId, userId } = req.body;

        if (!chatId || !userId) {
            return res.status(400).json({
                message: "Chat ID and User ID are required"
            });
        }

        const chat = await Chat.findById(chatId);

        if (!chat) {
            return res.status(404).json({
                message: "Chat Not Found"
            });
        }

        if (!chat.isGroup) {
            return res.status(400).json({
                message: "This is not a group chat"
            });
        }

        if (chat.groupAdmin.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Only group admin can add members"
            });
        }

        if (chat.users.some(id => id.toString() === userId)) {
            return res.status(400).json({
                message: "User is already in the group"
            });
        }

        const added = await Chat.findByIdAndUpdate(
            chatId,
            {
                $push: { users: userId }
            },
            { new: true }
        )
        .populate("users", "-Password")
        .populate("groupAdmin", "-Password");

        return res.status(200).json(added);

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

export {accessChat,addToGroup,removeFromGroup,renameGroup ,createGroupChat,fetchChats}