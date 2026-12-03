import "dotenv/config";
import mongoose from "mongoose"

export const db = {
    connect: async () => {
        try {
            const response = await mongoose.connect(process.env.DATABASE_STRING, {
                dbName: process.env.DATABASE_NAME
            });
            return console.log(`🦖 MongoDB: ${response.connection.db.databaseName}`);
        } catch (err) {
            return process.exit(1);
        }
    }
}