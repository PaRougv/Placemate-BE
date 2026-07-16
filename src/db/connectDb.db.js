import mongoose from "mongoose"
import "dotenv/config"

export const connectDB = async (req , res) => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log(`Connected to the DB`)
    } catch (error) {
        console.log(`Could'nt connect to DB` , error)
        process.exit(1)
    }
}