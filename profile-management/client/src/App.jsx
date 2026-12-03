import { BrowserRouter, Route, Routes } from "react-router";
import { ProtectedRoute } from "./ProtectedRoute";
import { SignupPage } from "./pages/SignupPage";
import { LoginPage } from "./pages/LoginPage";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";

export const App = () => {
    return <BrowserRouter>
        <Routes>
            <Route path="/">
                <Route path="" element={<ProtectedRoute children={<HomePage />} />} />
                <Route path="signup" element={<ProtectedRoute children={<SignupPage/>} isAuthComponent={true} />}  />
                <Route path="login" element={<ProtectedRoute children={<LoginPage/>} isAuthComponent={true} />}  />
                <Route path="profile" element={<ProtectedRoute children={<ProfilePage />} />} />
            </Route>
        </Routes>
    </BrowserRouter>
};