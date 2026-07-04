import express from "express"
import dotenv from "dotenv"
import connectDB from "./connectDB.js"
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config()

const PORT=process.env.PORT || 5000

const app=express();

app.get("/",(req,res)=>{
    res.json({message:"NeuralNotes running"})
})

app.listen (PORT,()=>{
    console.log(`✅server running on PORT ${PORT}`);
    connectDB();
})