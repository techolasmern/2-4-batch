import { useState } from "react";
import { api } from "../lib/axios";
import { useNavigate } from "react-router";

const FormInput = ({ label, type = "text", placeholder, value, onChange, name, error }) => {
    return <div className="mb-4">
        <label className="block mb-1 font-medium text-gray-700">{label}</label>
        <input type={type} placeholder={placeholder} value={value} onChange={onChange} name={name} className={`w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${error ? "border-red-600" : "border-gray-300"}`} />
        {error && <span className="text-red-600 text-sm mt-1 block">{error}</span>}
    </div>;
};

export const SignupPage = () => {
    const [formData, setFormData] = useState({ name: "", username: "", email: "", phone: "", password: "", confirmPassword: "" });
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
        if (!formData.name.trim()) newErrors.name = "Full name is required";
        if (!formData.username.trim()) newErrors.username = "Username is required";
        if (!formData.email.includes("@")) newErrors.email = "Valid email is required";
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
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
            const response = await api.post("/auth/signup", formData);
            if (response.status !== 201) {
                throw new Error("Sign up failed");
            }
            return navigate("/login", {
                replace: true
            });
        } catch (error) {
            console.error("Error signing up:", error);
        }
    };

    return <div className="max-w-md mx-auto my-8 p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Create an Account</h2>
        <form onSubmit={handleSubmit} noValidate>
            <FormInput label="Full Name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} error={errors.name} />
            <FormInput label="Username" name="username" placeholder="johndoe123" value={formData.username} onChange={handleChange} error={errors.username} />
            <FormInput label="Email" type="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} error={errors.email} />
            <FormInput label="Phone Number" type="tel" name="phone" placeholder="+1 234 567 8900" value={formData.phone} onChange={handleChange} error={errors.phone} />
            <FormInput label="Password" type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} error={errors.password} />
            <FormInput label="Confirm Password" type="password" name="confirmPassword" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
            <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold cursor-pointer mt-2 transition-colors">Sign Up</button>
        </form>
    </div>;
};