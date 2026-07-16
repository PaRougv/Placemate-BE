import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true
    } , 
    username : {
        type: String,
        required: true
    } , 
    email : {
        type: String,
        required: true
    } , 
    password : {
        type: String,
        required: true
    } , 
    solvedQuestions: [
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question"
        }
    ] , 
    easySolved : {
        type: Number ,
        default: 0
    } , 
    mediumSolved : {
        type: Number ,
        default: 0
    } , 
    hardSolved : {
        type: Number ,
        default: 0
    } ,
    isPremium: {
        type: Boolean,
        default: false
    } , 
    role: {
        type: String,
        enum: ["user" , "admin"],
        default: "user"
    }
} , {
    timestamps: true
})

export default mongoose.model("User", userSchema);