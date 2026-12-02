import "dotenv/config";
import express from 'express';
import cors from 'cors';
import morgan from "morgan";
import uploaderRouter from "./routes/uploader.route.mjs";

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/file", express.static("uploads"));

app.use("/api/file", uploaderRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});