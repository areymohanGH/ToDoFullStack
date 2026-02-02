import { useEffect, useState } from "react";
import "./App.css";
import { getTasks, addTask as addTaskAPI, deleteTask as deleteTaskAPI } from "./services/taskService";


function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks().then((res) => setTasks(res.data));
  }, []);

  const addTask = () => {
    if (task.trim() === "") return;

    addTaskAPI({ title: task }).then((res) => {
      setTasks([...tasks, res.data]);
      setTask("");
    });
  };

  const deleteTask = (id) => {
    deleteTaskAPI(id).then(() => {
      setTasks(tasks.filter(t => t.id !== id));
    })
  };
  return (
    <>
      <div className="container">
        <h1>To-Do App</h1>
        <div className="input">
          <input
            className="inputBox"
            type="text"
            placeholder="Write your task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="addBtn" onClick={addTask}>
            Add
          </button>
        </div>
        <ul>
          {tasks.map((t) => (
            <>
              <div className="tasks" key={t.id}>
                <li>{t.title}</li>
                <button className="deleteBtn" onClick={() => deleteTask(t.id)}>
                  Delete
                </button>
              </div>
            </>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
