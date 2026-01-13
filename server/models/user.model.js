import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    generatedUrls: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "URL"
        }
    ],
    counter: {
        type: Number,
        default: 0
    }
}, {timestamps : true})

const User = mongoose.model("User", userSchema);

export default User;
