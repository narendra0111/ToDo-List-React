import { useState, useRef, useEffect } from "react";
import './App.css'

function App() {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  if (!saved) return [];
  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
});

  const bottomRef = useRef(null);
  const prevLengthRef = useRef(tasks.length);



const handleAddTask = () =>{
  const text = taskText.trim();
  if(!text) return ;

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false,
  };
  setTasks((prevTasks)=>[...prevTasks, newTask]);
  setTaskText("");
};

const handleDeleteTask =(id)=> {
  setTasks((prevTasks)=> prevTasks.filter((task)=> task.id!==id));
};

const handleToggleCompleted = (id) =>{
  setTasks((prevTasks)=>
  prevTasks.map((task)=>
  task.id===id ? {...task, completed: !task.completed} : task)
  );

};

useEffect(() => {
  // only scroll if a new task was added (length increased)
  if (tasks.length > prevLengthRef.current) {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  // update previous length for next time
  prevLengthRef.current = tasks.length;
}, [tasks]);

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);


const handleClearAll = () => {
  setTasks([]); 
  localStorage.removeItem("tasks"); 
};


  return (
  <div className="app">
    <div className="todo-card">
      <h1 className="title">My ToDo List</h1>

      <div className="input-row">
        <input
          type="text"
          placeholder="Add a Task..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          className="task-input"
        />
        <button onClick={handleAddTask} className="add-btn">
          Add
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Add your first one 🚀</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li className="task-item" key={task.id}>
              <div className="task-left">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleCompleted(task.id)}
                  className="task-checkbox"
                />
                <span
                  className={`task-text ${
                    task.completed ? "task-text-completed" : ""
                  }`}
                >
                  {task.text}
                </span>
              </div>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </li>
          ))}
          <div ref={bottomRef}></div>
          

          {tasks.length > 0 && (
  <button className="clear-btn" onClick={handleClearAll}>
    Clear All
  </button>
)}

        </ul>
      )}
    </div>
  </div>
);
}

export default App
