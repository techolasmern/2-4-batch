import "dotenv/config";
import jwt from "jsonwebtoken"
import { createError } from "../utils/error.utils.mjs"

const sayNoPermission = () => createError("You don't have permission to access this route", 401);

export const userAuth = (request, _response, next) => {
    try {
        const authorization = request.headers.authorization;
        if (!authorization) {
            throw sayNoPermission();
        }
        const [type, token] = authorization.split(" ");
        if (type !== "Bearer") {
            throw sayNoPermission();
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_KEY) 
            if (!decoded) {
                throw sayNoPermission();
            }
            request.user = decoded.sub.id;
            next();
        } catch (err) {
            throw sayNoPermission();
        }
    } catch (err) {
        return next(createError(err.message, err.code || 500));
    }
}