import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

function Signup() {
  const navigate = useNavigate();

  // State for all the form fields
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'Yes' // Defaulting to 'Yes' based on the design
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    // In a real app, you would use axios here. 
    // For the UI assignment, we navigate to the account page using 'replace' 
    // so the user cannot use the back button to return to the signup form.
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="signup-container">
      <div className="signup-header">
        <h1 className="signup-title">Create your<br />PopX account</h1>
      </div>

      <form onSubmit={handleCreateAccount} className="signup-form">
        <div className="scrollable-inputs">
          {/* Full Name */}
          <div className="input-group">
            <label>Full Name<span className="required">*</span></label>
            <input 
              type="text" 
              name="fullName"
              placeholder="Marry Doe"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone Number */}
          <div className="input-group">
            <label>Phone number<span className="required">*</span></label>
            <input 
              type="tel" 
              name="phoneNumber"
              placeholder="Marry Doe"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email Address */}
          <div className="input-group">
            <label>Email address<span className="required">*</span></label>
            <input 
              type="email" 
              name="email"
              placeholder="Marry Doe"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password<span className="required">*</span></label>
            <input 
              type="password" 
              name="password"
              placeholder="Marry Doe"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Company Name */}
          <div className="input-group">
            <label>Company name</label>
            <input 
              type="text" 
              name="companyName"
              placeholder="Marry Doe"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>

          {/* Agency Radio Buttons */}
          <div className="radio-group-container">
            <p className="radio-label">Are you an Agency?<span className="required">*</span></p>
            <div className="radio-options">
              <label className="radio-container">
                <input 
                  type="radio" 
                  name="isAgency" 
                  value="Yes"
                  checked={formData.isAgency === 'Yes'}
                  onChange={handleChange}
                />
                <span className="checkmark"></span>
                Yes
              </label>
              
              <label className="radio-container">
                <input 
                  type="radio" 
                  name="isAgency" 
                  value="No"
                  checked={formData.isAgency === 'No'}
                  onChange={handleChange}
                />
                <span className="checkmark"></span>
                No
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button locked at the bottom */}
        <div className="submit-wrapper">
          <button type="submit" className="btn-signup">
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
}

export default Signup;