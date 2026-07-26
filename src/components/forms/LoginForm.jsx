// components/forms/LoginForm.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function LoginForm() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg("");

        const { data, error } = await authClient.signIn.email({
            email: formData.email,
            password: formData.password,
        });

        if (error) {
            setErrorMsg(error.message || "Invalid credentials.");
            setLoading(false);
            return;
        }

        // To route correctly, we check the user's role stored in the session[cite: 1]
        const session = await authClient.getSession();
        const role = session?.data?.user?.role || "student";

        router.push(`/dashboard/${role}`);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
                <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
                    {errorMsg}
                </div>
            )}
            <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                    type="email"
                    name="email"
                    required
                    className="w-full p-2 border rounded"
                    value={formData.email}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                    type="password"
                    name="password"
                    required
                    className="w-full p-2 border rounded"
                    value={formData.password}
                    onChange={handleChange}
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:opacity-50"
            >
                {loading ? "Signing in..." : "Login"}
            </button>
        </form>
    );
}