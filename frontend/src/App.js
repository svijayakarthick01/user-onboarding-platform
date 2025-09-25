import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import components
import Login from './components/Login';
import Register from './components/Register';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import Navigation from './components/Navigation';

// Import services
import authService from './services/authService';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = authService.getCurrentUser();
    setCurrentUser(user);
    setLoading(false);
  }, []);

  const logout = () => {
    authService.logout();
    setCurrentUser(null);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Navigation currentUser={currentUser} logout={logout} />
        
        <div className="container-fluid">
          <Routes>
            <Route 
              path="/login" 
              element={
                !currentUser ? 
                  <Login setCurrentUser={setCurrentUser} /> : 
                  currentUser.role === 'ADMIN' ? 
                    <Navigate to="/admin" /> : 
                    <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/register" 
              element={!currentUser ? <Register /> : <Navigate to="/dashboard" />} 
            />
            <Route 
              path="/dashboard" 
              element={
                currentUser ? 
                  <UserDashboard currentUser={currentUser} /> : 
                  <Navigate to="/login" />
              } 
            />
            <Route 
              path="/admin" 
              element={
                currentUser && currentUser.role === 'ADMIN' ? 
                  <AdminDashboard currentUser={currentUser} /> : 
                  <Navigate to="/login" />
              } 
            />
            <Route 
              path="/" 
              element={
                currentUser ? 
                  currentUser.role === 'ADMIN' ? 
                    <Navigate to="/admin" /> : 
                    <Navigate to="/dashboard" /> : 
                  <Navigate to="/login" />
              } 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
