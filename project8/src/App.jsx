import { useState } from 'react';

export default function App() {
  const [val, setVal] = useState(0);
  const [log, setLog] = useState([]);

  const convert = (c) => {
    const f = (c * 9/5) + 32;
    setVal(f);
    setLog([...log, `${c}°C to ${f}°F`]); // History log 
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Temperature Converter</h3>
      <input type="number" onChange={(e) => convert(e.target.value)} />
      <h3>Result: {val}°F</h3>
      <h4>History:</h4>
      {log.map((entry, i) => <p key={i}>{entry}</p>)}
    </div>
  );
}