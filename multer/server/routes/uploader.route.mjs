import { Router } from "express";
import uploaderController from "../controllers/uploader.controller.mjs";
import { upload } from "../middlewares/uploader.middleware.mjs";

const uploaderRouter = Router();

uploaderRouter.post("/upload", upload.single("image"), uploaderController.handleFile);

export default uploaderRouter;