import express from "express";
import dotenv from "dotenv";
dotenv.config();
import dns from "node:dns";
import productRoutes from "./routes/productRoutes.js";
import { connectDB } from "./config/db.js";
import cors from "cors";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
const port = process.env.port || 3000;

app.use(cors({
    // origin:'http://localhost:5173'
}))

app.use(express.json());
app.use("/products",productRoutes);
connectDB().then(()=>{
    app.listen(port,()=>{
        console.log(`http://localhost:${port}/products`)
    })
})
