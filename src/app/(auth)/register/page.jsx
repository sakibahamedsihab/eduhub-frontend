// app/register/page.jsx
// No "use client" directive needed here. This is pure HTML on the server.

import RegisterForm from "@/components/forms/RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-center mb-2">Create an Account</h2>
                <p className="text-center text-gray-600 mb-6 text-sm">
                    Join the Educator-Student Resource Hub today.
                </p>

                {/* The interactive client component */}
                <RegisterForm />

                <div className="mt-4 text-center text-sm">
                    Already have an account? <Link href="/login" className="text-blue-600 hover:underline">Login here</Link>
                </div>
            </div>
        </div>
    );
}