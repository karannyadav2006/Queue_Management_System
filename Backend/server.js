import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import counterRoutes from "./routes/counterRoutes.js";
import tokenRoutes from "./routes/tokenRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";
import AdminRoute from "./routes/adminRoutes.js";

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
app.use("/api/tokens", tokenRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/admin",AdminRoute);

app.get("/", (req, res) => {
  res.send("QueueLess Backend Running");
});

connectDB()
app.listen(process.env.PORT,()=>{
    console.log("Server Started Successfully");
    
})