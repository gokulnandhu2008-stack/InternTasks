
import { useState } from "react";
import API from "../services/api";

function Login({ onLogin }) {
    const [activeTab, setActiveTab] = useState("signin");
    const [role, setRole] = useState("Student");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            if (activeTab === "signup") {
                await API.post("/auth/register", {
                    name,
                    email,
                    password
                });

                setMessage("Account created successfully! Please sign in.");
                setActiveTab("signin");
                setName("");
                setEmail("");
                setPassword("");
            } else {
                const response = await API.post("/auth/login", {
                    email,
                    password
                });

                const loggedInUser = response.data.user;

                if (loggedInUser.role !== role) {
                    setMessage(`This account is not registered as ${role}.`);
                    setLoading(false);
                    return;
                }

                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(loggedInUser));

                onLogin(loggedInUser);
            }
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8">

            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

                {/* Logo */}
                <div className="mb-5 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl">
                        🎓
                    </div>

                    <h1 className="text-2xl font-bold text-slate-800">
                        College Complaint Portal
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        {activeTab === "signin"
                            ? "Sign in to manage your complaints"
                            : "Create your student account"}
                    </p>
                </div>

                {/* Sign In / Sign Up Tabs */}
                <div className="mb-6 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">

                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab("signin");
                            setMessage("");
                        }}
                        className={`rounded-lg py-3 font-semibold transition ${
                            activeTab === "signin"
                                ? "bg-blue-600 text-white shadow"
                                : "text-slate-600 hover:bg-slate-200"
                        }`}
                    >
                        Sign In
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab("signup");
                            setMessage("");
                        }}
                        className={`rounded-lg py-3 font-semibold transition ${
                            activeTab === "signup"
                                ? "bg-blue-600 text-white shadow"
                                : "text-slate-600 hover:bg-slate-200"
                        }`}
                    >
                        Sign Up
                    </button>

                </div>

                {/* Login / Registration Form */}
                <form onSubmit={handleSubmit}>

                    {/* Name - Only for Sign Up */}
                    {activeTab === "signup" && (
                        <div className="mb-5">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    )}

                    {/* Role - Only for Sign In */}
                    {activeTab === "signin" && (
                        <div className="mb-5">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Login As
                            </label>

                            <div className="grid grid-cols-2 gap-3">

                                <button
                                    type="button"
                                    onClick={() => setRole("Student")}
                                    className={`rounded-lg border py-3 font-semibold ${
                                        role === "Student"
                                            ? "border-blue-600 bg-blue-50 text-blue-700"
                                            : "border-slate-300 text-slate-600"
                                    }`}
                                >
                                    Student
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setRole("Admin")}
                                    className={`rounded-lg border py-3 font-semibold ${
                                        role === "Admin"
                                            ? "border-blue-600 bg-blue-50 text-blue-700"
                                            : "border-slate-300 text-slate-600"
                                    }`}
                                >
                                    Admin
                                </button>

                            </div>
                        </div>
                    )}

                    {/* Email */}
                    <div className="mb-5">
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-5">
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Message */}
                    {message && (
                        <div className="mb-4 rounded-lg bg-blue-50 p-3 text-center text-sm text-blue-700">
                            {message}
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                    >
                        {loading
                            ? "Please wait..."
                            : activeTab === "signin"
                                ? "Sign In"
                                : "Create Account"}
                    </button>

                </form>

                <p className="mt-6 text-center text-xs text-slate-400">
                    College Complaint Management System
                </p>

            </div>
        </div>
    );
}

export default Login;
