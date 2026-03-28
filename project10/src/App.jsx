import { useState } from 'react';

export default function App() {
  // Requirement: State controls which tab is active 
  const [activeTab, setActiveTab] = useState('Profile');

  // Tab names for easy modification
  const tabs = {
    profile: "Profile",
    orders: "Orders",
    settings: "Settings"
  };

  // Inline Styles to match the dark theme in the image
  const containerStyle = {
    backgroundColor: '#121212', // Dark background
    color: 'white',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: '50px',
    fontFamily: 'sans-serif'
  };

  const tabContainerStyle = {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  };

  const getButtonStyle = (tabName) => ({
    padding: '10px 20px',
    cursor: 'pointer',
    backgroundColor: activeTab === tabName ? '#007bff' : 'white', // Blue for active
    color: activeTab === tabName ? 'white' : 'black',
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold'
  });

  const cardStyle = {
    border: '1px solid #444',
    borderRadius: '8px',
    padding: '40px',
    width: '400px',
    textAlign: 'center'
  };

  return (
    <div style={containerStyle}>
      {/* Heading Requirement */}
      <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>User Dashboard</h1>

      {/* Navigation Tabs */}
      <div style={tabContainerStyle}>
        <button 
          style={getButtonStyle(tabs.profile)} 
          onClick={() => setActiveTab(tabs.profile)}
        >
          {tabs.profile}
        </button>
        <button 
          style={getButtonStyle(tabs.orders)} 
          onClick={() => setActiveTab(tabs.orders)}
        >
          {tabs.orders}
        </button>
        <button 
          style={getButtonStyle(tabs.settings)} 
          onClick={() => setActiveTab(tabs.settings)}
        >
          {tabs.settings}
        </button>
      </div>

      {/* Content Cards controlled by state  */}
      <div style={cardStyle}>
        {activeTab === tabs.profile && (
          <div>
            <h2 style={{ marginBottom: '20px' }}>User Profile</h2>
            <p><strong>Name:</strong> John Doe</p>
            <p><strong>Email:</strong> john@example.com</p>
            <p><strong>Member Since:</strong> January 2024</p>
          </div>
        )}

        {activeTab === tabs.orders && (
          <div>
            <h2 style={{ marginBottom: '20px' }}>Your Orders</h2>
            <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
              <li style={{ marginBottom: '10px' }}>• Order #101 - Delivered ($50.00)</li>
              <li style={{ marginBottom: '10px' }}>• Order #105 - Processing ($120.00)</li>
              <li style={{ marginBottom: '10px' }}>• Order #110 - Shipped ($30.00)</li>
            </ul>
          </div>
        )}

        {activeTab === tabs.settings && (
          <div>
            <h2 style={{ marginBottom: '20px' }}>Account Settings</h2>
            <p>Toggle dark mode or update security preferences.</p>
            <button style={{ marginTop: '10px', padding: '5px 15px' }}>
              Change Password
            </button>
          </div>
        )}
      </div>
    </div>
  );
}