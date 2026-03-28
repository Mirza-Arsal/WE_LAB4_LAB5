import { useState } from 'react';

const DATA = [
  { name: 'Ali', sub: 'Math', marks: 80 }, { name: 'Sara', sub: 'Physics', marks: 95 }, { name: 'Zain', sub: 'Math', marks: 70 }
];

export default function App() {
  const [list, setList] = useState(DATA);

  const sort = () => setList([...list].sort((a, b) => b.marks - a.marks)); // Sort logic 
  const filterMath = () => setList(DATA.filter(s => s.sub === 'Math')); // Filter logic 

  return (
    <div style={{ padding: '20px' }}>
      <h3>Student Marks Table with Sort & Filter</h3>
      <button onClick={sort}>Sort High-Low</button>
      <button onClick={filterMath}>Only Math</button>
      <button onClick={() => setList(DATA)}>Reset</button>
      <table border="1" width="100%">
        <thead><tr><th>Name</th><th>Subject</th><th>Marks</th></tr></thead>
        <tbody>{list.map((s, i) => <tr key={i}><td>{s.name}</td><td>{s.sub}</td><td>{s.marks}</td></tr>)}</tbody>
      </table>
    </div>
  );
}