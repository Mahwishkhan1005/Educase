import { useNavigate } from 'react-router-dom';
import topImage from '../assets/Welcome.png'; // <-- Ensure this matches your filename
import './Welcome.css';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        
        {/* Image is now placed at the very top of the content */}
        <img src={topImage} alt="Welcome Graphic" className="welcome-image" />
        
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <div className="welcome-buttons">
          <button 
            className="btn-primary" 
            onClick={() => navigate('/signup')}
          >
            Create Account
          </button>
          <button 
            className="btn-secondary" 
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Welcome;