/*import express from "express";

const app=express();
const PORT=5000

app.get("/", (req,res) => {
    res.send("Good Morning to EveryOne hii")
});

app.get("/student", (req,res) => {
    res.json({
        id:101,
        name: "Gokul",
        department: "AIML"
    })
}
);

app.listen(PORT, () => {
    console.log('Server running on port ${PORT}');
});*/

import express from "express"
import cors from "cors"


const app=express();
const PORT=5000;

app.use(cors({
    orgin: "http://localhost:5173",
    methods: ["GET","POST","PUT","DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());



let tasks = [
    {
        id: 1,
        title: "Learn React",
        status: "Pending"
    },
    {
        id: 2,
        title: "Learn Express",
        status: "Completed"
    },
    {
        id: 3,
        title: "Learn Java",
        status: "Pending"

    }
];

// GET all tasks
app.get("/api/tasks", (req,res) => {
    res.status(200).json(tasks);
});
// app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });
// //Get one Task
app.get("/api/tasks/:id", (req,res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);

    if(!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }
    res.status(200).json(task);
});

//Post the data
app.post("/api/tasks", (req, res) => {
    const { title, status } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Valid task title is required"
        });
    }

    if (!["Pending", "Completed"].includes(status)) {
        return res.status(400).json({
            message: "Choose Pending or Completed"
        });
    }

    const newTask = {
        id: tasks.length
            ? Math.max(...tasks.map(task => task.id)) + 1
            : 1,
        title: title.trim(),
        status: status
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
});
app.put("/api/tasks/:id", (req,res) => {

    const id = Number(req.params.id);
    const { title, status } = req.body;

    const task = tasks.find(task => task.id === id);

    if(
        typeof title !== "string" || !title.trim() || !["Pending", "Completed"].includes(status)
    ) {
        return res.status(400).json({
            message: "Valid title and status are required"
        });
    }

    task.title = title.trim();
    task.status=status;

    res.status(200).json({
        message: "Task updated successfully",
        task
    });
});

app.delete("/api/tasks/title/:title", (req,res) => {
    const title = req.params.title;
    const existingTask = tasks.find(task => task.title === title);

    if(!existingTask){
        return res.status(404).json({
            message: "Task Not Found"
        });
    }

    tasks = tasks.filter(task => task.title !== title);
    res.status(200).json({
        message: "Task Deleted Successfully"
    });
});


app.listen(PORT, () => {
    console.log('Server Running on http://localhost:${PORT}');
});