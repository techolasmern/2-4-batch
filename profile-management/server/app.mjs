import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";
import { handle404, handleError } from "./middlewares/error.middleware.mjs";
import { db } from "./config/db.config.mjs";
import authRouter from "./routes/auth.route.mjs";
import profileRouter from "./routes/profile.route.mjs";

const app = express();

app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("dev"));

app.use("/api/auth", authRouter);
app.use("/api/profile", profileRouter);

app.use(handleError);
app.use(handle404);

app.listen(process.env.PORT, async () => {
    await db.connect();
    console.log(`🛰️  Server Port: ${process.env.PORT}`);
});
