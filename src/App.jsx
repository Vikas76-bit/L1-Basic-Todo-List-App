import { useState } from 'react';
import './App.css';

function App() {
    // Initialize state with sample tasks as per requirements
    const [tasks, setTasks] = useState(["Buy milk", "Study React"]);
    const [inputValue, setInputValue] = useState("");
    const [error, setError] = useState("");

    // Handle input change
    const handleInputChange = (e) => {
        setInputValue(e.target.value);
        if (error) setError(""); // Clear error when user starts typing
    };

    // Add new task to the list
    const handleAddTask = () => {
        // Validate input to avoid adding empty tasks (Bonus requirement)
        const trimmedValue = inputValue.trim();

        if (trimmedValue === "") {
            setError("Please enter a task!");
            // Add error visual feedback
            const inputElement = document.querySelector('.todo-input');
            inputElement.classList.add('input-error');
            setTimeout(() => {
                inputElement.classList.remove('input-error');
            }, 400);
            return;
        }

        // Add the new task
        setTasks([...tasks, trimmedValue]);
        setInputValue("");
        setError("");
    };

    // Handle Enter key press for better UX
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    };

    // Delete a specific task
    const handleDeleteTask = (indexToDelete) => {
        const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
        setTasks(updatedTasks);
    };

    // Clear all tasks (reset to empty array)
    const handleClearAll = () => {
        setTasks([]);
    };

    return (
        <div className="todo-container">
            {/* Header Section */}
            <header className="todo-header">
                <h1 className="todo-title">✨ My Todo List</h1>
                <p className="todo-subtitle">Stay organized and productive</p>
            </header>

            {/* Input Section */}
            <div className="todo-input-section">
                <input
                    type="text"
                    className="todo-input"
                    placeholder="What needs to be done?"
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    aria-label="Task input"
                />
                <button
                    className="btn btn-primary"
                    onClick={handleAddTask}
                    aria-label="Add task"
                >
                    Add Task
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <p className="error-message" role="alert">{error}</p>
            )}

            {/* Task List or Empty State */}
            {tasks.length === 0 ? (
                // Display message when list is empty (Bonus requirement)
                <div className="empty-state">
                    <div className="empty-state-icon">📝</div>
                    <p className="empty-state-text">No tasks available.</p>
                </div>
            ) : (
                <ul className="todo-list" role="list">
                    {tasks.map((task, index) => (
                        <li
                            key={index}
                            className="todo-item"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <span className="todo-item-text">{task}</span>
                            <button
                                className="btn btn-delete"
                                onClick={() => handleDeleteTask(index)}
                                aria-label={`Delete task: ${task}`}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {/* Footer with Task Count and Clear All Button */}
            <footer className="todo-footer">
                <div className="task-count">
                    {tasks.length > 0 && (
                        <>
                            <span className="task-count-number">{tasks.length}</span>
                            {' '}{tasks.length === 1 ? 'task' : 'tasks'} remaining
                        </>
                    )}
                </div>
                {tasks.length > 0 && (
                    <button
                        className="btn btn-secondary"
                        onClick={handleClearAll}
                        aria-label="Clear all tasks"
                    >
                        Clear All
                    </button>
                )}
            </footer>
        </div>
    );
}

export default App;
