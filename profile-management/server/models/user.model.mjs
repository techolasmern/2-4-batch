import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    picture: { type: String, default: "https://via.placeholder.com/150?text=User" }
}, { timestamps: true });

export const UserModel = mongoose.model("users", userSchema);