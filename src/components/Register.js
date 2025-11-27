/* eslint-disable no-dupe-keys */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { FaEye, FaEyeSlash, FaUser, FaEnvelope, FaLock, FaSchool, FaGraduationCap, FaBirthdayCake, FaRocket } from 'react-icons/fa';

const Register = ({ isMobile = false }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    grade: '8',
    age: '13',
    school: 'Lesotho High School'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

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

    if (formData.password !== formData.confirmPassword) {
      setError('Oops! Passwords don\'t match! 🔑');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password needs to be at least 6 characters long! 📏');
      setLoading(false);
      return;
    }

    if (parseInt(formData.age) < 13 || parseInt(formData.age) > 20) {
      setError('Age must be between 13 and 20 years! 🎂');
      setLoading(false);
      return;
    }

    try {
      // Create user account
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email, 
        formData.password
      );

      // Update user profile
      await updateProfile(userCredential.user, {
        displayName: `${formData.firstName} ${formData.lastName}`
      });

      // Save additional user data to Firestore
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        grade: formData.grade,
        age: parseInt(formData.age),
        school: formData.school,
        createdAt: new Date(),
        completedModules: [],
        quizResults: [],
        totalScore: 0,
        certificates: [],
        lastLogin: new Date(),
        progress: {
          modulesCompleted: 0,
          totalQuizzes: 0,
          averageScore: 0
        }
      });

      // Always navigate to login page after successful registration
      navigate('/login', { 
        state: { 
          message: '🎉 Welcome to the Cyber Crew! Your account is ready! Time to level up!',
          email: formData.email 
        }
      });
    } catch (error) {
      console.error('Registration error:', error);
      if (error.code === 'auth/email-already-in-use') {
        setError('This email is already in the game! Try another one or login! 📧');
      } else if (error.code === 'auth/invalid-email') {
        setError('That email looks sus! Check it again! 🤔');
      } else if (error.code === 'auth/weak-password') {
        setError('Password too weak! Make it stronger to level up your security! 💪');
      } else {
        setError('Oops! Something went wrong. Try again, champion! 🛠️');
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
    maxWidth: isMobile ? '100%' : '480px',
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

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
    gap: isMobile ? '12px' : '16px'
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
    top: '-9px',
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
            <FaRocket />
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
            Join The Cyber Crew! 🎮
          </h1>
          <p style={{ 
            color: '#666', 
            fontSize: isMobile ? '15px' : '17px',
            lineHeight: '1.6',
            margin: 0,
            fontWeight: '600'
          }}>
            Level up your cybersecurity skills and become a digital ninja! 🥷
          </p>
        </div>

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
          {/* Name Fields */}
          <div style={gridStyle}>
            <div style={inputContainerStyle}>
              <FaUser style={inputIconStyle} />
              <input
                type="text"
                name="firstName"
                placeholder="👤 First name"
                value={formData.firstName}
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
            <div style={inputContainerStyle}>
              <input
                type="text"
                name="lastName"
                placeholder="👤 Last name"
                value={formData.lastName}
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
          </div>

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
              placeholder="🔒 Super secret password"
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

          {/* Confirm Password */}
          <div style={inputContainerStyle}>
            <FaLock style={inputIconStyle} />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="🔒 Confirm your secret code"
              value={formData.confirmPassword}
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
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Grade and Age */}
          <div style={gridStyle}>
            <div style={inputContainerStyle}>
              <FaGraduationCap style={inputIconStyle} />
              <select
                name="grade"
                value={formData.grade}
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
              >
                <option value="">🎓 Your Grade</option>
                {[8, 9, 10, 11].map(grade => (
                  <option key={grade} value={grade.toString()}>Grade {grade}</option>
                ))}
              </select>
            </div>

            <div style={inputContainerStyle}>
              <FaBirthdayCake style={inputIconStyle} />
              <select
                name="age"
                value={formData.age}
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
              >
                <option value="">🎂 Your Age</option>
                {Array.from({ length: 8 }, (_, i) => i + 13).map(age => (
                  <option key={age} value={age.toString()}>{age} years</option>
                ))}
              </select>
            </div>
          </div>

          {/* School */}
          <div style={inputContainerStyle}>
            <FaSchool style={inputIconStyle} />
            <input
              type="text"
              name="school"
              value={formData.school}
              readOnly
              style={{ 
                ...inputStyle, 
                backgroundColor: '#f0f2f5', 
                color: '#8a8d91', 
                cursor: 'not-allowed',
                borderColor: '#dddfe2',
                fontWeight: '600'
              }}
            />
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
                Creating Your Player Profile... 🎮
              </div>
            ) : (
              '🚀 Launch My Cyber Journey!'
            )}
          </button>
        </form>

        {/* Divider */}
        <div style={dividerStyle}>
          <span style={dividerTextStyle}>🔥 OR 🔥</span>
        </div>

        {/* Login Link */}
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <Link 
            to="/login" 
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
            🎮 Already In The Game? Login!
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
            🎯 By joining, you're unlocking epic cybersecurity quests, 
            leveling up your skills, and becoming a digital ninja! 
            Let's game on! 🥷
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
              boxShadow: 0 15px 35px rgba(255, 107, 107, 0.7);
              transform: rotate(-5deg) scale(1.05);
            }
            100% {
              boxShadow: 0 10px 25px rgba(255, 107, 107, 0.5);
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

export default Register;