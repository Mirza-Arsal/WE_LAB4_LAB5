import React, { useState } from 'react';

function Counter() {
  // State to keep track of the current count
  const [count, setCount] = useState(0);
  // State to store the history of counts in an array
  const [history, setHistory] = useState([]);

  // Function to update count and add to history
  const updateCount = (newValue) => {
    setCount(newValue);
    // Adds the new value to the beginning of the history array
    setHistory([newValue, ...history]);
  };

  const resetCount = () => {
    setCount(0);
    setHistory([]);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>1. Counter with History</h1>
      <h2>Counter: {count}</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => updateCount(count + 1)} style={{ marginRight: '10px' }}>Increment</button>
        <button onClick={() => updateCount(count - 1)} style={{ marginRight: '10px' }}>Decrement</button>
        <button onClick={resetCount}>Reset</button>
      </div>

      <h3>Past Counts (History):</h3>
      <ul>
        {history.map((val, index) => (
          <li key={index}>Value: {val}</li>
        ))}
      </ul>
    </div>
  );
}

export default Counter;