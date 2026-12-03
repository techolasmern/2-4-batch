import { UserModel } from "../models/user.model.mjs";
import { createError } from "../utils/error.utils.mjs"

const getMe = async (request, response, next) => {
    try {
        const id = request.user;
        const profile = await UserModel.findOne({ _id: id }, { password: 0 });
        return response.status(200).send(profile);
    } catch (error) {
        return next(createError(error.message, error.code || 500));
    }
}

const updateProfile = async (request, response, next) => {
    try {
        const id = request.user;
        const body = request.body;
        const file = request.file;
        for (const key in body) {
            if (!body[key]) {
                return next(createError(`${key} is required.`, 400));
            }
        }
        const user = await UserModel.findOne({ _id: id });
        if (!user) {
            return next(createError("Profile not found.", 404));
        }
        body.picture = file ? file.filename : user.picture;
        const profile = await UserModel.updateOne({ _id: id }, { $set: body });
        if (profile.matchedCount === 0) {
            return next(createError("Profile not found.", 404));
        }
        if (profile.modifiedCount === 0) {
            return response.status(200).send({ message: "No changes made." });
        }
        return response.status(200).send({ message: "Profile updated." });
    } catch (error) {
        return next(createError(error.message, error.code || 500));
    }
}

export default {
    getMe, 
    updateProfile
}