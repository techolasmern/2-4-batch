import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

export const uploadToCloud = async (file) => {
    try {
        const uuid = crypto.randomUUID();
        const response = await cloudinary.uploader.upload(file, {
            public_id: uuid
        });
        fs.unlinkSync(file);
        return { url: response.secure_url, error: null };
    } catch (err) {
        console.log(err);
        return { error: err.message || "Error uploading to Cloud." }
    }
} 
