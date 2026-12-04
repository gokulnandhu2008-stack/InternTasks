
import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Analytics() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        axiosInstance.get("/todos")
            .then(response => setTasks(response.data))
            .catch(error => console.log(error));
    }, []);

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = tasks.length - completed;

    return (
        <div className="page">
            <h1>Analytics</h1>
            <p>Task performance overview</p>

            <div className="analytics-grid">
                <div className="analytics-card">
                    <h2>{tasks.length}</h2>
                    <p>Total Tasks</p>
                </div>

                <div className="analytics-card">
                    <h2>{completed}</h2>
                    <p>Completed Tasks</p>
                </div>

                <div className="analytics-card">
                    <h2>{pending}</h2>
                    <p>Pending Tasks</p>
                </div>
            </div>
        </div>
    );
}

export default Analytics;
