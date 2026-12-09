import { useState, useEffect } from "react";
import { api } from "../lib/axios";
import { useNavigate } from "react-router";

const FormInput = ({ label, type = "text", placeholder, value, onChange, name, disabled, error }) => {
    return <div className="mb-4">
        <label className="block mb-1 font-medium text-gray-700">{label}</label>
        <input type={type} placeholder={placeholder} value={value} onChange={onChange} name={name} disabled={disabled} className={`w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${disabled ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""} ${error ? "border-red-600" : "border-gray-300"}`} />
        {error && <span className="text-red-600 text-sm mt-1 block">{error}</span>}
    </div>;
};

export const ProfilePage = () => {
    
    const [formData, setFormData] = useState({ name: "", username: "", picture: "", phone: "", email: "" });
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/profile");
                const data = response.data;
                setFormData({
                    name: data.name || "",
                    username: data.username || "",
                    picture: data.picture,
                    phone: data.phone || "",
                    email: data.email || "",
                });
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setSelectedFile(null);
        setPreviewUrl("");
        setErrors({});
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Full name is required";
        if (!formData.username.trim()) newErrors.username = "Username is required";
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        return newErrors;
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const payload = new FormData();
            payload.append("name", formData.name);
            payload.append("username", formData.username);
            payload.append("phone", formData.phone);
            if (selectedFile) {
                setIsUploading(true);
                payload.append("picture", selectedFile);
            }

            const response = await api.patch("/profile", payload, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (response.status !== 200) {
                throw new Error("Update failed");
            }

            if (response.data?.picture) {
                setFormData((prev) => ({ ...prev, picture: response.data.picture }));
            } else if (previewUrl) {
                setFormData((prev) => ({ ...prev, picture: previewUrl }));
            }

            setSelectedFile(null);
            setPreviewUrl("");
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating profile:", error);
        } finally {
            setIsUploading(false);
        }
    };

    return <div className="max-w-md mx-auto my-8 p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Profile</h2>
            <button onClick={() => navigate("/")} className="text-sm text-blue-600 hover:underline cursor-pointer">Back to Home</button>
        </div>

        <div className="flex flex-col items-center mb-6">
            {formData.picture && <img src={previewUrl || formData.picture} alt="Profile" className="w-24 h-24 rounded-full object-cover border border-gray-300" />}
        </div>

        <form onSubmit={handleSave} noValidate>
            {isEditing && <div className="mb-4">
                <label className="block mb-1 font-medium text-gray-700">Profile Picture</label>
                <input type="file" accept="image/*" onChange={handleFileChange} className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>}
            <FormInput label="Full Name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} disabled={!isEditing} error={errors.name} />
            <FormInput label="Username" name="username" placeholder="johndoe123" value={formData.username} onChange={handleChange} disabled={!isEditing} error={errors.username} />
            <FormInput label="Email" type="email" name="email" value={formData.email} disabled={true} />
            <FormInput label="Phone Number" type="tel" name="phone" placeholder="+1 234 567 8900" value={formData.phone} onChange={handleChange} disabled={!isEditing} error={errors.phone} />

            {isEditing ? <div className="flex gap-3 mt-4">
                {!isUploading ? <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold cursor-pointer transition-colors">Save</button>
                    : <button type="button" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold cursor-pointer transition-colors">Uploading...</button>
                }<button type="button" onClick={handleCancel} className="w-full py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded font-semibold cursor-pointer transition-colors">Cancel</button>
            </div> : <button type="button" onClick={() => setIsEditing(true)} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold cursor-pointer mt-2 transition-colors">Edit Profile</button>}
        </form>
    </div>;
};