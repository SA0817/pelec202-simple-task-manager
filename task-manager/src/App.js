import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, removeTask, toggleDone } from "./features/taskSlice";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.taskList);

  const handleAddTask = () => {
    if (task.trim() === "") return;

    dispatch(addTask(task));
    setTask("");
  };

  return (
    <div className="app-container">
      <div className="card">
        <h2 className="title">Task Manager</h2>
        <p className="name">Jhonas C. San Agustin</p>
        <p className="section">BSIT-2A</p>

        <div className="input-section">
          <input
            className="input"
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTask();
            }}
          />

          <button className="button" onClick={handleAddTask}>
            Add
          </button>
        </div>

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add something ✨</p>
          ) : (
            <ul>
              {tasks.map((t) => (
                <li key={t.id} className="task-item">


                  <span className={t.done ? "done" : ""}>
                    {t.text}
                  </span>

                  <div className="btn-group">

                    <button
                      className="done-btn"
                      onClick={() => dispatch(toggleDone(t.id))}
                    >
                      Done
                    </button>

                    <button
                      className="remove-btn"
                      onClick={() => dispatch(removeTask(t.id))}
                    >
                      Remove
                    </button>

                  </div>

                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;