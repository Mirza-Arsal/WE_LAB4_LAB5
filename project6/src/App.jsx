import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function App() {
  const [cart, setCart] = useState([]);
  const total = cart.reduce((s, i) => s + i.price, 0);

  return (
    <BrowserRouter>
      <nav><Link to="/">Home</Link> | <Link to="/cart">Cart ({cart.length})</Link></nav>
      <Routes>
        <Route path="/" element={
          <div style={{ display: 'flex', gap: '10px' }}>
            {[{id:1, name: 'Shoes', price: 50}, {id:2, name: 'Bag', price: 30}].map(p => (
              <div key={p.id} style={{ border: '1px solid gray', padding: '10px' }}>
                <h3>{p.name}</h3><button onClick={() => setCart([...cart, p])}>Add</button>
              </div>
            ))}
          </div>
        } />
        <Route path="/cart" element={
          <div>
            <h2>Total: ${total}</h2>
            <Link to="/checkout"><button>Checkout</button></Link>
          </div>
        } />
        <Route path="/checkout" element={<Checkout total={total} />} />
      </Routes>
    </BrowserRouter>
  );
}

function Checkout({ total }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); alert("Ordered!"); }}>
      <h3>Paying: ${total}</h3>
      <input placeholder="Address" required /><button>Finish</button>
    </form>
  );
}