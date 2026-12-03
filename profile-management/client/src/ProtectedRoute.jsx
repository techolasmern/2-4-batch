import { Navigate } from "react-router";
import { token } from "./lib/token";
import { jwtDecode } from "jwt-decode";

const GoToLogin = () => {
    token.remove();
    return <Navigate to="/login" />;
}

export const ProtectedRoute = ({ children, isAuthComponent }) => {
    const accessToken = token.get();

    if(!accessToken) {
        return isAuthComponent ? children : <GoToLogin />;
    }

    try {
        const decoded = jwtDecode(accessToken);
        const currentTime = Math.floor(Date.now() / 1000);
        const expiresAt = decoded.exp;
        if(currentTime > expiresAt) {
            return isAuthComponent ? children : <GoToLogin />;
        }
        return isAuthComponent ? <Navigate to={"/"} /> : children;
    } catch (error) {
        token.remove();
        return isAuthComponent ? children : <GoToLogin />;
    }
};