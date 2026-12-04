
import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard({ user, onLogout }) {
    const [complaints, setComplaints] = useState([]);
    const [activeTab, setActiveTab] = useState("Dashboard");

    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "Facilities"
    });

    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");

    const fetchComplaints = async () => {
        try {
            const response = await API.get("/complaints/my");
            setComplaints(response.data.complaints || []);
        } catch (error) {
            setMessage("Unable to fetch complaints");
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            formData.append("title", form.title);
            formData.append("description", form.description);
            formData.append("category", form.category);

            if (image) {
                formData.append("image", image);
            }

            const response = await API.post(
                "/complaints",
                formData
            );

            setMessage(response.data.message || "Complaint submitted successfully!");

            setForm({
                title: "",
                description: "",
                category: "Facilities"
            });

            setImage(null);
            e.target.reset();

            await fetchComplaints();

            setActiveTab("My Complaints");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Complaint submission failed"
            );
        }
    };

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

    const statusStyle = (status) => {
        if (status === "Resolved") {
            return "bg-green-100 text-green-700";
        }

        if (status === "In Progress") {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-yellow-100 text-yellow-700";
    };

    return (
        <div className="min-h-screen bg-slate-100 md:flex">

            {/* SIDEBAR */}
            <aside className="w-full bg-slate-900 p-6 text-white md:min-h-screen md:w-64">

                <h2 className="mb-10 text-2xl font-bold">
                    🎓 Student Portal
                </h2>

                <nav className="space-y-3">

                    {[
                        "Dashboard",
                        "Submit Complaint",
                        "My Complaints"
                    ].map((item) => (
                        <button
                            key={item}
                            onClick={() => {
                                setActiveTab(item);
                                setMessage("");
                            }}
                            className={`w-full rounded-lg px-4 py-3 text-left font-medium transition ${
                                activeTab === item
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                            }`}
                        >
                            {item === "Dashboard" && "📊 "}
                            {item === "Submit Complaint" && "📝 "}
                            {item === "My Complaints" && "📋 "}
                            {item}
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
                            Student Account
                        </p>
                        <p className="font-semibold text-slate-800">
                            {user.name}
                        </p>
                    </div>

                </div>

                {/* SUCCESS / ERROR MESSAGE */}
                {message && (
                    <div className="mb-6 rounded-lg bg-blue-50 p-4 text-blue-700">
                        {message}
                    </div>
                )}

                {/* DASHBOARD SECTION */}
                {activeTab === "Dashboard" && (
                    <>

                        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <p className="text-slate-500">Total Complaints</p>
                                <h2 className="mt-3 text-3xl font-bold text-slate-800">
                                    {total}
                                </h2>
                                <p className="mt-2 text-sm text-blue-600">
                                    All submitted complaints
                                </p>
                            </div>

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <p className="text-slate-500">Pending</p>
                                <h2 className="mt-3 text-3xl font-bold text-yellow-600">
                                    {pending}
                                </h2>
                                <p className="mt-2 text-sm text-slate-500">
                                    Waiting for action
                                </p>
                            </div>

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <p className="text-slate-500">In Progress</p>
                                <h2 className="mt-3 text-3xl font-bold text-blue-600">
                                    {progress}
                                </h2>
                                <p className="mt-2 text-sm text-slate-500">
                                    Being handled
                                </p>
                            </div>

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <p className="text-slate-500">Resolved</p>
                                <h2 className="mt-3 text-3xl font-bold text-green-600">
                                    {resolved}
                                </h2>
                                <p className="mt-2 text-sm text-slate-500">
                                    Successfully completed
                                </p>
                            </div>

                        </div>

                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="mb-4 text-xl font-bold text-slate-800">
                                Recent Complaints
                            </h2>

                            {complaints.length === 0 ? (
                                <p className="text-slate-500">
                                    No complaints submitted yet.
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
                                                {complaint.category}
                                            </p>
                                        </div>

                                        <span className={`rounded-full px-4 py-2 text-sm font-semibold ${statusStyle(complaint.status)}`}>
                                            {complaint.status}
                                        </span>
                                    </div>
                                ))
                            )}

                        </div>

                        <button
                            onClick={() => setActiveTab("Submit Complaint")}
                            className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            + Submit New Complaint
                        </button>

                    </>
                )}

                {/* SUBMIT COMPLAINT SECTION */}
                {activeTab === "Submit Complaint" && (

                    <div className="max-w-3xl rounded-xl bg-white p-6 shadow-sm md:p-8">

                        <h2 className="mb-2 text-2xl font-bold text-slate-800">
                            Submit New Complaint
                        </h2>

                        <p className="mb-6 text-slate-500">
                            Provide the details of your issue below.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label className="mb-2 block font-semibold text-slate-700">
                                    Complaint Title
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter complaint title"
                                    value={form.title}
                                    onChange={(e) =>
                                        setForm({ ...form, title: e.target.value })
                                    }
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold text-slate-700">
                                    Description
                                </label>

                                <textarea
                                    placeholder="Describe your complaint in detail"
                                    rows="5"
                                    value={form.description}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            description: e.target.value
                                        })
                                    }
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold text-slate-700">
                                    Category
                                </label>

                                <select
                                    value={form.category}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            category: e.target.value
                                        })
                                    }
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                                >
                                    <option value="Facilities">Facilities</option>
                                    <option value="Classroom">Classroom</option>
                                    <option value="Campus Services">Campus Services</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold text-slate-700">
                                    Upload Image (Optional)
                                </label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setImage(e.target.files[0])}
                                    className="w-full rounded-lg border border-slate-300 p-3"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
                            >
                                Submit Complaint
                            </button>

                        </form>

                    </div>

                )}

                {/* MY COMPLAINTS SECTION */}
                {activeTab === "My Complaints" && (

                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <h2 className="mb-6 text-2xl font-bold text-slate-800">
                            My Complaints
                        </h2>

                        {complaints.length === 0 ? (
                            <p className="text-slate-500">
                                No complaints submitted yet.
                            </p>
                        ) : (

                            <div className="space-y-5">

                                {complaints.map((complaint) => (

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

                                        <p className="mt-3 text-slate-600">
                                            {complaint.description}
                                        </p>

                                        <p className="mt-3 text-sm font-medium text-slate-500">
                                            Category: {complaint.category}
                                        </p>

                                        {complaint.image && (
                                            <img
                                                src={complaint.image}
                                                alt="Complaint proof"
                                                className="mt-4 h-40 w-48 rounded-lg border object-cover"
                                            />
                                        )}

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                )}

            </main>

        </div>
    );
}

export default Dashboard;
