import { useState } from 'react';

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });

  const submit = (e) => {
    e.preventDefault();
    setUsers([...users, form]); // Form -> Add to list 
    setForm({ name: '', email: '' });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>User Registration</h3>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <button>Register</button>
      </form>
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
        {users.map((u, i) => (
          <div key={i} style={{ border: '1px solid black', padding: '10px' }}>
            <h4>{u.name}</h4><p>{u.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}