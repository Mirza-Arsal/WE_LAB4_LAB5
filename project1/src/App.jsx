import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const changeCount = (val) => {
    const newCount = count + val;
    setCount(newCount);
    setHistory([newCount, ...history]); // Adds new count to history list
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Counter: {count}</h1>
      <button onClick={() => changeCount(1)}>Increment</button>
      <button onClick={() => changeCount(-1)}>Decrement</button>
      <button onClick={() => {setCount(0); setHistory([]);}}>Reset</button>
      <h3>Past Counts:</h3>
      <ul>{history.map((h, i) => <li key={i}>{h}</li>)}</ul>
    </div>
  );
}