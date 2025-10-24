import express from "express"; 
import cors from "cors"; 
import mongoose from "mongoose"; 
import productRoutes from "./routes/productRoutes.js"; 
const app = express(); 
app.use(cors()); 
app.use(express.json()); 
//  MongoDB Connection 
mongoose.connect("mongodb://localhost:27017/mern_crud") 
.then(() => console.log(" MongoDB Connected")) 
.catch(err => console.log(" MongoDB Error: ", err)); 
//  Routes 
app.use("/api/products", productRoutes); 
//  Start Server 
app.listen(5000, () => console.log(" Server running on port 5000"));



