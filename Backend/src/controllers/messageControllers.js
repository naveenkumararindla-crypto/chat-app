
import Message from "../Models/MessageModel";

import User from "../Models/userModel";

import Chat from "../Models/ChatModel";



const allMessages = async (req, res) => {
    try {
        const messages = await Message.find({
            chat: req.params.chatId
        })
        .populate("sender", "Name pic Email")
        .populate("chat");

        return res.status(200).json(messages);

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};


const sendMessage = async (req, res) => {

    const { content, chatId } = req.body;

    if (!content || !chatId) {
        return res.status(400).json({
            message: "Invalid data passed into request"
        });
    }

    const newMessage = {
        sender: req.user._id,
        content: content,
        chat: chatId
    };

    try {
        let message = await Message.create(newMessage);

        message = await message.populate("sender", "Name pic");

        message = await message.populate("chat");

        message = await User.populate(message, {
            path: "chat.users",
            select: "Name pic Email"
        });

        await Chat.findByIdAndUpdate(chatId, {
            latestMessage: message._id
        });

        return res.status(201).json(message);

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

export {sendMessage,allMessages}

