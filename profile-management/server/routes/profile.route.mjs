import { Router } from "express";
import profileController from "../controllers/profile.controller.mjs";
import { userAuth } from "../middlewares/auth.middleware.mjs";
import { upload } from "../middlewares/multer.middleware.mjs";

const profileRouter = Router();

profileRouter.get("/", userAuth, profileController.getMe);
profileRouter.patch("/", userAuth, upload.single("picture"), profileController.updateProfile);


export default profileRouter;
