
/*import { useEffect, useState } from "react";
import axios from "axios";

function Todos() {
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos")
            .then(response => response.json())
            .then(data => setTodos(data))
            .catch(error => console.log(error));
    }, []);

    return (
        <div>
            <h1>Todos List</h1>

            {todos.slice(0,20).map(todo  => (
                <p key={todo.id}>
                    {todo.id}. {todo.title}-{todo.completed ? "Completed":"Not Completed"}
                </p>
            ))}
        </div>
    );
}

export default Todos;*/


import { useEffect, useState } from "react";
import axios from "axios";

function Todos() {
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/todos")
            .then(response => setTodos(response.data))
            .catch(error => console.log(error));
    }, []);

    return (
        <div>
            <h1>Todos List</h1>

            {todos.slice(0,20).map(todo  => (
                <p key={todo.id}>
                    {todo.id}. {todo.title}-{todo.completed ? "Completed":"Not Completed"}
                </p>
            ))}
        </div>
    );
}

export default Todos;

