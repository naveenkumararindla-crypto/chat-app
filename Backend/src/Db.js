
import mongoose from "mongoose"; 
// Configure DNS before connecting to MongoDB
 
const main = async () => {
    try {
       

        await mongoose.connect(process.env.MONGO_URI);
        console.log("connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        throw error;
    }
};

export default main;