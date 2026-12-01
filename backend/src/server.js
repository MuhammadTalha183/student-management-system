import express from "express"
import connectDB from "./db/db.js"
import dotenv from "dotenv"
import cors from "cors"
import studentRoutes from "./routes/studentRoutes.js";


dotenv.config()

const app = express()
app.use(cors("*"))
app.use(express.json())

connectDB()

app.get("/", (req, res) => {
  res.send("Hello from the server")
})
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log("Server is Running on port", PORT)
})