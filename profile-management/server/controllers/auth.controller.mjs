import "dotenv/config";
import { UserModel } from "../models/user.model.mjs";
import { createError } from "../utils/error.utils.mjs";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const signup = async (request, response, next) => {
    try {
        const body = request.body;
        for(const key in body) {
            if(!body[key]) {
                throw createError(`Please provide ${key}`, 400);
            }
        }
        const user = await UserModel.findOne({
            $or:
                [
                    { username: body.username },
                    { email: body.email },
                    { phone: body.phone }
                ]  
            }
        );
        if (user) {
            if (user.username === body.username) {
                throw createError("Username already exists", 400);
            }
            if (user.email === body.email) {
                throw createError("Email already exists", 400);
            }
            if (user.phone === body.phone) {
                throw createError("Phone already exists", 400);
            }
        }
        body.password = await bcrypt.hash(body.password, 10);
        const newUser = await UserModel.create(body);
        if(!newUser) {
            throw createError("User signup failed, please try again", 500);
        }
        return response.status(201).send({ message: "User signup successful" });
    } catch (err) {
        return next(createError(err.message, err.code || 500));
    }
}

const login = async (request, response, next) => {
    try {
        const body = request.body;
        for(const key in body) {
            if(!body[key]) {
                throw createError(`Please provide ${key}`, 400);
            }
        }
        const user = await UserModel.findOne({ email: body.email });
        if(!user) {
            throw createError("User not found", 400);
        }
        const isMatch = await bcrypt.compare(body.password, user.password);
        if(!isMatch) {
            throw createError("Password is incorrect", 400);
        }
        const token = jwt.sign({ sub: { id: user._id } }, process.env.JWT_KEY, { expiresIn: "7d" });
        return response.status(200).send({ message: "User login successful", token });
    } catch (err) {
        return next(createError(err.message, err.code || 500));
    }
}

export default { signup, login };