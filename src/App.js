import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/config';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import WelcomePage from './pages/WelcomePage';
import Home from './pages/Home';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './pages/Dashboard';
import Modules from './pages/Modules';
import LearningMaterial from './pages/LearningMaterial';
import Quiz from './pages/Quiz';
import Results from './pages/Results';
import Certificate from './pages/Certificate';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import Resources from './pages/Resources';

// Import responsive styles
import './styles/Responsive.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Add viewport meta tag for mobile
  useEffect(() => {
    const viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
      document.head.appendChild(meta);
    }
  }, []);

  // Inline styles for the app
  const appContainerStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    overflowX: 'hidden'
  };

  const mainStyle = {
    flex: 1,
    paddingTop: isMobile ? '60px' : '80px', // Smaller padding on mobile
    width: '100%',
    maxWidth: '100vw',
    overflowX: 'hidden'
  };

  const welcomeMainStyle = {
    flex: 1,
    paddingTop: '0',
    width: '100%',
    maxWidth: '100vw',
    overflowX: 'hidden'
  };

  const loadingStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    fontSize: isMobile ? '18px' : '24px',
    fontWeight: 'bold',
    flexDirection: 'column',
    gap: '20px',
    textAlign: 'center',
    padding: '20px',
    width: '100%'
  };

  const spinnerStyle = {
    border: '4px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '50%',
    borderTop: '4px solid white',
    width: '40px',
    height: '40px',
    animation: 'spin 1s linear infinite'
  };

  // Add global styles using a style element
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = `
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        min-height: 100vh;
        line-height: 1.6;
        overflow-x: hidden;
        width: 100%;
      }

      #root {
        width: 100%;
        overflow-x: hidden;
      }

      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
        width: 100%;
      }

      /* Mobile container */
      @media (max-width: 768px) {
        .container {
          padding: 0 15px;
          max-width: 100%;
        }
      }

      .btn {
        padding: ${isMobile ? '14px 20px' : '12px 24px'};
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: ${isMobile ? '14px' : '16px'};
        font-weight: 500;
        transition: all 0.3s ease;
        text-decoration: none;
        display: inline-block;
        text-align: center;
        min-height: 44px; /* Touch-friendly */
        min-width: 44px;
        touch-action: manipulation;
      }

      .btn-primary {
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
      }

      .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
      }

      .btn-secondary {
        background: #6c757d;
        color: white;
      }

      .btn-success {
        background: #28a745;
        color: white;
      }

      .card {
        background: white;
        border-radius: ${isMobile ? '12px' : '15px'};
        padding: ${isMobile ? '20px' : '25px'};
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        margin-bottom: 20px;
        transition: transform 0.3s ease;
        width: 100%;
      }

      .card:hover {
        transform: translateY(-5px);
      }

      .grid {
        display: grid;
        gap: ${isMobile ? '15px' : '20px'};
        width: 100%;
      }

      .grid-2 {
        grid-template-columns: ${isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))'};
      }

      .grid-3 {
        grid-template-columns: ${isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))'};
      }

      .text-center {
        text-align: center;
      }

      .mt-20 {
        margin-top: 20px;
      }

      .mb-20 {
        margin-bottom: 20px;
      }

      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      /* Smooth scrolling */
      html {
        scroll-behavior: smooth;
      }

      /* Custom scrollbar */
      ::-webkit-scrollbar {
        width: 6px;
      }

      ::-webkit-scrollbar-track {
        background: #f1f1f1;
      }

      ::-webkit-scrollbar-thumb {
        background: #667eea;
        border-radius: 4px;
      }

      ::-webkit-scrollbar-thumb:hover {
        background: #764ba2;
      }

      /* Mobile optimizations */
      @media (max-width: 768px) {
        h1 {
          font-size: 1.8rem !important;
          line-height: 1.3 !important;
        }

        h2 {
          font-size: 1.5rem !important;
          line-height: 1.3 !important;
        }

        h3 {
          font-size: 1.3rem !important;
          line-height: 1.3 !important;
        }

        p {
          font-size: 14px !important;
          line-height: 1.5 !important;
        }

        .card {
          margin: 10px 0;
          padding: 15px;
        }

        .btn {
          width: 100%;
          margin: 5px 0;
        }
      }

      /* Extra small devices */
      @media (max-width: 480px) {
        .container {
          padding: 0 10px;
        }

        h1 {
          font-size: 1.5rem !important;
        }

        h2 {
          font-size: 1.3rem !important;
        }

        .card {
          padding: 12px;
          border-radius: 10px;
        }
      }

      /* Prevent horizontal scrolling */
      html, body {
        max-width: 100%;
        overflow-x: hidden;
        position: relative;
      }

      /* Improve touch targets for mobile */
      @media (max-width: 768px) {
        a, button, input, select {
          touch-action: manipulation;
        }

        input, select, textarea {
          font-size: 16px !important; /* Prevents zoom on iOS */
        }
      }
    `;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, [isMobile]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div style={loadingStyle}>
        <div style={spinnerStyle}></div>
        Loading CyberSafe Lesotho...
        {isMobile && <div style={{ fontSize: '14px', opacity: 0.8, marginTop: '10px' }}>Optimizing for mobile...</div>}
      </div>
    );
  }

  return (
    <Router>
      <div style={appContainerStyle}>
        <Routes>
          {/* Welcome Page - No Header/Footer */}
          <Route 
            path="/welcome" 
            element={
              <div style={appContainerStyle}>
                <main style={welcomeMainStyle}>
                  <WelcomePage isMobile={isMobile} />
                </main>
              </div>
            } 
          />
          
          {/* Auth Pages - No Header/Footer */}
          <Route 
            path="/login" 
            element={
              !user ? (
                <div style={appContainerStyle}>
                  <main style={welcomeMainStyle}>
                    <Login isMobile={isMobile} />
                  </main>
                </div>
              ) : (
                <Navigate to="/home" />
              )
            } 
          />
          <Route 
            path="/register" 
            element={
              !user ? (
                <div style={appContainerStyle}>
                  <main style={welcomeMainStyle}>
                    <Register isMobile={isMobile} />
                  </main>
                </div>
              ) : (
                <Navigate to="/home" />
              )
            } 
          />

          {/* Protected Routes - With Header/Footer */}
          <Route 
            path="/*" 
            element={
              user ? (
                <div style={appContainerStyle}>
                  <Header user={user} isMobile={isMobile} />
                  <main style={mainStyle}>
                    <Routes>
                      <Route path="/" element={<Home user={user} isMobile={isMobile} />} />
                      <Route path="/home" element={<Home user={user} isMobile={isMobile} />} />
                      <Route path="/dashboard" element={<Dashboard user={user} isMobile={isMobile} />} />
                      <Route path="/modules" element={<Modules user={user} isMobile={isMobile} />} />
                      <Route path="/module/:moduleId/learn" element={<LearningMaterial user={user} isMobile={isMobile} />} />
                      <Route path="/module/:moduleId/quiz" element={<Quiz user={user} isMobile={isMobile} />} />
                      <Route path="/results/:moduleId" element={<Results user={user} isMobile={isMobile} />} />
                      <Route path="/certificate/:moduleId" element={<Certificate user={user} isMobile={isMobile} />} />
                      <Route path="/profile" element={<Profile user={user} isMobile={isMobile} />} />
                      <Route path="/leaderboard" element={<Leaderboard user={user} isMobile={isMobile} />} />
                      <Route path="/resources" element={<Resources user={user} isMobile={isMobile} />} />
                      {/* Redirect any unknown routes to home */}
                      <Route path="*" element={<Navigate to="/home" />} />
                    </Routes>
                  </main>
                  <Footer isMobile={isMobile} />
                </div>
              ) : (
                <Navigate to="/welcome" />
              )
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;