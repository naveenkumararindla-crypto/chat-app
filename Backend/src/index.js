import "./env.js";
import express from "express";
import cors from "cors";
import main from "./Db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/userAuth.js";


const app = express();
app.use(express.json());
app.use(cookieParser());


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));




app.use("/user",authRouter)





const InitializeConnection = async () => {
    try {
        await main();

        app.listen(process.env.PORT , () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });
         
    } catch (err) {
     
      
        console.log("Error: " + err.message);
        
    } 
    
};

InitializeConnection();