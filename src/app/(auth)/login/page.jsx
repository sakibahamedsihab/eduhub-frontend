import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-md">
                {/* These headers and wrappers are pure HTML rendered on the server */}
                <h2 className="text-2xl font-bold text-center mb-2">Welcome Back</h2>
                <p className="text-center text-gray-600 mb-6 text-sm">
                    Please log in to access your dashboard.
                </p>

                {/* We inject the interactive client component here */}
                <LoginForm />
            </div>
        </div>
    );
}