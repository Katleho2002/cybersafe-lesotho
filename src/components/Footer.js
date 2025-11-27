/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { FaShieldAlt, FaFacebook, FaTwitter, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeart, FaGamepad, FaDownload, FaTrophy, FaUser } from 'react-icons/fa';

const Footer = () => {
  const footerStyle = {
    background: 'linear-gradient(135deg, #1a2a6c 0%, #b21f1f 50%, #fdbb2d 100%)',
    color: 'white',
    padding: '40px 0 20px',
    marginTop: 'auto',
    borderTop: '5px solid #fdbb2d'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    marginBottom: '30px'
  };

  const sectionStyle = {
    marginBottom: '20px'
  };

  const headingStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#fdbb2d',
    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
  };

  const linkStyle = {
    color: '#e0e0e0',
    textDecoration: 'none',
    display: 'block',
    marginBottom: '10px',
    transition: 'all 0.3s ease',
    padding: '5px 0'
  };

  const iconStyle = {
    marginRight: '10px',
    color: '#fdbb2d',
    fontSize: '16px'
  };

  const socialIconStyle = {
    color: '#fdbb2d',
    fontSize: '22px',
    transition: 'all 0.3s ease'
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={gridStyle}>
          {/* Brand Section - Made cooler for teens */}
          <div style={sectionStyle}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <FaShieldAlt style={{ color: '#fdbb2d', fontSize: '32px', marginRight: '10px', filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))' }} />
              <span style={{ fontSize: '26px', fontWeight: 'bold', background: 'linear-gradient(45deg, #fdbb2d, #ff6b6b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '2px 2px 4px rgba(0,0,0,0.2)' 
              }}>
                CyberGuard Lesotho
              </span>
            </div>
            <p style={{ color: '#e0e0e0', lineHeight: '1.6', marginBottom: '20px', fontSize: '15px' }}>
              Level up your cybersecurity skills! 🚀 Become a digital ninja and protect your online world from hackers and scams. Your mission: stay safe, score high! 🎮
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href="#" style={{ ...linkStyle, display: 'inline' }} onMouseOver={(e) => e.target.style.color = '#1877f2'} onMouseOut={(e) => e.target.style.color = '#fdbb2d'}>
                <FaFacebook style={socialIconStyle} />
              </a>
              <a href="#" style={{ ...linkStyle, display: 'inline' }} onMouseOver={(e) => e.target.style.color = '#1da1f2'} onMouseOut={(e) => e.target.style.color = '#fdbb2d'}>
                <FaTwitter style={socialIconStyle} />
              </a>
              <a href="#" style={{ ...linkStyle, display: 'inline' }} onMouseOver={(e) => e.target.style.color = '#e4405f'} onMouseOut={(e) => e.target.style.color = '#fdbb2d'}>
                <FaInstagram style={socialIconStyle} />
              </a>
            </div>
          </div>

          {/* Quick Links - More engaging names */}
          <div style={sectionStyle}>
            <h3 style={headingStyle}>🚀 Quick Missions</h3>
            <a href="/modules" style={linkStyle} onMouseOver={(e) => e.target.style.color = '#fdbb2d'} onMouseOut={(e) => e.target.style.color = '#e0e0e0'}>
              <FaGamepad style={iconStyle} />
              Start Learning Quest
            </a>
            <a href="/resources" style={linkStyle} onMouseOver={(e) => e.target.style.color = '#fdbb2d'} onMouseOut={(e) => e.target.style.color = '#e0e0e0'}>
              <FaDownload style={iconStyle} />
              Download Cool Stuff
            </a>
            <a href="/leaderboard" style={linkStyle} onMouseOver={(e) => e.target.style.color = '#fdbb2d'} onMouseOut={(e) => e.target.style.color = '#e0e0e0'}>
              <FaTrophy style={iconStyle} />
              Check Rankings
            </a>
            <a href="/profile" style={linkStyle} onMouseOver={(e) => e.target.style.color = '#fdbb2d'} onMouseOut={(e) => e.target.style.color = '#e0e0e0'}>
              <FaUser style={iconStyle} />
              My Player Profile
            </a>
          </div>

          {/* Contact Info - More casual */}
          <div style={sectionStyle}>
            <h3 style={headingStyle}>📞 Hit Us Up</h3>
            <div style={{ color: '#e0e0e0', marginBottom: '12px', display: 'flex', alignItems: 'center', fontSize: '15px' }}>
              <FaMapMarkerAlt style={iconStyle} />
              Lesotho High School, Maseru
            </div>
            <div style={{ color: '#e0e0e0', marginBottom: '12px', display: 'flex', alignItems: 'center', fontSize: '15px' }}>
              <FaPhone style={iconStyle} />
              +266 2231 4567
            </div>
            <div style={{ color: '#e0e0e0', marginBottom: '12px', display: 'flex', alignItems: 'center', fontSize: '15px' }}>
              <FaEnvelope style={iconStyle} />
              cybercrew@lesothohs.edu.ls
            </div>
          </div>

          {/* Cybersecurity Tips - More teen-friendly */}
          <div style={sectionStyle}>
            <h3 style={headingStyle}>💡 Pro Tip</h3>
            <div style={{ 
              background: 'rgba(253, 187, 45, 0.15)', 
              padding: '15px', 
              borderRadius: '12px',
              border: '2px solid #fdbb2d',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}>
              <p style={{ color: '#e0e0e0', fontSize: '15px', lineHeight: '1.5', fontStyle: 'italic' }}>
                "Before clicking any sus links, ask yourself: Would a hacker send this? 🤔 When in doubt, don't click out! Stay safe, legends! 🔒"
              </p>
            </div>
          </div>
        </div>

        {/* Copyright - More casual and fun */}
        <div style={{ 
          borderTop: '2px solid #fdbb2d', 
          paddingTop: '20px', 
          textAlign: 'center',
          color: '#e0e0e0',
          fontSize: '14px'
        }}>
          <p style={{ marginBottom: '10px', fontSize: '15px' }}>
            © 2025 CyberGuard Lesotho. All the cool stuff reserved! 🛡️ | 
            Built for the digital warriors of Lesotho High School 🎯
          </p>
          <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '15px' }}>
            Crafted with <FaHeart style={{ color: '#ff6b6b', animation: 'pulse 1.5s infinite' }} /> for the next gen of cyber heroes!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;