
import { allowedDomains } from "../api/axiosInstance";

function Settings() {
    return (
        <div className="page">
            <h1>Settings</h1>
            <p>Manage your workspace settings.</p>

            <div className="task-card">
                <h3>API Domain Allowlisting</h3>

                <p>Approved domains:</p>

                {allowedDomains.map(domain => (
                    <p key={domain}>
                        ✓ {domain}
                    </p>
                ))}
            </div>

            <div className="task-card">
                <h3>Workspace</h3>
                <p>Workspace Name: PulseWorks AI</p>
                <p>Status: Active</p>
            </div>
        </div>
    );
}

export default Settings;

