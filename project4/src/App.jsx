import { useState } from 'react';

const ITEMS = [
  { name: 'Laptop', price: 1000 }, { name: 'Phone', price: 500 }, { name: 'Tablet', price: 300 }
];

export default function App() {
  const [query, setQuery] = useState("");
  
  const filtered = ITEMS.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || p.price.toString().includes(query)
  ); // Filter logic 

  return (
    <div style={{ padding: '20px' }}>
      <h3>Product Card Catalog</h3>
      <input placeholder="Search name or price..." onChange={e => setQuery(e.target.value)} />
      {filtered.map((p, i) => <p key={i}>{p.name} - ${p.price}</p>)}
    </div>
  );
}