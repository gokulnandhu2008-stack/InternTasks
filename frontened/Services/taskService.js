import axios from "axios";

//Backend base URL
const API="http://localhost:5000/api/task";

// GET - Fetch all tasks
export const getTask = () => {
    return axios.get(API);
};

// GET - Fetch a single task
export const getTaskById = (id) => {
    return axios.get(API + "/" +id);
};

//POST - Create a new task
export const createTask = (task) => {
    return axios.post(API, task);
};

//PUT - Update an existing task
export const updateTask = (id,task) => {
    return axios.put(API + "/" + id,task);
};

//DELETE - Delete a task
export const deleteTask = (id) => {
    return axios.delete(API + "/" + id);
};