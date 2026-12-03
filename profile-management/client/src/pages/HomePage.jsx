import { useNavigate } from "react-router";
import { token } from "../lib/token";

export const HomePage = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            token.remove();
            return navigate("/login", {
                replace: true
            });
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    const handleGoToProfile = () => {
        return navigate("/profile");
    };

    return <div className="max-w-md mx-auto my-8 p-6 border border-gray-200 rounded-lg shadow-sm bg-white text-center">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">HomePage</h2>
        <div className="flex gap-4">
            <button onClick={handleGoToProfile} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold cursor-pointer transition-colors">Profile</button>
            <button onClick={handleLogout} className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded font-semibold cursor-pointer transition-colors">Logout</button>
        </div>
    </div>;
};