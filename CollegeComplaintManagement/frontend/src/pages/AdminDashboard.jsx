
import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard({ user, onLogout }) {
    const [complaints, setComplaints] = useState([]);
    const [message, setMessage] = useState("");
    const [activeTab, setActiveTab] = useState("Dashboard");
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");

    // FETCH ALL COMPLAINTS
    const fetchComplaints = async () => {
        try {
            const response = await API.get("/complaints");
            setComplaints(response.data.complaints || []);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to load complaints"
            );
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    // UPDATE COMPLAINT STATUS
    const updateStatus = async (id, status) => {
        try {
            const response = await API.patch(
                `/complaints/${id}/status`,
                { status }
            );

            setMessage(
                response.data.message || "Status updated successfully"
            );

            await fetchComplaints();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Status update failed"
            );
        }
    };

    // STATISTICS
    const total = complaints.length;

    const pending = complaints.filter(
        (c) => c.status === "Pending"
    ).length;

    const progress = complaints.filter(
        (c) => c.status === "In Progress"
    ).length;

    const resolved = complaints.filter(
        (c) => c.status === "Resolved"
    ).length;

    // CATEGORY STATISTICS
    const facilities = complaints.filter(
        (c) => c.category === "Facilities"
    ).length;

    const classroom = complaints.filter(
        (c) => c.category === "Classroom"
    ).length;

    const campusServices = complaints.filter(
        (c) => c.category === "Campus Services"
    ).length;

    // CALCULATE PERCENTAGE
    const getPercentage = (value) => {
        return total === 0
            ? 0
            : Math.round((value / total) * 100);
    };

    // SEARCH AND FILTER
    const filteredComplaints = complaints.filter((complaint) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            complaint.title?.toLowerCase().includes(searchText) ||
            complaint.submittedBy?.name?.toLowerCase().includes(searchText) ||
            complaint.submittedBy?.email?.toLowerCase().includes(searchText);

        const matchesStatus =
            filterStatus === "All" ||
            complaint.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    // STATUS COLORS
    const statusStyle = (status) => {
        if (status === "Resolved") {
            return "bg-green-100 text-green-700";
        }

        if (status === "In Progress") {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-yellow-100 text-yellow-700";
    };

    // STATISTICS CARD
    const StatCard = ({ title, value, description, color }) => (
        <div className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <p className="text-sm font-medium text-slate-500">
                {title}
            </p>

            <h2 className={`mt-3 text-3xl font-bold ${color}`}>
                {value}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                {description}
            </p>
        </div>
    );

    // ANALYTICS PROGRESS BAR
    const ProgressBar = ({ label, value, color }) => (
        <div className="mb-6">
            <div className="mb-2 flex justify-between">
                <span className="font-medium text-slate-700">
                    {label}
                </span>

                <span className="text-sm text-slate-500">
                    {value} ({getPercentage(value)}%)
                </span>
            </div>

            <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${color}`}
                    style={{
                        width: `${getPercentage(value)}%`
                    }}
                />
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-100 md:flex">

            {/* SIDEBAR */}
            <aside className="w-full bg-slate-900 p-6 text-white md:min-h-screen md:w-64">

                <h2 className="mb-10 text-2xl font-bold">
                    🎓 Admin Portal
                </h2>

                <nav className="space-y-3">

                    {[
                        { name: "Dashboard", icon: "📊" },
                        { name: "All Complaints", icon: "📋" },
                        { name: "Analytics", icon: "📈" }
                    ].map((item) => (

                        <button
                            key={item.name}
                            onClick={() => {
                                setActiveTab(item.name);
                                setMessage("");
                            }}
                            className={`w-full rounded-lg px-4 py-3 text-left font-medium transition ${
                                activeTab === item.name
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                            }`}
                        >
                            {item.icon} {item.name}
                        </button>

                    ))}

                </nav>

                <button
                    onClick={onLogout}
                    className="mt-10 w-full rounded-lg bg-red-500 px-4 py-3 font-semibold text-white hover:bg-red-600"
                >
                    ↪ Logout
                </button>

            </aside>

            {/* MAIN CONTENT */}
            <main className="min-w-0 flex-1 p-5 md:p-10">

                {/* HEADER */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            {activeTab}
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Welcome back, {user.name}!
                        </p>
                    </div>

                    <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Administrator
                        </p>

                        <p className="font-semibold text-slate-800">
                            {user.name}
                        </p>
                    </div>

                </div>

                {/* MESSAGE */}
                {message && (
                    <div className="mb-6 rounded-lg bg-blue-50 p-4 text-blue-700">
                        {message}
                    </div>
                )}

                {/* DASHBOARD SECTION */}
                {activeTab === "Dashboard" && (
                    <>

                        {/* STATISTICS */}
                        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            <StatCard
                                title="Total Complaints"
                                value={total}
                                description="All student complaints"
                                color="text-slate-800"
                            />

                            <StatCard
                                title="Pending"
                                value={pending}
                                description="Waiting for action"
                                color="text-yellow-600"
                            />

                            <StatCard
                                title="In Progress"
                                value={progress}
                                description="Being handled"
                                color="text-blue-600"
                            />

                            <StatCard
                                title="Resolved"
                                value={resolved}
                                description="Successfully completed"
                                color="text-green-600"
                            />

                        </div>

                        {/* RECENT COMPLAINTS */}
                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                                <h2 className="text-xl font-bold text-slate-800">
                                    Recent Complaints
                                </h2>

                                <button
                                    onClick={() => setActiveTab("All Complaints")}
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                                >
                                    View All
                                </button>

                            </div>

                            {complaints.length === 0 ? (
                                <p className="text-slate-500">
                                    No complaints available.
                                </p>
                            ) : (

                                complaints.slice(0, 5).map((complaint) => (

                                    <div
                                        key={complaint._id}
                                        className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 py-4"
                                    >

                                        <div>
                                            <h3 className="font-semibold text-slate-800">
                                                {complaint.title}
                                            </h3>

                                            <p className="text-sm text-slate-500">
                                                {complaint.submittedBy?.name || "Unknown Student"}
                                            </p>
                                        </div>

                                        <span className={`rounded-full px-4 py-2 text-sm font-semibold ${statusStyle(complaint.status)}`}>
                                            {complaint.status}
                                        </span>

                                    </div>

                                ))

                            )}

                        </div>

                    </>
                )}

                {/* ALL COMPLAINTS SECTION */}
                {activeTab === "All Complaints" && (

                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <h2 className="mb-6 text-2xl font-bold text-slate-800">
                            All Student Complaints
                        </h2>

                        {/* SEARCH AND FILTER */}
                        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">

                            <input
                                type="text"
                                placeholder="Search by title, student name or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                            />

                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                            >
                                <option value="All">All Statuses</option>
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>

                        </div>

                        <p className="mb-4 text-sm text-slate-500">
                            Showing {filteredComplaints.length} complaints
                        </p>

                        {filteredComplaints.length === 0 ? (

                            <p className="rounded-lg bg-slate-50 p-6 text-center text-slate-500">
                                No matching complaints found.
                            </p>

                        ) : (

                            <div className="space-y-5">

                                {filteredComplaints.map((complaint) => (

                                    <div
                                        key={complaint._id}
                                        className="rounded-xl border border-slate-200 p-5 transition hover:shadow-md"
                                    >

                                        <div className="flex flex-wrap items-center justify-between gap-3">

                                            <h3 className="text-xl font-bold text-slate-800">
                                                {complaint.title}
                                            </h3>

                                            <span className={`rounded-full px-4 py-2 text-sm font-semibold ${statusStyle(complaint.status)}`}>
                                                {complaint.status}
                                            </span>

                                        </div>

                                        <p className="mt-4 text-slate-600">
                                            {complaint.description}
                                        </p>

                                        <div className="mt-4 grid grid-cols-1 gap-3 rounded-lg bg-slate-50 p-4 md:grid-cols-2">

                                            <p className="text-sm text-slate-600">
                                                <strong>Student:</strong>{" "}
                                                {complaint.submittedBy?.name || "Unknown"}
                                            </p>

                                            <p className="text-sm text-slate-600">
                                                <strong>Email:</strong>{" "}
                                                {complaint.submittedBy?.email || "Not available"}
                                            </p>

                                            <p className="text-sm text-slate-600">
                                                <strong>Category:</strong>{" "}
                                                {complaint.category}
                                            </p>

                                            <p className="text-sm text-slate-600">
                                                <strong>Status:</strong>{" "}
                                                {complaint.status}
                                            </p>

                                        </div>

                                        {complaint.image && (

                                            <div className="mt-4">

                                                <p className="mb-2 font-semibold text-slate-700">
                                                    Uploaded Image
                                                </p>

                                                <a
                                                    href={complaint.image}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    <img
                                                        src={complaint.image}
                                                        alt="Complaint"
                                                        className="h-40 w-48 rounded-lg border object-cover"
                                                    />
                                                </a>

                                            </div>

                                        )}

                                        {/* UPDATE STATUS */}
                                        <div className="mt-5">

                                            <label className="mb-2 block font-semibold text-slate-700">
                                                Update Complaint Status
                                            </label>

                                            <select
                                                value={complaint.status}
                                                onChange={(e) =>
                                                    updateStatus(
                                                        complaint._id,
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full max-w-xs rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                                            >
                                                <option value="Pending">
                                                    Pending
                                                </option>

                                                <option value="In Progress">
                                                    In Progress
                                                </option>

                                                <option value="Resolved">
                                                    Resolved
                                                </option>

                                            </select>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                )}

                {/* ANALYTICS SECTION */}
                {activeTab === "Analytics" && (

                    <div className="space-y-6">

                        {/* ANALYTICS SUMMARY */}
                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="mb-2 text-2xl font-bold text-slate-800">
                                Complaint Analytics
                            </h2>

                            <p className="mb-6 text-slate-500">
                                Overview of complaints submitted by students.
                            </p>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                                <StatCard
                                    title="Total"
                                    value={total}
                                    description="All complaints"
                                    color="text-slate-800"
                                />

                                <StatCard
                                    title="Pending"
                                    value={pending}
                                    description="Awaiting action"
                                    color="text-yellow-600"
                                />

                                <StatCard
                                    title="In Progress"
                                    value={progress}
                                    description="Being handled"
                                    color="text-blue-600"
                                />

                                <StatCard
                                    title="Resolved"
                                    value={resolved}
                                    description="Completed"
                                    color="text-green-600"
                                />

                            </div>

                        </div>

                        {/* STATUS ANALYTICS */}
                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="mb-6 text-xl font-bold text-slate-800">
                                Complaints by Status
                            </h2>

                            <ProgressBar
                                label="Pending"
                                value={pending}
                                color="bg-yellow-500"
                            />

                            <ProgressBar
                                label="In Progress"
                                value={progress}
                                color="bg-blue-600"
                            />

                            <ProgressBar
                                label="Resolved"
                                value={resolved}
                                color="bg-green-600"
                            />

                        </div>

                        {/* CATEGORY ANALYTICS */}
                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="mb-6 text-xl font-bold text-slate-800">
                                Complaints by Category
                            </h2>

                            <ProgressBar
                                label="Facilities"
                                value={facilities}
                                color="bg-purple-500"
                            />

                            <ProgressBar
                                label="Classroom"
                                value={classroom}
                                color="bg-blue-500"
                            />

                            <ProgressBar
                                label="Campus Services"
                                value={campusServices}
                                color="bg-orange-500"
                            />

                        </div>

                    </div>

                )}

            </main>

        </div>
    );
}

export default AdminDashboard;
