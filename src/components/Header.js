/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { 
  FaShieldAlt, 
  FaEllipsisV, 
  FaTimes, 
  FaUser, 
  FaGraduationCap, 
  FaTrophy, 
  FaHome,
  FaDownload,
  FaChartLine,
  FaSignOutAlt,
  FaGamepad,
  FaCrown,
  FaUserNinja,
  FaRobot} from 'react-icons/fa';
import { GiCyberEye } from 'react-icons/gi';

const Header = ({ user }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuItemClick = () => {
    setIsMenuOpen(false);
  };

  const headerStyle = {
    position: 'fixed',
    top: 0,
    width: '100%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    padding: '12px 0',
    boxShadow: '0 4px 25px rgba(0,0,0,0.15)',
    zIndex: 1000,
    color: 'white',
    borderBottom: '3px solid #ffd700'
  };

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    position: 'relative'
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '26px',
    fontWeight: 'bold',
    textDecoration: 'none',
    color: 'white',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  };

  const menuButtonStyle = {
    background: 'rgba(255, 255, 255, 0.15)',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '12px',
    width: '45px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    color: 'white',
    fontSize: '18px',
    position: 'relative',
    backdropFilter: 'blur(10px)',
    padding: '0'
  };

  const dropdownMenuStyle = {
    position: 'absolute',
    top: '55px',
    right: '20px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    borderRadius: '16px',
    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
    minWidth: '280px',
    maxHeight: '85vh', // Increased to ensure all items are visible
    overflowY: 'auto',
    padding: '8px 0',
    zIndex: 1001,
    display: isMenuOpen ? 'block' : 'none',
    animation: 'slideDown 0.3s ease-out',
    border: '2px solid #ffd700',
    overflow: 'hidden'
  };

  const menuItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    textDecoration: 'none',
    color: 'white',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    border: 'none',
    background: 'none',
    width: '100%',
    textAlign: 'left',
    fontSize: '14px',
    cursor: 'pointer',
    borderRadius: '0',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    minHeight: '44px' // Slightly reduced for better fit
  };

  const menuDividerStyle = {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #ffd700, transparent)',
    margin: '6px 16px',
    border: 'none'
  };

  const userInfoStyle = {
    padding: '14px 16px',
    background: 'linear-gradient(135deg, #ff6b6b 0%, #ffd93d 100%)',
    color: '#2c3e50',
    textAlign: 'center',
    borderBottom: '3px solid #ffd700',
    position: 'sticky',
    top: 0,
    zIndex: 1
  };

  const userNameStyle = {
    fontWeight: '800',
    fontSize: '15px',
    marginBottom: '3px',
    textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
  };

  const userEmailStyle = {
    fontSize: '11px',
    opacity: '0.9',
    fontWeight: '500'
  };

  const userLevelStyle = {
    fontSize: '10px',
    background: 'rgba(255,255,255,0.3)',
    padding: '2px 8px',
    borderRadius: '20px',
    marginTop: '5px',
    display: 'inline-block',
    fontWeight: 'bold'
  };

  const isActive = (path) => location.pathname === path;

  // Menu items configuration
  const menuItems = user ? [
    { path: '/', icon: FaHome, label: '🏠 Home Base' },
    { path: '/dashboard', icon: FaChartLine, label: '📊 My Dashboard' },
    { path: '/modules', icon: FaGamepad, label: '🎮 Learning Quests' },
    { path: '/resources', icon: FaDownload, label: '📥 Download Stuff' },
    { path: '/leaderboard', icon: FaCrown, label: '🏆 Leaderboard' },
    { path: '/profile', icon: FaUserNinja, label: '👤 My Player Card' }
  ] : [
    { path: '/', icon: FaHome, label: '🏠 Home' },
    { path: '/login', icon: FaUser, label: '🚪 Login' },
    { path: '/register', icon: FaRobot, label: '🎯 Join the Crew' }
  ];

  return (
    <header style={headerStyle}>
      <nav style={navStyle}>
        <Link to="/" style={logoStyle}>
          <GiCyberEye style={{ 
            color: '#ffd700', 
            fontSize: '32px',
            filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
          }} />
          <span style={{
            background: 'linear-gradient(45deg, #ffd700, #ff6b6b)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: '800'
          }}>
            CyberGuard Lesotho
          </span>
        </Link>

        {/* Menu Button and Dropdown */}
        <div ref={menuRef} style={{ position: 'relative' }}>
          {/* Menu Toggle Button */}
          <button 
            style={{
              ...menuButtonStyle,
              background: isMenuOpen ? 'rgba(255, 215, 0, 0.3)' : 'rgba(255, 255, 255, 0.15)',
              transform: isMenuOpen ? 'scale(0.95) rotate(90deg)' : 'scale(1)',
              borderColor: isMenuOpen ? '#ffd700' : 'rgba(255, 255, 255, 0.3)'
            }}
            onClick={handleMenuToggle}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 215, 0, 0.3)';
              e.target.style.borderColor = '#ffd700';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = isMenuOpen ? 'rgba(255, 215, 0, 0.3)' : 'rgba(255, 255, 255, 0.15)';
              e.target.style.borderColor = isMenuOpen ? '#ffd700' : 'rgba(255, 255, 255, 0.3)';
              e.target.style.transform = isMenuOpen ? 'scale(0.95) rotate(90deg)' : 'scale(1)';
            }}
          >
            {isMenuOpen ? <FaTimes /> : <FaEllipsisV />}
          </button>

          {/* Dropdown Menu - OPTIMIZED FOR FULL VISIBILITY */}
          <div style={dropdownMenuStyle} className="dropdown-menu">
            {user && (
              <>
                {/* User Info Section - Sticky at top */}
                <div style={userInfoStyle}>
                  <div style={userNameStyle}>
                    👋 Hey, {user.displayName || 'Cyber Warrior'}!
                  </div>
                  <div style={userEmailStyle}>
                    {user.email}
                  </div>
                  <div style={userLevelStyle}>
                    🎯 Level 5 Cyber Guardian
                  </div>
                </div>
                <hr style={menuDividerStyle} />
              </>
            )}

            {/* Navigation Links - Optimized scrollable area */}
            <div style={{ 
              maxHeight: user ? 'calc(85vh - 110px)' : 'calc(85vh - 20px)', 
              overflowY: 'auto',
              paddingBottom: user ? '0' : '10px' // Extra space for non-authenticated users
            }}>
              {menuItems.map((item, index) => {
                const IconComponent = item.icon;
                const isActiveItem = isActive(item.path);
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    style={{
                      ...menuItemStyle,
                      background: isActiveItem ? 'linear-gradient(135deg, #ff6b6b, #ffd93d)' : 'transparent',
                      color: isActiveItem ? '#2c3e50' : 'white',
                      borderLeft: isActiveItem ? '6px solid #ffd700' : '6px solid transparent',
                      fontWeight: isActiveItem ? '800' : '600'
                    }}
                    onClick={handleMenuItemClick}
                    onMouseEnter={(e) => {
                      if (!isActiveItem) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.color = '#ffd700';
                        e.target.style.transform = 'translateX(5px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActiveItem) {
                        e.target.style.background = 'transparent';
                        e.target.style.color = 'white';
                        e.target.style.transform = 'translateX(0)';
                      }
                    }}
                  >
                    <IconComponent style={{ 
                      fontSize: '15px', 
                      color: isActiveItem ? '#2c3e50' : '#ffd700',
                      filter: isActiveItem ? 'none' : 'drop-shadow(1px 1px 2px rgba(0,0,0,0.3))'
                    }} />
                    <span style={{ fontSize: '13px' }}>{item.label}</span>
                  </Link>
                );
              })}

              {/* Logout Button for authenticated users - ALWAYS VISIBLE */}
              {user && (
                <>
                  <hr style={menuDividerStyle} />
                  <button
                    onClick={handleLogout}
                    style={{
                      ...menuItemStyle,
                      color: '#ff6b6b',
                      fontWeight: '700',
                      borderBottom: 'none',
                      marginTop: '5px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(255, 107, 107, 0.2)';
                      e.target.style.color = '#ff4444';
                      e.target.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = '#ff6b6b';
                      e.target.style.transform = 'translateX(0)';
                    }}
                  >
                    <FaSignOutAlt style={{ fontSize: '15px', color: 'inherit' }} />
                    <span style={{ fontSize: '13px' }}>🚪 Exit Game</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-20px) scale(0.9);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          /* Custom scrollbar for the dropdown menu */
          .dropdown-menu::-webkit-scrollbar {
            width: 6px;
          }

          .dropdown-menu::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 3px;
          }

          .dropdown-menu::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #ffd700, #ff6b6b);
            border-radius: 3px;
          }

          .dropdown-menu::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #ffed4e, #ff8e8e);
          }

          /* Firefox scrollbar */
          .dropdown-menu {
            scrollbar-width: thin;
            scrollbar-color: #ffd700 rgba(255, 255, 255, 0.1);
          }

          /* Ensure smooth scrolling and proper visibility */
          .dropdown-menu > div {
            scroll-behavior: smooth;
          }

          /* Mobile Responsiveness */
          @media (max-width: 768px) {
            .header-logo {
              font-size: 20px;
            }
            
            .dropdown-menu {
              right: 10px;
              min-width: 280px;
              max-height: 80vh;
            }

            .dropdown-menu > div {
              max-height: calc(80vh - 110px) !important;
            }
          }

          @media (max-width: 480px) {
            .header-logo {
              font-size: 18px;
            }
            
            .dropdown-menu {
              right: 5px;
              min-width: 260px;
              max-height: 75vh;
            }

            .dropdown-menu > div {
              max-height: calc(75vh - 110px) !important;
            }
          }

          /* Extra small devices */
          @media (max-width: 320px) {
            .dropdown-menu {
              min-width: 240px;
              max-height: 70vh;
            }

            .dropdown-menu > div {
              max-height: calc(70vh - 110px) !important;
            }
          }
        `}
      </style>
    </header>
  );
};

export default Header;