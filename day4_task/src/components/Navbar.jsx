
import { NavLink } from "react-router-dom";

function Navbar() {
    const links = [
        { name: "Tasks", path: "/" },
        { name: "Analytics", path: "/analytics" },
        { name: "Settings", path: "/settings" }
    ];

    return (
        <nav className="navbar">
            <h2>PulseWorks AI</h2>

            <div className="nav-links">
                {links.map(link => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/"}
                    >
                        {link.name}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
}

export default Navbar;
