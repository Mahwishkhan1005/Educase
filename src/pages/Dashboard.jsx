import React from 'react';
import { useNavigate } from 'react-router-dom';
// Import your saved avatar image (adjust the filename if needed)
import avatarImg from '../assets/Profile.png'; 
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    window.alert("You have successfully logged out of your PopX account.");
    // Using replace: true ensures the user cannot hit the back button to return to the dashboard after logging out
    navigate('/', { replace: true });
  };

  return (
    <div className="dashboard-container">
      {/* Top Header - White Background */}
      <div className="dashboard-header">
        <h2>Account Settings</h2>
        
        {/* Logout Button moved to the header */}
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Main Content - Gray Background */}
      <div className="dashboard-content">
        
        {/* Profile Card Area */}
        <div className="profile-section">
          
          <div className="avatar-container">
            <img src={avatarImg} alt="User Avatar" className="avatar-image" />
            
            {/* The overlapping purple camera badge */}
            <div className="camera-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
          </div>

          <div className="user-details">
            <h3 className="user-name">Marry Doe</h3>
            <p className="user-email">Marry@Gmail.Com</p>
          </div>
          
        </div>

        {/* Description Text */}
        <p className="description-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        {/* Dotted Divider */}
        <hr className="divider" />
        
      </div>
    </div>
  );
}

export default Dashboard;