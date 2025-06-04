// =====FILE COMMENT BEGINS=====
//  1. Developer Name: Kashyap Kotak
//  2. Developer Email ID: kashyap@quixilinx.com
//  3. File Description: React component handling user login. It collects user credentials, sends them to backend API, handles response, and manages auth state.
//  4. Components List:
//     1. LoginPage - Displays login form, handles input, submission, and error display.
//  5. Date Created: 04-06-2025
//  6. Date Modified: 04-06-2025
//  7. Version number: 1.0
//  8. Current version Developer Name: Kashyap Kotak
//  9. Current version Developer Email ID: kashyap@quixilinx.com
// 10. Current version description: Created login form, integrated API call, added error handling and localStorage for token.
// =====FILE COMMENT ENDS======

import React, { useState } from 'react';
import axios from 'axios';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      alert('Login successful!');
      // Redirect to dashboard or home page here
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl mb-6 font-bold">Login</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className="w-full p-2 mb-6 border border-gray-300 rounded"
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
