
import { useState, useEffect } from 'react';
import './App.css';
import TaskItem from './TaskItem';

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('tasks');

  return savedTasks ? JSON.parse(savedTasks) : [];
});
useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}, [tasks]);
  const [filter, setFilter] = useState("All");

  function addTask() {
    if (task.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  function deleteTask(id) {
    setTasks(
      tasks.filter((item) => item.id !== id)
    );
  }

  const total = tasks.length;

const completed = tasks.filter(
  (item) => item.completed
).length;

const pending = total - completed;

const filteredTasks = tasks.filter((item) => {
  if (filter === "Pending") {
    return !item.completed;
  }

  if (filter === "Completed") {
    return item.completed;
  }

  return true;
});

  return (
    <div className="app">

      <h1>My Study Task Board</h1>

      <p>Organize your tasks and stay productive!</p>

      <div className="task-container">

        <h2>My Tasks</h2>
        <div className="filters">

  <button onClick={() => setFilter("All")}>
    All
  </button>

  <button onClick={() => setFilter("Pending")}>
    Pending
  </button>

  <button onClick={() => setFilter("Completed")}>
    Completed
  </button>

</div>

    <div className="stats">

  <div className="stat-box">
    <h3>{total}</h3>
    <p>Total Tasks</p>
  </div>

  <div className="stat-box">
    <h3>{pending}</h3>
    <p>Pending</p>
  </div>

  <div className="stat-box">
    <h3>{completed}</h3>
    <p>Completed</p>
  </div>

</div>

        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              addTask();
            }
          }}
        />

        <button onClick={addTask}>
          Add Task
        </button>

        {tasks.length === 0 ? (
          <p>No tasks added yet. Start by adding one!</p>
        ) : (
          <ul>
            {filteredTasks.map((item) => (
  <TaskItem
    key={item.id}
    task={item}
    onToggle={toggleTask}
    onDelete={deleteTask}
  />
))}
          </ul>
        )}

      </div>

    </div>
  );
}

export default App;
