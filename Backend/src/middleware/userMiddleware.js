import jwt from "jsonwebtoken";
import User from "../Models/userModel.js";

const userMiddleware = async (req, res, next) => {
    try {
        const { token } = req.cookies || {};

        if (!token) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const payload = jwt.verify(token, process.env.JWT_KEY);

        const { _id } = payload;

        if (!_id) {
            return res.status(401).json({
                message: "User ID is missing"
            });
        }

        const user = await User.findById(_id).select("-Password");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user;

        next();

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized: " + err.message
        });
    }
};

export default userMiddleware;