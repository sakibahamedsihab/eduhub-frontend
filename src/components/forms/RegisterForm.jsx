// components/forms/RegisterForm.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function RegisterForm() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "student", // Default role[cite: 2]
        gradeLevel: "Class 5" // Default grade
    });

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    console.log(formData)


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg("");

        const { data, error } = await authClient.signUp.email({
            email: formData.email,
            password: formData.password,
            name: formData.name,
            role: formData.role,
            gradeLevel: formData.role === "student" ? formData.gradeLevel : null,
        });

        if (error) {
            setErrorMsg(error.message || "Failed to register.");
            setLoading(false);
            return;
        }

        router.push(`/dashboard/${formData.role}`);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
                <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
                    {errorMsg}
                </div>
            )}

            <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                    type="text" name="name" required
                    className="w-full p-2 border rounded"
                    value={formData.name} onChange={handleChange}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                    type="email" name="email" required
                    className="w-full p-2 border rounded"
                    value={formData.email} onChange={handleChange}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                    type="password" name="password" required
                    className="w-full p-2 border rounded"
                    value={formData.password} onChange={handleChange}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">I am an:</label>
                <select
                    name="role"
                    className="w-full p-2 border rounded bg-white"
                    value={formData.role} onChange={handleChange}
                >
                    <option value="student">Student</option>
                    <option value="educator">Educator</option>
                </select>
            </div>

            {formData.role === "student" && (
                <div>
                    <label className="block text-sm font-medium mb-1">Grade Level</label>
                    <select
                        name="gradeLevel"
                        className="w-full p-2 border rounded bg-white"
                        value={formData.gradeLevel} onChange={handleChange}
                    >
                        {/* Example grades mapped out */}
                        {["Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"].map((grade) => (
                            <option key={grade} value={grade}>{grade}</option>
                        ))}
                    </select>
                </div>
            )}

            <button
                type="submit" disabled={loading}
                className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
                {loading ? "Registering..." : "Sign Up"}
            </button>
        </form>
    );
}