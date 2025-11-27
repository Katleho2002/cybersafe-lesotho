/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaArrowRight, 
  FaLock, 
  FaUserShield, 
  FaMobileAlt,
  FaUsers,
  FaCheckCircle,
  FaGraduationCap,
  FaGlobeAfrica,
  FaHeart,
  FaGamepad,
  FaRocket,
  FaStar,
  FaCrown
} from 'react-icons/fa';

const WelcomePage = ({ isMobile = false }) => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Auto-rotate features
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: '🎮',
      title: 'Level Up Your Security',
      description: 'Game-like lessons that make learning cybersecurity exciting! 🔥',
      color: '#FF416C'
    },
    {
      icon: '📱',
      title: 'Phone Protection Pro',
      description: 'Keep your phone & socials safe from hackers! 📲',
      color: '#00CDAC'
    },
    {
      icon: '🛡️',
      title: 'Password Power Moves',
      description: 'Create passwords so strong even hackers give up 💪',
      color: '#4776E6'
    },
    {
      icon: '🎯',
      title: 'Scam Spotter Pro',
      description: 'Spot fake messages & scams like a pro 😎',
      color: '#FF8C00'
    }
  ];

  // Cyber-themed background with green and white colors
  const containerStyle = {
    minHeight: '100vh',
    background: `linear-gradient(rgba(0, 147, 68, 0.85), rgba(0, 36, 125, 0.9)), url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.1&auto=format&fit=crop&w=2070&q=80')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    color: 'white',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: isMobile ? '20px 15px' : '40px 20px',
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
    maxWidth: '100vw'
  };

  const floatingEmojisStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0,
    fontSize: '24px'
  };

  const floatingEmoji = (top, left, emoji, animationDelay) => ({
    position: 'absolute',
    top: `${top}%`,
    left: `${left}%`,
    fontSize: isMobile ? '20px' : '28px',
    animation: `float 6s ease-in-out ${animationDelay}s infinite, spin 8s linear ${animationDelay}s infinite`,
    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
  });

  const heroStyle = {
    maxWidth: isMobile ? '100%' : '900px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 2,
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
    transition: 'all 0.8s ease',
    width: '100%',
    padding: isMobile ? '0 10px' : '0'
  };

  const buttonStyle = {
    background: 'linear-gradient(45deg, #00247D, #4776E6)',
    color: 'white',
    padding: isMobile ? '16px 30px' : '20px 50px',
    borderRadius: '25px',
    border: 'none',
    fontSize: isMobile ? '1.2rem' : '1.4rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: isMobile ? '10px' : '15px',
    boxShadow: '0 8px 25px rgba(0, 36, 125, 0.4)',
    margin: isMobile ? '8px 0' : '10px',
    position: 'relative',
    overflow: 'hidden',
    width: isMobile ? '100%' : 'auto',
    minHeight: '44px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    background: 'transparent',
    border: '3px solid rgba(255, 255, 255, 0.9)',
    boxShadow: '0 8px 25px rgba(255, 255, 255, 0.3)',
    backdropFilter: 'blur(10px)'
  };

  const featuresGridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: isMobile ? '20px' : '30px',
    maxWidth: '1200px',
    margin: isMobile ? '40px auto 0' : '80px auto 0',
    position: 'relative',
    zIndex: 2,
    width: '100%',
    padding: isMobile ? '0 10px' : '0'
  };

  const featureCardStyle = {
    background: 'rgba(255, 255, 255, 0.15)',
    padding: isMobile ? '25px 20px' : '40px 30px',
    borderRadius: '20px',
    backdropFilter: 'blur(15px)',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    textAlign: 'center',
    transition: 'all 0.4s ease',
    position: 'relative',
    overflow: 'hidden',
    width: '100%'
  };

  const ctaSectionStyle = {
    marginTop: isMobile ? '40px' : '80px',
    textAlign: 'center',
    background: 'rgba(255, 255, 255, 0.15)',
    padding: isMobile ? '30px 20px' : '60px 40px',
    borderRadius: '25px',
    backdropFilter: 'blur(20px)',
    border: '2px solid rgba(255, 255, 255, 0.4)',
    maxWidth: isMobile ? '100%' : '700px',
    position: 'relative',
    zIndex: 2,
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
    width: '100%',
    margin: isMobile ? '0 15px' : '0 auto'
  };

  const trustIndicatorsStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: isMobile ? '15px' : '30px',
    maxWidth: '900px',
    margin: isMobile ? '30px auto' : '50px auto',
    width: '100%',
    padding: isMobile ? '0 10px' : '0'
  };

  const trustCardStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: isMobile ? '20px 15px' : '25px 20px',
    borderRadius: '15px',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    width: '100%'
  };

  const buttonContainerStyle = {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    gap: isMobile ? '10px' : '20px',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    maxWidth: isMobile ? '100%' : '500px',
    margin: '0 auto'
  };

  // Lesotho High School Badge
  const schoolBadgeStyle = {
    background: 'linear-gradient(45deg, #00247D, #009344)',
    padding: isMobile ? '12px 20px' : '15px 30px',
    borderRadius: '50px',
    border: '3px solid rgba(255, 255, 255, 0.8)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: isMobile ? '20px' : '30px',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  return (
    <div style={containerStyle}>
      {/* Floating Emojis Background */}
      <div style={floatingEmojisStyle}>
        <div style={floatingEmoji(10, 10, '🔒', 0)}>🔒</div>
        <div style={floatingEmoji(20, 85, '📱', 2)}>📱</div>
        <div style={floatingEmoji(60, 15, '🎮', 4)}>🎮</div>
        <div style={floatingEmoji(80, 80, '🛡️', 1)}>🛡️</div>
        <div style={floatingEmoji(40, 90, '🌟', 3)}>🌟</div>
        <div style={floatingEmoji(85, 20, '⚡', 2.5)}>⚡</div>
        <div style={floatingEmoji(15, 70, '🎯', 1.5)}>🎯</div>
        <div style={floatingEmoji(30, 50, '🔥', 0.5)}>🔥</div>
        <div style={floatingEmoji(70, 60, '💯', 3.5)}>💯</div>
        <div style={floatingEmoji(25, 25, '🏔️', 2)}>🏔️</div>
        <div style={floatingEmoji(75, 75, '👑', 1)}>👑</div>
      </div>

      {/* Main Content */}
      <div style={heroStyle}>
        {/* Lesotho High School Badge */}
        <div style={schoolBadgeStyle}>
          <FaGraduationCap style={{ fontSize: isMobile ? '1.5rem' : '2rem', color: '#FFF' }} />
          <span style={{ 
            fontWeight: 'bold', 
            fontSize: isMobile ? '1rem' : '1.2rem',
            color: 'white',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            fontStyle: 'normal'
          }}>
            🇱🇸 Official Lesotho High School Edition 🇱🇸
          </span>
        </div>

        {/* Animated Logo/Brand */}
        <div style={{ 
          marginBottom: isMobile ? '25px' : '40px',
          animation: 'bounce 2s ease-in-out infinite'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            padding: isMobile ? '20px' : '25px',
            borderRadius: '50%',
            display: 'inline-block',
            marginBottom: isMobile ? '15px' : '25px',
            backdropFilter: 'blur(10px)',
            border: '3px solid rgba(255, 255, 255, 0.4)',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            <FaGamepad style={{ 
              fontSize: isMobile ? '3rem' : '4rem', 
              color: '#fff',
              filter: 'drop-shadow(0 5px 15px rgba(255, 255, 255, 0.5))'
            }} />
          </div>
          
          <h1 style={{ 
            fontSize: isMobile ? '2.8rem' : '4.8rem', 
            fontWeight: 'bold', 
            marginBottom: isMobile ? '15px' : '20px',
            background: 'linear-gradient(45deg, #FFFFFF, #02180cff, #FFFFFF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 5px 15px rgba(13, 127, 53, 0.3)',
            lineHeight: '1.1',
            wordWrap: 'break-word',
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            fontStyle: 'normal'
          }}>
            CyberSafe
            <br />
            <span style={{ fontSize: isMobile ? '2.2rem' : '3.8rem', opacity: 0.9 }}>
              Lesotho
            </span>
          </h1>
          
          <div style={{
            background: 'linear-gradient(45deg, rgba(0, 147, 68, 0.4), rgba(0, 36, 125, 0.3))',
            padding: isMobile ? '12px 25px' : '15px 40px',
            borderRadius: '30px',
            display: 'inline-block',
            border: '3px solid rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(10px)',
            maxWidth: '100%'
          }}>
            <span style={{ 
              color: '#FFD700', 
              fontWeight: 'bold', 
              fontSize: isMobile ? '1.1rem' : '1.3rem',
              textShadow: '0 2px 10px rgba(255, 215, 0, 0.5)',
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              fontStyle: 'normal'
            }}>
              🦸‍♂️ Become a Cybersecurity Superhero! 🚀
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <h2 style={{ 
          fontSize: isMobile ? '2rem' : '3.5rem', 
          marginBottom: isMobile ? '15px' : '25px',
          lineHeight: '1.3',
          fontWeight: 'bold',
          textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          wordWrap: 'break-word',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          fontStyle: 'normal'
        }}>
          Level Up Your Digital Safety!
          <br />
          <span style={{ 
            fontSize: isMobile ? '1.6rem' : '2.8rem', 
            opacity: 0.9,
            background: 'linear-gradient(45deg, #06270dff, #00247D)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontStyle: 'normal'
          }}>
            Game On, Stay Safe! 🎮
          </span>
        </h2>

        <p style={{ 
          fontSize: isMobile ? '1.1rem' : '1.5rem', 
          marginBottom: isMobile ? '30px' : '50px', 
          opacity: '0.95',
          lineHeight: '1.7',
          maxWidth: '100%',
          margin: isMobile ? '0 auto 30px' : '0 auto 50px',
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
          padding: isMobile ? '0 10px' : '0',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          fontStyle: 'normal'
        }}>
          <strong>Lesotho High School Students! 🎉</strong> Learn cybersecurity through engaging games & challenges. 
          Protect your phone, identify scams, and become a digital safety expert! It's actually fun! 😎
        </p>

        {/* Action Buttons */}
        <div style={{ marginBottom: isMobile ? '30px' : '60px', width: '100%' }}>
          <div style={buttonContainerStyle}>
            <button 
              style={buttonStyle}
              onClick={() => navigate('/register')}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.target.style.transform = 'translateY(-5px) scale(1.05)';
                  e.target.style.boxShadow = '0 15px 35px rgba(0, 36, 125, 0.6)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 8px 25px rgba(0, 36, 125, 0.4)';
                }
              }}
            >
              🚀 Start Playing Free
              <FaRocket style={{ 
                transition: 'transform 0.3s ease',
                transform: 'translateX(0)'
              }} />
            </button>
            
            <button 
              style={secondaryButtonStyle}
              onClick={() => navigate('/login')}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.transform = 'translateY(-5px)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 1)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.9)';
                }
              }}
            >
              🔑 I'm Already a Player
            </button>
          </div>
        </div>

        {/* Fun Stats */}
        <div style={trustIndicatorsStyle}>
          {[
            { icon: '🎮', text: '6 Game Levels', subtext: 'Super Fun!' },
            { icon: '🏆', text: 'Earn Badges', subtext: 'Show Your Skills' },
            { icon: '📚', text: '32+ Challenges', subtext: 'Never Boring' },
            { icon: '💝', text: '100% Free', subtext: 'Always Free' }
          ].map((item, index) => (
            <div 
              key={index}
              style={trustCardStyle}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }
              }}
            >
              <div style={{ fontSize: isMobile ? '2.5rem' : '3rem', marginBottom: '10px' }}>
                {item.icon}
              </div>
              <div style={{ 
                fontWeight: 'bold', 
                fontSize: isMobile ? '1rem' : '1.2rem', 
                marginBottom: '5px',
                lineHeight: '1.2',
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                fontStyle: 'normal'
              }}>
                {item.text}
              </div>
              <div style={{ 
                opacity: '0.9', 
                fontSize: isMobile ? '0.9rem' : '1rem',
                lineHeight: '1.2',
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                fontStyle: 'normal'
              }}>
                {item.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div style={featuresGridStyle}>
        {features.map((feature, index) => (
          <div
            key={index}
            style={{
              ...featureCardStyle,
              border: `3px solid ${feature.color}60`,
              background: index === currentFeature 
                ? `linear-gradient(135deg, ${feature.color}30, rgba(255,255,255,0.2))`
                : 'rgba(255, 255, 255, 0.15)',
              transform: isMobile ? 'none' : undefined
            }}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = 'translateY(-15px) scale(1.05)';
                e.currentTarget.style.background = `linear-gradient(135deg, ${feature.color}40, rgba(255,255,255,0.25))`;
                e.currentTarget.style.boxShadow = `0 20px 40px ${feature.color}30`;
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.background = index === currentFeature 
                  ? `linear-gradient(135deg, ${feature.color}30, rgba(255,255,255,0.2))`
                  : 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            <div style={{ 
              fontSize: isMobile ? '3.5rem' : '4.5rem', 
              marginBottom: isMobile ? '15px' : '20px',
              filter: `drop-shadow(0 5px 15px ${feature.color}40)`
            }}>
              {feature.icon}
            </div>
            <h3 style={{ 
              fontSize: isMobile ? '1.4rem' : '1.7rem', 
              marginBottom: isMobile ? '10px' : '15px', 
              color: 'white',
              fontWeight: 'bold',
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              fontStyle: 'normal'
            }}>
              {feature.title}
            </h3>
            <p style={{ 
              opacity: '0.9', 
              lineHeight: '1.6',
              fontSize: isMobile ? '1rem' : '1.2rem',
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              fontStyle: 'normal'
            }}>
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ 
        marginTop: isMobile ? '40px' : '80px', 
        textAlign: 'center', 
        opacity: '0.8',
        fontSize: isMobile ? '0.9rem' : '1rem',
        position: 'relative',
        zIndex: 2,
        width: '100%',
        padding: isMobile ? '0 15px' : '0'
      }}>
        <p style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          gap: '10px',
          marginBottom: '10px',
          flexWrap: 'wrap',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          fontStyle: 'normal'
        }}>
          ❤️ Loved by Lesotho High School Students Across the Nation ❤️
        </p>
        <p style={{ 
          fontSize: isMobile ? '0.8rem' : '0.9rem', 
          opacity: '0.7', 
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          fontStyle: 'normal'
        }}>
          Made with 💖 for Lesotho High Schools • 🇱🇸 Proudly Lesotho • Engaging and Educational!
        </p>
      </div>

      {/* Add CSS Animations */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(10deg); }
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
          }

          /* Mobile-specific optimizations */
          @media (max-width: 768px) {
            .feature-card {
              margin: 10px 0;
            }
            
            .trust-card {
              padding: 15px 10px;
            }
          }

          /* Ensure all text has normal font style */
          * {
            font-style: normal !important;
          }
        `}
      </style>
    </div>
  );
};

export default WelcomePage;