
import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Pending");

  const API = "http://localhost:5000/api/tasks";

  // GET all tasks
  const getTasks = async () => {
    try {
      const response = await axios.get(API);
      setTasks(response.data);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  // POST new task
  const addTask = async () => {
    if (!title.trim()) {
        alert("Please enter a task title");
        return;
    }

    try {
        await axios.post(API, {
            title: title,
            status: status
        });

        setTitle("");
        setStatus("Pending");
        getTasks();

    } catch (error) {
        console.log(error);
    }
    };
  // DELETE task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      getTasks();
    } catch (error) {
      console.log("Error deleting task:", error);
    }
  };

  // Load tasks when page opens
  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div style={{ padding: "30px" }}>

      <h1>PulseWorks Task Manager</h1>

      <input
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
      </select>

      <button onClick={addTask}>
        Add Task
      </button>

      <h2>Task List</h2>

      {tasks.map((task) => (
        <div key={task.id} style={{
          border: "1px solid gray",
          padding: "10px",
          margin: "10px",
          width: "300px"
        }}>

          <p>ID: {task.id}</p>
          <p>Title: {task.title}</p>
          <p>Status: {task.status}</p>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default App;
