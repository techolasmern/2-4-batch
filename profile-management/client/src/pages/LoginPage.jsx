import { useState } from "react";
import { api } from "../lib/axios";
import { useNavigate } from "react-router";
import { token } from "../lib/token";

const FormInput = ({ label, type = "text", placeholder, value, onChange, name, error }) => {
    return <div className="mb-4">
        <label className="block mb-1 font-medium text-gray-700">{label}</label>
        <input type={type} placeholder={placeholder} value={value} onChange={onChange} name={name} className={`w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${error ? "border-red-600" : "border-gray-300"}`} />
        {error && <span className="text-red-600 text-sm mt-1 block">{error}</span>}
    </div>;
};

export const LoginPage = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.email.includes("@")) newErrors.email = "Valid email is required";
        if (!formData.password) newErrors.password = "Password is required";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const response = await api.post("/auth/login", formData);
            if (response.status !== 200) {
                throw new Error("Login failed");
            }
            token.set(response.data.token);
            return navigate("/", {
                replace: true
            });
        } catch (error) {
            console.error("Error logging in:", error);
        }
    };

    return <div className="max-w-md mx-auto my-8 p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Welcome Back</h2>
        <form onSubmit={handleSubmit} noValidate>
            <FormInput label="Email" type="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} error={errors.email} />
            <FormInput label="Password" type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} error={errors.password} />
            <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold cursor-pointer mt-2 transition-colors">Log In</button>
        </form>
    </div>;
};