import mongoose from "mongoose";

const connectDB = async ()=>{
    try {
        console.log("Connecting to MongoDB...",process.env.MONGODBURL1)
        await mongoose.connect(process.env.MONGODBURL1)
        console.log("MongoDB Connected")
    }catch (error) {
        console.log("Error in DB connection", error)
    }
}

export default connectDB