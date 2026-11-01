import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import counterRoutes from "./routes/counterRoutes.js"

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/counters", counterRoutes);

app.get("/", (req, res) => {
  res.send("QueueLess Backend Running");
});

connectDB()
app.listen(process.env.PORT,()=>{
    console.log("Server Started Successfully");
    
})