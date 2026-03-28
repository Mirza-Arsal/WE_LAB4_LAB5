import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';

export default function App() {
  // LIFTED STATE: This array is shared across all pages
  const [students, setStudents] = useState([
    { id: '101', name: 'Ali Khan', email: 'ali@uni.edu', dept: 'Computer Science' },
    { id: '102', name: 'Sara Ahmed', email: 'sara@uni.edu', dept: 'Software Engineering' }
  ]);

  // Function to add a new student to the shared state
  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'Segoe UI, sans-serif' }}>
        {/* Navigation Bar */}
        <nav style={navStyle}>
          <h2 style={{ margin: 0 }}>University Portal</h2>
          <div>
            <Link style={linkStyle} to="/">Student List</Link>
            <Link style={linkStyle} to="/add">Add Student</Link>
            <Link style={linkStyle} to="/profiles">Profile Cards</Link>
          </div>
        </nav>

        <div style={{ padding: '40px', maxWidth: '1000px', margin: 'auto' }}>
          <Routes>
            {/* Route 1: Student List (Table) */}
            <Route path="/" element={<StudentTable students={students} />} />

            {/* Route 2: Add Student Form */}
            <Route path="/add" element={<AddStudentForm onAdd={addStudent} />} />

            {/* Route 3: Profile Cards */}
            <Route path="/profiles" element={<ProfileCards students={students} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

// --- COMPONENT 1: STUDENT TABLE ---
function StudentTable({ students }) {
  return (
    <div>
      <h1>Registered Students</h1>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead style={{ backgroundColor: '#f2f2f2' }}>
          <tr>
            <th style={tdStyle}>ID</th>
            <th style={tdStyle}>Name</th>
            <th style={tdStyle}>Email</th>
            <th style={tdStyle}>Department</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td style={tdStyle}>{s.id}</td>
              <td style={tdStyle}>{s.name}</td>
              <td style={tdStyle}>{s.email}</td>
              <td style={tdStyle}>{s.dept}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- COMPONENT 2: ADD STUDENT FORM ---
function AddStudentForm({ onAdd }) {
  const [formData, setFormData] = useState({ id: '', name: '', email: '', dept: 'Computer Science' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData); // Lifting state up to parent
    alert("Student Added Successfully!");
    setFormData({ id: '', name: '', email: '', dept: 'Computer Science' }); // Reset form
  };

  return (
    <div style={{ maxWidth: '400px' }}>
      <h1>Enroll New Student</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input placeholder="Student ID" value={formData.id} required
          onChange={e => setFormData({...formData, id: e.target.value})} style={inputStyle} />
        <input placeholder="Full Name" value={formData.name} required
          onChange={e => setFormData({...formData, name: e.target.value})} style={inputStyle} />
        <input type="email" placeholder="Email Address" value={formData.email} required
          onChange={e => setFormData({...formData, email: e.target.value})} style={inputStyle} />
        <select value={formData.dept} onChange={e => setFormData({...formData, dept: e.target.value})} style={inputStyle}>
          <option>Computer Science</option>
          <option>Software Engineering</option>
          <option>Electrical Engineering</option>
        </select>
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
          Submit Registration
        </button>
      </form>
    </div>
  );
}

// --- COMPONENT 3: PROFILE CARDS ---
function ProfileCards({ students }) {
  return (
    <div>
      <h1>Student Profiles</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
        {students.map(s => (
          <div key={s.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px', width: '200px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <div style={{ width: '60px', height: '60px', backgroundColor: '#007bff', borderRadius: '50%', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
              {s.name.charAt(0)}
            </div>
            <h3 style={{ textAlign: 'center', margin: '0 0 10px 0' }}>{s.name}</h3>
            <p style={{ fontSize: '0.8rem', color: '#666', textAlign: 'center' }}>{s.dept}</p>
            <p style={{ fontSize: '0.8rem', textAlign: 'center' }}>ID: {s.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- STYLES ---
const navStyle = { display: 'flex', justifyContent: 'space-between', padding: '20px 50px', backgroundColor: '#333', color: 'white' };
const linkStyle = { color: 'white', textDecoration: 'none', marginLeft: '20px', fontWeight: 'bold' };
const tdStyle = { padding: '12px', textAlign: 'left', border: '1px solid #ddd' };
const inputStyle = { padding: '10px', borderRadius: '4px', border: '1px solid #ccc' };