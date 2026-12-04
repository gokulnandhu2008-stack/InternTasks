
import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axiosInstance.get("/todos")
            .then(response => {
                setTasks(response.data.slice(0, 20));
            })
            .catch(error => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) return <h2>Loading tasks...</h2>;

    if (error) return <h2>Error: {error}</h2>;

    return (
        <div className="page">
            <h1>Tasks</h1>
            <p>Your latest 20 tasks</p>

            <div className="task-list">
                {tasks.map(task => (
                    <div className="task-card" key={task.id}>
                        <h3>{task.title}</h3>

                        <p>
                            Status: {task.completed
                                ? "Completed"
                                : "Not Completed"}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Tasks;
