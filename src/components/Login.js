/* eslint-disable no-dupe-keys */
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaUserNinja } from 'react-icons/fa';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Get success message from registration
  const successMessage = location.state?.message;
  const registeredEmail = location.state?.email;

  // Pre-fill email if coming from registration
  useEffect(() => {
    if (registeredEmail) {
      setFormData(prev => ({ ...prev, email: registeredEmail }));
    }
  }, [registeredEmail]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      navigate('/');
    } catch (error) {
      console.error('Login error:', error);
      if (error.code === 'auth/invalid-credential') {
        setError('Oops! Wrong email or password. Try again! 🤔');
      } else if (error.code === 'auth/user-not-found') {
        setError('No account found with this email. Wanna join the crew? 🚀');
      } else if (error.code === 'auth/wrong-password') {
        setError('Wrong password! Check those keys again! 🔑');
      } else if (error.code === 'auth/too-many-requests') {
        setError('Whoa! Too many tries! Chill for a bit! ⏳');
      } else {
        setError('Oops! Something went wrong. Try again! 🛠️');
      }
    } finally {
      setLoading(false);
    }
  };

  // Gaming/cyber background image URL
  const cyberGamingBg = "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80";

  // Responsive styles
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `linear-gradient(rgba(102, 51, 153, 0.85), rgba(255, 105, 180, 0.85)), url(${cyberGamingBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: isMobile ? 'scroll' : 'fixed',
    padding: isMobile ? '15px' : '20px',
    fontFamily: "'Segoe UI', Roboto, -apple-system, BlinkMacSystemFont, sans-serif",
    position: 'relative',
    width: '100%',
    maxWidth: '100vw',
    overflowX: 'hidden'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    padding: isMobile ? '30px 20px' : '50px 40px',
    borderRadius: isMobile ? '20px' : '25px',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
    width: '100%',
    maxWidth: isMobile ? '100%' : '450px',
    border: '3px solid rgba(255, 215, 0, 0.5)',
    backdropFilter: 'blur(10px)',
    animation: 'slideUp 0.6s ease-out',
    position: 'relative',
    overflow: 'hidden'
  };

  const inputContainerStyle = {
    position: 'relative',
    marginBottom: isMobile ? '16px' : '20px'
  };

  const inputStyle = {
    width: '100%',
    padding: isMobile ? '14px 16px 14px 45px' : '16px 20px 16px 50px',
    border: '3px solid #e0e0e0',
    borderRadius: isMobile ? '15px' : '18px',
    fontSize: '16px',
    backgroundColor: '#f8f9fa',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    fontFamily: 'inherit',
    outline: 'none',
    color: '#1c1e21',
    WebkitAppearance: 'none',
    minHeight: isMobile ? '44px' : 'auto',
    fontWeight: '500'
  };

  const inputFocusStyle = {
    borderColor: '#ff6b6b',
    backgroundColor: 'white',
    boxShadow: '0 0 0 4px rgba(255, 107, 107, 0.2)',
    transform: 'translateY(-2px)'
  };

  const inputIconStyle = {
    position: 'absolute',
    left: isMobile ? '15px' : '18px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#ff6b6b',
    fontSize: isMobile ? '16px' : '18px',
    transition: 'color 0.3s ease'
  };

  const buttonStyle = {
    width: '100%',
    padding: isMobile ? '16px' : '18px',
    background: 'linear-gradient(135deg, #ff6b6b, #ffd93d)',
    color: '#2c3e50',
    border: 'none',
    borderRadius: isMobile ? '15px' : '18px',
    fontSize: isMobile ? '16px' : '18px',
    fontWeight: '800',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    fontFamily: 'inherit',
    marginBottom: isMobile ? '16px' : '20px',
    boxShadow: '0 8px 20px rgba(255, 107, 107, 0.4)',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '44px',
    touchAction: 'manipulation',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  };

  const dividerStyle = {
    borderBottom: '2px dashed #e0e0e0',
    margin: isMobile ? '20px 0' : '25px 0',
    textAlign: 'center',
    position: 'relative'
  };

  const dividerTextStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    padding: '0 15px',
    color: '#ff6b6b',
    fontSize: isMobile ? '13px' : '14px',
    fontWeight: '800',
    position: 'absolute',
    top: isMobile ? '-9px' : '-10px',
    left: '50%',
    transform: 'translateX(-50%)'
  };

  const passwordToggleStyle = {
    position: 'absolute',
    right: isMobile ? '12px' : '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: '#ff6b6b',
    cursor: 'pointer',
    fontSize: isMobile ? '16px' : '18px',
    padding: '8px',
    borderRadius: '10px',
    transition: 'all 0.2s ease',
    minHeight: '44px',
    minWidth: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {/* Animated Background Elements */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '100px',
          height: '100px',
          background: 'linear-gradient(135deg, #ff6b6b, #ffd93d)',
          borderRadius: '50%',
          opacity: '0.1',
          animation: 'float 3s ease-in-out infinite'
        }}></div>
        
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-30px',
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '50%',
          opacity: '0.1',
          animation: 'float 4s ease-in-out infinite reverse'
        }}></div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '24px' : '32px', position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: isMobile ? '70px' : '90px',
            height: isMobile ? '70px' : '90px',
            background: 'linear-gradient(135deg, #ff6b6b, #ffd93d, #667eea)',
            borderRadius: '25px',
            marginBottom: isMobile ? '16px' : '20px',
            color: 'white',
            fontSize: isMobile ? '28px' : '36px',
            boxShadow: '0 10px 25px rgba(255, 107, 107, 0.5)',
            animation: 'pulse 2s infinite',
            transform: 'rotate(-5deg)'
          }}>
            <FaUserNinja />
          </div>
          <h1 style={{ 
            background: 'linear-gradient(135deg, #ff6b6b, #ffd93d, #667eea)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: isMobile ? '8px' : '12px', 
            fontSize: isMobile ? '28px' : '36px', 
            fontWeight: '900',
            letterSpacing: '-1px',
            lineHeight: '1.2',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
          }}>
            Welcome Back, Cyber Warrior! 🎮
          </h1>
          <p style={{ 
            color: '#666', 
            fontSize: isMobile ? '15px' : '17px',
            lineHeight: '1.6',
            margin: 0,
            fontWeight: '600'
          }}>
            Ready to level up your cybersecurity skills? Let's go! 🚀
          </p>
        </div>

        {/* Success Message from Registration */}
        {successMessage && (
          <div style={{
            background: 'linear-gradient(135deg, #e8f5e8, #d4edda)',
            color: '#27ae60',
            padding: isMobile ? '12px 16px' : '16px 20px',
            borderRadius: isMobile ? '15px' : '18px',
            marginBottom: isMobile ? '16px' : '20px',
            border: '3px solid #2ecc71',
            fontSize: isMobile ? '14px' : '15px',
            textAlign: 'center',
            fontWeight: '700',
            boxShadow: '0 4px 12px rgba(46, 204, 113, 0.2)',
            lineHeight: '1.4',
            position: 'relative',
            zIndex: 2
          }}>
            🎉 {successMessage}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div style={{
            background: 'linear-gradient(135deg, #ffe6e6, #ffcdd2)',
            color: '#e74c3c',
            padding: isMobile ? '12px 16px' : '16px 20px',
            borderRadius: isMobile ? '15px' : '18px',
            marginBottom: isMobile ? '16px' : '20px',
            border: '3px solid #e74c3c',
            fontSize: isMobile ? '14px' : '15px',
            textAlign: 'center',
            fontWeight: '700',
            boxShadow: '0 4px 12px rgba(231, 76, 60, 0.2)',
            lineHeight: '1.4',
            position: 'relative',
            zIndex: 2
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 2 }}>
          {/* Email */}
          <div style={inputContainerStyle}>
            <FaEnvelope style={inputIconStyle} />
            <input
              type="email"
              name="email"
              placeholder="📧 Your epic email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => {
                e.target.style.borderColor = '#e0e0e0';
                e.target.style.backgroundColor = '#f8f9fa';
                e.target.style.boxShadow = 'none';
                e.target.style.transform = 'translateY(0)';
              }}
            />
          </div>

          {/* Password */}
          <div style={inputContainerStyle}>
            <FaLock style={inputIconStyle} />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="🔒 Secret password"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => {
                e.target.style.borderColor = '#e0e0e0';
                e.target.style.backgroundColor = '#f8f9fa';
                e.target.style.boxShadow = 'none';
                e.target.style.transform = 'translateY(0)';
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={passwordToggleStyle}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#ff6b6b';
                e.target.style.color = 'white';
                e.target.style.transform = 'translateY(-50%) scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#ff6b6b';
                e.target.style.transform = 'translateY(-50%) scale(1)';
              }}
              onTouchStart={(e) => {
                e.target.style.backgroundColor = '#ff6b6b';
                e.target.style.color = 'white';
                e.target.style.transform = 'translateY(-50%) scale(1.1)';
              }}
              onTouchEnd={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#ff6b6b';
                e.target.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              ...buttonStyle,
              background: loading ? 
                'linear-gradient(135deg, #bdc3c7, #95a5a6)' : 
                'linear-gradient(135deg, #ff6b6b, #ffd93d)',
              cursor: loading ? 'not-allowed' : 'pointer',
              transform: loading ? 'none' : 'translateY(0)',
              opacity: loading ? 0.8 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-3px) scale(1.02)';
                e.target.style.boxShadow = '0 12px 25px rgba(255, 107, 107, 0.5)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 8px 20px rgba(255, 107, 107, 0.4)';
              }
            }}
            onTouchStart={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-1px) scale(1.01)';
                e.target.style.boxShadow = '0 10px 20px rgba(255, 107, 107, 0.5)';
              }
            }}
            onTouchEnd={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 8px 20px rgba(255, 107, 107, 0.4)';
              }
            }}
          >
            {loading ? (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: isMobile ? '8px' : '12px',
                fontSize: isMobile ? '14px' : '16px'
              }}>
                <div style={{
                  width: isMobile ? '16px' : '20px',
                  height: isMobile ? '16px' : '20px',
                  border: '2px solid transparent',
                  borderTop: '2px solid #2c3e50',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                Leveling In... 🎮
              </div>
            ) : (
              '🚀 Launch Login!'
            )}
          </button>
        </form>

        {/* Divider */}
        <div style={dividerStyle}>
          <span style={dividerTextStyle}>🔥 OR 🔥</span>
        </div>

        {/* Register Link */}
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <Link 
            to="/register" 
            style={{ 
              display: 'inline-block',
              padding: isMobile ? '14px 24px' : '16px 32px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: isMobile ? '15px' : '18px',
              fontSize: isMobile ? '14px' : '16px',
              fontWeight: '800',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
              minHeight: '44px',
              lineHeight: '1.4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px) scale(1.02)';
              e.target.style.boxShadow = '0 12px 25px rgba(102, 126, 234, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
            }}
            onTouchStart={(e) => {
              e.target.style.transform = 'translateY(-1px) scale(1.01)';
              e.target.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.5)';
            }}
            onTouchEnd={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
            }}
          >
            🎯 Join The Cyber Crew!
          </Link>
        </div>

        {/* Gaming Notice */}
        <div style={{ 
          marginTop: isMobile ? '20px' : '25px', 
          padding: isMobile ? '12px' : '16px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.1), rgba(255, 217, 61, 0.1))',
          borderRadius: isMobile ? '15px' : '18px',
          border: '2px dashed #ff6b6b',
          position: 'relative',
          zIndex: 2
        }}>
          <p style={{ 
            color: '#666', 
            fontSize: isMobile ? '12px' : '13px', 
            lineHeight: '1.5',
            margin: 0,
            fontWeight: '600'
          }}>
            🎮 By logging in, you're joining the ultimate cybersecurity gaming experience! 
            Level up your skills and become a digital ninja! 🥷
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px) scale(0.9);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          @keyframes pulse {
            0% {
              box-shadow: 0 10px 25px rgba(255, 107, 107, 0.5);
              transform: rotate(-5deg) scale(1);
            }
            50% {
              box-shadow: 0 15px 35px rgba(255, 107, 107, 0.7);
              transform: rotate(-5deg) scale(1.05);
            }
            100% {
              box-shadow: 0 10px 25px rgba(255, 107, 107, 0.5);
              transform: rotate(-5deg) scale(1);
            }
          }
          
          @keyframes float {
            0% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(180deg);
            }
            100% {
              transform: translateY(0px) rotate(360deg);
            }
          }
          
          /* Mobile-specific optimizations */
          @media (max-width: 768px) {
            input, select, textarea {
              font-size: 16px !important;
            }
            
            .form-container {
              padding: 15px;
            }
          }

          /* Improve touch targets */
          button, a {
            touch-action: manipulation;
          }

          /* Prevent blue highlight on touch */
          * {
            -webkit-tap-highlight-color: transparent;
          }

          /* Smooth transitions for all interactive elements */
          * {
            transition: all 0.2s ease;
          }
        `}
      </style>
    </div>
  );
}; 

export default Login;