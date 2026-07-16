import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    } ,
    leetcodeUrl: {
        type: String,
        required: true
    } ,
    difficulty: {
        type: String,
        enum: ["easy", "medium", "hard"],
        required: true
    },
    topics: [
        {
            type: String,
            trim: true
        }
    ],
    category: {
        type: String,
        enum: ["DSA", "MySQL", "System Design", "Cloud", "Development", "Codeforces"],
        required: true
   }
} , {
    timestamps: true
})

export default mongoose.model("Question", questionSchema);