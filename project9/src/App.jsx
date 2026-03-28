import { useState } from 'react';

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Wireless Mouse', price: 25, qty: 1, img: "https://via.placeholder.com/50" },
  { id: 2, name: 'Mechanical Keyboard', price: 80, qty: 1, img: "https://via.placeholder.com/50" },
  { id: 3, name: 'Gaming Monitor', price: 200, qty: 1, img: "https://via.placeholder.com/50" }
];

export default function App() {
  const [cart, setCart] = useState(INITIAL_PRODUCTS);

  // Requirement: Quantity Calculation [cite: 249]
  const updateQuantity = (id, amount) => {
    setCart(cart.map(item => 
      item.id === id 
        ? { ...item, qty: Math.max(1, item.qty + amount) } 
        : item
    ));
  };

  // Requirement: Remove Items [cite: 249, 231]
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Requirement: Total Calculation [cite: 249]
  const totalBill = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: 'auto' }}>
      <h2 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>Your Shopping Cart</h2>
      
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map(item => (
            <div key={item.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              padding: '15px 0', 
              borderBottom: '1px solid #ddd' 
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img src={item.img} alt={item.name} style={{ borderRadius: '4px' }} />
                <div>
                  <h4 style={{ margin: 0 }}>{item.name}</h4>
                  <p style={{ margin: 0, color: '#666' }}>${item.price} each</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {/* Quantity Controls [cite: 156] */}
                <button onClick={() => updateQuantity(item.id, -1)} style={btnStyle}>-</button>
                <span style={{ fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                <button onClick={() => updateQuantity(item.id, 1)} style={btnStyle}>+</button>
                
                <button 
                  onClick={() => removeItem(item.id)} 
                  style={{ ...btnStyle, backgroundColor: '#ff4d4d', color: 'white', marginLeft: '10px' }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div style={{ marginTop: '20px', textAlign: 'right' }}>
            <h3>Total Bill: ${totalBill.toFixed(2)}</h3>
            <button style={{ 
              padding: '10px 20px', 
              backgroundColor: '#28a745', 
              color: 'white', 
              border: 'none', 
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}>
              Checkout Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const btnStyle = {
  padding: '5px 10px',
  cursor: 'pointer',
  border: '1px solid #ccc',
  backgroundColor: '#f8f9fa',
  borderRadius: '4px'
};