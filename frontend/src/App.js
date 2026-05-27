import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [filter, setFilter] = useState("All");

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async () => {
    if (!title || !description || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/tasks", {
        title,
        description,
        dueDate,
      });

      setTitle("");
      setDescription("");
      setDueDate("");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Toggle Complete
  const toggleComplete = async (task) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${task._id}`,
        {
          completed: !task.completed,
        }
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>✨ Task Manager</h1>

      {/* INPUT SECTION */}
      <div className="form-section">
        <input
          type="text"
          placeholder="Enter Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button className="add-btn" onClick={addTask}>
          + Add Task
        </button>
      </div>

      {/* FILTERS */}
      <div className="filters">
        <button onClick={() => setFilter("All")}>
          All
        </button>

        <button onClick={() => setFilter("Completed")}>
          Completed
        </button>

        <button onClick={() => setFilter("Pending")}>
          Pending
        </button>
      </div>

      {/* TASKS */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <h2 className="empty">
            No Tasks Found
          </h2>
        ) : (
          filteredTasks.map((task) => (
            <div className="task-card" key={task._id}>
              <div className="task-header">
                <h3>{task.title}</h3>

                <span
                  className={
                    task.completed
                      ? "status completed"
                      : "status pending"
                  }
                >
                  {task.completed
                    ? "Completed"
                    : "Pending"}
                </span>
              </div>

              <p className="desc">
                {task.description}
              </p>

              <p className="date">
                📅 Due:
                {" "}
                {task.dueDate?.substring(0, 10)}
              </p>

              <div className="task-buttons">
                <button
                  className="toggle-btn"
                  onClick={() => toggleComplete(task)}
                >
                  Toggle Status
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;