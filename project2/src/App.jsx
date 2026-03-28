import { useState } from 'react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const add = () => {
    if (task) {
      setTodos([...todos, { text: task, done: false }]); // Add to array 
      setTask("");
    }
  };

  return (
    
    <div style={{ padding: '20px' }}>
      <h3>To Do App</h3>
      <input value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={add}>Add</button>
      {todos.map((t, i) => (
        <div key={i} style={{ textDecoration: t.done ? 'line-through' : 'none' }}>
          {t.text} 
          <button onClick={() => {
            const newT = [...todos]; newT[i].done = !newT[i].done; setTodos(newT);
          }}>Done</button>
          <button onClick={() => setTodos(todos.filter((_, idx) => idx !== i))}>Delete</button>
        </div>
      ))}
    </div>
  );
}