import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link, NavLink } from "react-router-dom"
import Home1 from "../assets/Home/Login.jpg";


// Mock images for demo - replace with your actual imports
// const login = 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
const Google = 'https://developers.google.com/identity/images/g-logo.png';
const FB = 'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg';
const Apple = 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg';

function Login() {

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Login successful!');
        navigate('/admin')
        
        // Store token if provided (in a real app, consider more secure storage)
        if (data.token) {
          // localStorage.setItem('authToken', data.token);
          console.log('Token received:', data.token);
        }
        
        // Store user data if provided
        if (data.user) {
          // localStorage.setItem('userData', JSON.stringify(data.user));
          console.log('User data:', data.user);
        }

        // Handle successful login
        console.log('Login successful:', data);
        // You can redirect here or update global state
        
      } else {
        setError(data.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupClick = () => {
    // Navigate to signup page - implement your navigation logic here
    console.log('Navigate to signup');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-4xl md:h-[60vh] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-5 h-full">
          
          {/* Image - 3/5 */}
          <div className="md:col-span-3 hidden md:block">
            <img
              src={Home1}
              alt="Login Visual"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content - 2/5 */}
          <div className="md:col-span-2 p-8 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-5 text-center">Login</h2>
            <h3 className='text-[13px] mx-6 mb-7 text-center'>Welcome back! Access your party essentials in one click.</h3>
            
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
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <p className='text-[12px] text-blue-400 mt-[-5px] mb-6 cursor-pointer hover:underline'>
                Forgot Password?
              </p>
              <button 
                onClick={handleSubmit}
                disabled={isLoading}
                className={`w-full text-white py-2 rounded transition-colors ${
                  isLoading 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-orange-500 hover:bg-orange-600'
                }`}
              >
                {isLoading ? 'Logging in...' : 'Login'}
              </button><br />
              <Link to="/signup"> 
              <p 
                onClick={handleSignupClick}
                className='text-[12px] text-blue-400 mt-[-5px] mb-3 cursor-pointer hover:underline'
              >
                Don't have an account? Sign up
              </p>
              </Link>
            </div>

            {/* <div className='flex gap-2 items-center justify-center mt-4'>
              <img 
                src={Google} 
                alt="Login with Google" 
                className='w-5 h-5 mb-2 sm:w-8 sm:h-8 cursor-pointer hover:opacity-80 transition-opacity'
              />
              <img 
                src={FB} 
                alt="Login with Facebook" 
                className='w-4 h-4 sm:w-5 sm:h-5 cursor-pointer hover:opacity-80 transition-opacity'
              />
              <img 
                src={Apple} 
                alt="Login with Apple" 
                className='w-7 h-8 sm:w-9 sm:h-10 cursor-pointer hover:opacity-80 transition-opacity'
              />
            </div> */}
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default Login;