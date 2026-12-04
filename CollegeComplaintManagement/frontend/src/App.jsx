
import { useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");

        return savedUser ? JSON.parse(savedUser) : null;
    });

    const handleLogin = (loggedInUser) => {
        setUser(loggedInUser);
        localStorage.setItem("user", JSON.stringify(loggedInUser));
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <div className="min-h-screen">

            {!user ? (

                // Sign In and Sign Up in the same card
                <Login onLogin={handleLogin} />

            ) : user.role === "Admin" ? (

                // Admin Dashboard
                <AdminDashboard
                    user={user}
                    onLogout={handleLogout}
                />

            ) : (

                // Student Dashboard
                <Dashboard
                    user={user}
                    onLogout={handleLogout}
                />

            )}

        </div>
    );
}

export default App;
