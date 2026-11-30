import express from "express"
import connectDB from "./db/db.js"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(express.json())

connectDB()

app.get("/", (req, res) => {
  res.send("Hello from the server")
})

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log("Server is Running on port", PORT)
})