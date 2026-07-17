 import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import './ToDoList.css';

export default function ToDoList() {
    let [todos, setTodos] = useState([{task: "Learn React", id: uuidv4(), isDone: false}]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos((prevTodos) => {
            return [...prevTodos, {task: newTodo, id: uuidv4(), isDone: false}];
        });
        setNewTodo("");
    }

    let updateTodo = (event) => {
        setNewTodo(event.target.value);
    }

    let deleteTodo = (id) => {
        setTodos((prevTodos) => {
            return prevTodos.filter((todo) => todo.id !== id);
        });
    }

    let markAllAsDone = () => {
        setTodos((prevTodos) => {
            return prevTodos.map((todo) => {
                return {...todo, isDone: true};
            });
        });
    }

    let markAsDone = (id) => {
        setTodos((prevTodos) => {
            return prevTodos.map((todo) => {
                if (todo.id === id) {
                    return {...todo, isDone: true};
                }
                return todo;
            });
        });
    }

    return (
        <div className="todo-container">

            <h1>✨ To-Do List</h1>

            <div className="input-group">
                <input
                    placeholder="Enter a new task..."
                    value={newTodo}
                    onChange={updateTodo}
                />

                <button className="btn" onClick={addNewTask}>
                    Add Task
                </button>
            </div>

            <button className="btn clear-btn" onClick={() => setTodos([])}>
                Clear All
            </button>

            <ul className="todo-list">
                {todos.map((todo) => (
                    <li className="todo-item" key={todo.id}>

                        <span
                            className={`todo-text ${todo.isDone ? "done" : ""}`}
                        >
                            {todo.task}
                        </span>

                        <div className="todo-buttons">

                            <button
                                className="btn done-btn"
                                onClick={() => markAsDone(todo.id)}
                            >
                                Done
                            </button>

                            <button
                                className="btn delete-btn"
                                onClick={() => deleteTodo(todo.id)}
                            >
                                Delete
                            </button>

                        </div>

                    </li>
                ))}
            </ul>

            <button className="btn mark-all" onClick={markAllAsDone}>
                Mark All as Done
            </button>

        </div>
    );
}