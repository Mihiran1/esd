import React, { useState } from 'react';
import { Link, NavLink } from "react-router-dom"
import Home1 from "../assets/Home/Login.jpg";

// Mock images for demo - replace with your actual imports
// const login = "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop";
const Google = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png";
const FB = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/512px-Facebook_f_logo_%282019%29.svg.png";
const Apple = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/512px-Apple_logo_black.svg.png";

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Account created successfully! You can now login.');
        // Clear form
        setFormData({
          name: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
        // Store token if provided (Note: localStorage not available in this environment)
        // if (data.token) {
        //   localStorage.setItem('token', data.token);
        // }
        console.log('Signup successful:', data);
        // Redirect to login or dashboard
        // window.location.href = '/login';
      } else {
        setError(data.message || 'Signup failed');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
      console.error('Signup error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginClick = () => {
    // In your actual app, use react-router navigation
    console.log('Navigate to login page');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-4xl md:h-[70vh] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-5 h-full">
          
          {/* Image - 3/5 */}
          <div className="md:col-span-3 hidden md:block">
            <img
              src={Home1}
              alt="Signup Visual"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content - 2/5 */}
          <div className="md:col-span-2 p-8 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-5 text-center">Sign Up</h2>
            <h3 className='text-[13px] mx-6 mb-7 text-center'>Create your account and start planning amazing parties!</h3>
            
            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 text-sm">
                {success}
              </div>
            )}

            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <button 
                onClick={handleSubmit}
                disabled={loading}
                className={`w-full py-2 rounded text-white font-medium ${
                  loading 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-orange-500 hover:bg-orange-600'
                }`}
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
              <Link to="/login">
              <p 
                onClick={handleLoginClick}
                className='text-[12px] text-blue-400 mt-[-5px] mb-3 cursor-pointer hover:underline text-center'
              >
                Already have an account? Login
              </p></Link>
            </div>
            
            {/* <div className='flex gap-2 items-center justify-center mt-4'>
              <img src={Google} alt="Google Signup" className='w-6 h-6 sm:w-8 sm:h-8 cursor-pointer hover:opacity-80'/>
              <img src={FB} alt="Facebook Signup" className='w-4 h-4 sm:w-5 sm:h-5 cursor-pointer hover:opacity-80'/>
              <img src={Apple} alt="Apple Signup" className='w-7 h-8 sm:w-9 sm:h-10 cursor-pointer hover:opacity-80'/>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;