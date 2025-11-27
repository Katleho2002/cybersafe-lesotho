/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-dupe-keys */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { 
  FaLock, 
  FaBook, 
  FaQuestionCircle, 
  FaClock,
  FaCheckCircle,
  FaShieldAlt,
  FaMobileAlt,
  FaEnvelope,
  FaArrowRight,
  FaGlobe,
  FaDatabase,
  FaRocket,
  FaGamepad,
  FaTiktok,
  FaInstagram,
  FaWhatsapp,
  FaSnapchat,
  FaStar,
  FaHeart,
  FaMagic,
  FaPalette,
  FaCrown,
  FaTrophy
} from 'react-icons/fa';

const Modules = ({ user }) => {
  const [modules, setModules] = useState([]);
  const [userProgress, setUserProgress] = useState({});
  const [totalPoints, setTotalPoints] = useState(0);
  const [loading, setLoading] = useState(true);

  // UPDATED: Super fun and bubbly learning materials for Lesotho teens! 🎉
  const learningMaterials = {
    1: {
      id: 1,
      title: "🛡️ Digital Safety 101 - Protect Your Online World!",
      description: "Level up your digital safety skills and become a cyber superhero! Learn to protect your TikTok, Instagram, and gaming accounts from bad guys! 🦸‍♂️✨",
      duration: "1.5 hours",
      materials: 7,
      quizCount: 5,
      locked: false,
      image: "https://images.unsplash.com/photo-1554104707-a76b270e4bbb?w=400&q=80",
      icon: <FaShieldAlt />,
      color: "#FF6B6B",
      gradient: "linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)",
      emoji: "🛡️",
      sections: [
        { id: 1, title: "What's This Cyber Stuff Anyway? 🤔", duration: "8 min", type: "text" },
        { id: 2, title: "Spot the Digital Bad Guys 👀", duration: "10 min", type: "text" },
        { id: 3, title: "Your Digital Superpowers! 💪", duration: "9 min", type: "text" },
        { id: 4, title: "Your Digital Footprint 👣", duration: "7 min", type: "text" },
        { id: 5, title: "Safe Browsing Adventures 🌐", duration: "6 min", type: "text" },
        { id: 6, title: "Real School Cyber Attack Story 🏫", duration: "7 min", type: "text" },
        { id: 7, title: "Cyber Knowledge Quiz! 🧠", duration: "12 min", type: "quiz" }
      ],
      topics: [
        "Digital Superpowers 🦸‍♀️",
        "Spotting Scammers 🎭", 
        "Online Privacy 🔒",
        "Safe Social Media 📱",
        "Gaming Security 🎮",
        "Real Life Stories 📖"
      ],
      learningObjectives: [
        "Become a digital superhero!",
        "Spot scammers like a pro",
        "Protect your social media",
        "Keep your gaming accounts safe"
      ],
      funFact: "Over 60% of teens have received sus messages! You're NOT alone! 🌈"
    },
    2: {
      id: 2,
      title: "🔐 Password Power-Up!",
      description: "Become a password master and protect your accounts like a pro! Create unbreakable passwords that even hackers can't crack! 💪🚀",
      duration: "45 min",
      materials: 4,
      quizCount: 5,
      locked: false,
      image: "https://images.unsplash.com/photo-1591696205602-2f950c417dad?w=400&q=80",
      icon: <FaLock />,
      color: "#4ECDC4",
      gradient: "linear-gradient(135deg, #4ECDC4 0%, #6CFFE8 100%)",
      emoji: "🔐",
      sections: [
        { id: 1, title: "Create UNBREAKABLE Passwords! 🚀", duration: "8 min", type: "text" },
        { id: 2, title: "Password Managers - Your Digital Vault! 🗄️", duration: "7 min", type: "text" },
        { id: 3, title: "Two-Factor Awesomeness! 🔒", duration: "6 min", type: "text" },
        { id: 4, title: "Password Security Quiz! 🎯", duration: "8 min", type: "quiz" }
      ],
      topics: [
        "Super Passwords 🚀",
        "Digital Vaults 🗄️", 
        "2FA Magic 🔒",
        "Hacker Protection 🛡️"
      ],
      learningObjectives: [
        "Create passwords that even YOU can't forget!",
        "Use password managers like a boss",
        "Enable 2FA everywhere",
        "Become unhackable! 🔥"
      ],
      funFact: "People with strong passwords are 80% less likely to get hacked! 📈"
    },
    3: {
      id: 3,
      title: "🎣 Spot the Scammers!",
      description: "Learn to recognize and avoid online tricksters and fake messages! Become a scam-spotting ninja and protect your friends too! 🕵️‍♀️✨",
      duration: "1 hour",
      materials: 5,
      quizCount: 5,
      locked: false,
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?w=400&q=80",
      icon: <FaEnvelope />,
      color: "#FD79A8",
      gradient: "linear-gradient(135deg, #FD79A8 0%, #FFB8D1 100%)",
      emoji: "🎣",
      sections: [
        { id: 1, title: "Understanding Social Engineering 🎭", duration: "9 min", type: "text" },
        { id: 2, title: "Phishing Detection Masterclass 🎯", duration: "10 min", type: "text" },
        { id: 3, title: "Social Media Safety Tricks 📱", duration: "8 min", type: "text" },
        { id: 4, title: "Real-World Scam Scenarios 🎭", duration: "9 min", type: "text" },
        { id: 5, title: "Social Engineering Quiz! 🧠", duration: "10 min", type: "quiz" }
      ],
      topics: [
        "Scam Spotting 🎯",
        "Fake Message Detection 📧",
        "Social Media Safety 📱",
        "Real Lesotho Stories 🇱🇸"
      ],
      learningObjectives: [
        "Spot fake messages in seconds",
        "Protect your WhatsApp and Instagram",
        "Avoid Lesotho-specific scams",
        "Become a human scam detector! 🎯"
      ],
      funFact: "Scammers HATE when you know their tricks! Time to ruin their day! 😈"
    },
    4: {
      id: 4,
      title: "📱 Mobile Security Mastery",
      description: "Protect your smartphone and mobile life from digital threats! Secure your TikTok, EcoCash, and keep your photos private! 🛡️📸",
      duration: "45 min",
      materials: 5,
      quizCount: 5,
      locked: false,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
      icon: <FaMobileAlt />,
      color: "#6C5CE7",
      gradient: "linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%)",
      emoji: "📱",
      sections: [
        { id: 1, title: "Smartphone Security Basics 📲", duration: "8 min", type: "text" },
        { id: 2, title: "App Security & Permissions 🔐", duration: "7 min", type: "text" },
        { id: 3, title: "Public WiFi Dangers & VPNs 📡", duration: "6 min", type: "text" },
        { id: 4, title: "Mobile Payment Security 💳", duration: "7 min", type: "text" },
        { id: 5, title: "Mobile Security Quiz! 📲", duration: "8 min", type: "quiz" }
      ],
      topics: [
        "Phone Protection 📱",
        "App Safety 🎮", 
        "WiFi Security 📡",
        "EcoCash Safety 💰"
      ],
      learningObjectives: [
        "Lock down your phone like Fort Knox",
        "Stop apps from spying on you",
        "Use public WiFi safely",
        "Protect your mobile money"
      ],
      funFact: "Your phone knows more about you than your BFF! Time to protect it! 🤫"
    },
    5: {
      id: 5,
      title: "🌐 Network Safety Skills",
      description: "Learn to secure your home and school networks like a pro! Protect your WiFi and become the tech hero of your family! 🔒🏠",
      duration: "40 min",
      materials: 5,
      quizCount: 5,
      locked: false,
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80",
      icon: <FaGlobe />,
      color: "#FFD93D",
      gradient: "linear-gradient(135deg, #FFD93D 0%, #FFEAA7 100%)",
      emoji: "🌐",
      sections: [
        { id: 1, title: "Home WiFi Security 🏠", duration: "8 min", type: "text" },
        { id: 2, title: "Safe Browsing Habits 🌐", duration: "7 min", type: "text" },
        { id: 3, title: "VPNs & Online Privacy 🔒", duration: "6 min", type: "text" },
        { id: 4, title: "IoT Device Security 🏠", duration: "6 min", type: "text" },
        { id: 5, title: "Network Security Quiz! 🌐", duration: "8 min", type: "quiz" }
      ],
      topics: [
        "WiFi Protection 🏠",
        "Safe Surfing 🌊", 
        "Privacy Power 🔒",
        "Smart Home Safety 📹"
      ],
      learningObjectives: [
        "Secure your home WiFi like a boss",
        "Browse safely without being tracked",
        "Use VPNs to stay invisible",
        "Protect your smart devices"
      ],
      funFact: "Hackers can't touch you when your network is locked down! 🔐"
    },
    6: {
      id: 6,
      title: "🔒 Data Protection Pro",
      description: "Learn to protect your personal information and maintain privacy! Keep your data safe and become a privacy champion! 📊🦸‍♂️",
      duration: "50 min",
      materials: 5,
      quizCount: 5,
      locked: false,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
      icon: <FaDatabase />,
      color: "#A29BFE",
      gradient: "linear-gradient(135deg, #A29BFE 0%, #D6D4FF 100%)",
      emoji: "🔒",
      sections: [
        { id: 1, title: "Understanding Personal Data 🎯", duration: "8 min", type: "text" },
        { id: 2, title: "Data Backup Strategies 💾", duration: "7 min", type: "text" },
        { id: 3, title: "Secure File Sharing 📤", duration: "6 min", type: "text" },
        { id: 4, title: "Privacy Laws & Rights ⚖️", duration: "7 min", type: "text" },
        { id: 5, title: "Data Protection Quiz! 📊", duration: "8 min", type: "quiz" }
      ],
      topics: [
        "Data Protection 🛡️",
        "Backup Magic 💾", 
        "Safe Sharing 📤",
        "Your Digital Rights ⚖️"
      ],
      learningObjectives: [
        "Protect your personal info like a secret agent",
        "Backup your data so you never lose anything",
        "Share files safely with friends",
        "Know your digital rights"
      ],
      funFact: "Your data is worth more than gold to companies! Protect it! 💎"
    }
  };

  useEffect(() => {
    const fetchUserProgress = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setTotalPoints(data.totalScore || 0);
            
            // Fetch progress for each module
            const progressData = {};
            Object.keys(learningMaterials).forEach(moduleId => {
              const moduleProgress = data.moduleProgress?.[moduleId] || { completed: 0, total: 0 };
              const completedSections = data.completedSections?.[moduleId] || [];
              const quizTaken = data.quizScores?.[moduleId] !== undefined;
              const quizScore = data.quizScores?.[moduleId]?.percentage || 0;
              
              progressData[moduleId] = { 
                completed: moduleProgress.isCompleted || false,
                completedSections: completedSections.length,
                totalSections: learningMaterials[moduleId].sections.length,
                score: quizScore,
                quizTaken: quizTaken,
                progressPercentage: moduleProgress.percentage || 0
              };
            });
            
            setUserProgress(progressData);
          }
        } catch (error) {
          console.error('Error fetching user progress:', error);
        }
      }
      setLoading(false);
    };

    fetchUserProgress();

    // Convert learning materials to modules array
    const modulesArray = Object.values(learningMaterials).map(module => ({
      ...module,
      locked: false
    }));

    setModules(modulesArray);
  }, [user]);

  // UPDATED: Super fun and bubbly container style
  const containerStyle = {
    padding: '30px 20px',
    background: 'linear-gradient(135deg, #FFAFBD 0%, #FFC3A0 100%)',
    minHeight: 'calc(100vh - 80px)',
    fontFamily: "'Poppins', sans-serif"
  };

  // UPDATED: More dynamic grid for teen-friendly layout
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '30px',
    maxWidth: '1400px',
    margin: '0 auto'
  };

  // UPDATED: Super fun module card with animations
  const moduleCardStyle = {
    background: 'white',
    borderRadius: '25px',
    overflow: 'hidden',
    boxShadow: '0 15px 40px rgba(255, 107, 107, 0.2)',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    position: 'relative',
    border: '4px solid transparent',
    backgroundClip: 'padding-box'
  };

  // UPDATED: Fun progress bar
  const progressBarStyle = {
    width: '100%',
    height: '12px',
    background: '#FFEAA7',
    borderRadius: '10px',
    overflow: 'hidden',
    margin: '15px 0',
    border: '2px solid #FFD93D'
  };

  const progressFillStyle = {
    height: '100%',
    background: 'linear-gradient(45deg, #FF6B6B, #FF8E8E)',
    borderRadius: '8px',
    transition: 'width 0.6s ease',
    boxShadow: '0 2px 10px rgba(255, 107, 107, 0.4)'
  };

  // UPDATED: Super fun module icon
  const getModuleIcon = (module) => (
    <div style={{
      width: '60px',
      height: '60px',
      borderRadius: '20px',
      background: module.gradient,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '28px',
      marginRight: '15px',
      boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
      border: '3px solid white'
    }}>
      {module.emoji}
    </div>
  );

  const calculateTotalDuration = (sections) => {
    return sections.reduce((total, section) => {
      const minutes = parseInt(section.duration) || 0;
      return total + minutes;
    }, 0);
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ 
          textAlign: 'center', 
          padding: '100px 20px',
          background: 'rgba(255,255,255,0.9)',
          borderRadius: '25px',
          margin: '50px auto',
          maxWidth: '500px',
          boxShadow: '0 15px 40px rgba(255, 107, 107, 0.2)'
        }}>
          <div style={{ 
            fontSize: '24px', 
            color: '#6C5CE7', 
            fontWeight: 'bold',
            marginBottom: '20px'
          }}>
            Loading awesome content... ⏳
          </div>
          <div style={{
            fontSize: '48px',
            animation: 'bounce 1s infinite'
          }}>
            🎮📱✨
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {/* UPDATED: Super fun header section */}
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto 50px', 
        textAlign: 'center',
        background: 'rgba(255,255,255,0.9)',
        padding: '40px',
        borderRadius: '30px',
        boxShadow: '0 20px 50px rgba(255, 107, 107, 0.2)',
        border: '4px solid #FFD93D'
      }}>
        <h1 style={{ 
          color: '#6C5CE7', 
          marginBottom: '20px', 
          fontSize: '3.5rem',
          fontWeight: 'bold',
          textShadow: '2px 2px 0px #FFD93D'
        }}>
          🎯 Cyber Adventure Awaits! 🚀
        </h1>
        <p style={{ 
          color: '#FD79A8', 
          fontSize: '1.4rem',
          maxWidth: '700px',
          margin: '0 auto',
          lineHeight: '1.6',
          fontWeight: '600'
        }}>
          Level up your digital skills with 6 EPIC modules! Protect your TikTok, Instagram, 
          gaming accounts and become a cybersecurity legend! 🌟
        </p>
        
        {/* UPDATED: Fun progress tracker */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          marginTop: '30px',
          flexWrap: 'wrap'
        }}>
          <div style={{
            background: 'linear-gradient(45deg, #FF6B6B, #FF8E8E)',
            color: 'white',
            padding: '15px 25px',
            borderRadius: '20px',
            fontWeight: 'bold',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 8px 20px rgba(255, 107, 107, 0.3)'
          }}>
            <FaTrophy /> {totalPoints} XP Earned
          </div>
          
          <div style={{
            background: 'linear-gradient(45deg, #6C5CE7, #A29BFE)',
            color: 'white',
            padding: '15px 25px',
            borderRadius: '20px',
            fontWeight: 'bold',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 8px 20px rgba(108, 92, 231, 0.3)'
          }}>
            <FaCrown /> Digital Hero Level
          </div>
        </div>
      </div>

      {/* UPDATED: Modules grid with super fun styling */}
      <div style={gridStyle}>
        {modules.map(module => {
          const progress = userProgress[module.id] || { 
            completed: false, 
            completedSections: 0, 
            totalSections: module.sections.length,
            score: 0,
            quizTaken: false,
            progressPercentage: 0
          };
          
          const totalMinutes = calculateTotalDuration(module.sections);
          const formattedDuration = formatDuration(totalMinutes);

          return (
            <div 
              key={module.id} 
              style={{
                ...moduleCardStyle,
                transform: 'translateY(0) scale(1)',
                border: progress.completed ? '4px solid #27ae60' : '4px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-15px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 25px 60px rgba(255, 107, 107, 0.3)';
                e.currentTarget.style.border = `4px solid ${module.color}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 107, 107, 0.2)';
                e.currentTarget.style.border = progress.completed ? '4px solid #27ae60' : '4px solid transparent';
              }}
            >
              {/* UPDATED: Super fun module header with gradient */}
              <div style={{ 
                height: '200px', 
                background: module.gradient,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '25px'
              }}>
                {/* UPDATED: Fun status badge */}
                <div style={{
                  position: 'absolute',
                  top: '25px',
                  right: '25px',
                  background: progress.completed ? 
                    'linear-gradient(45deg, #27ae60, #2ecc71)' : 
                    progress.quizTaken ? 
                    'linear-gradient(45deg, #3498db, #2980b9)' : 
                    'linear-gradient(45deg, #e74c3c, #c0392b)',
                  color: 'white',
                  padding: '12px 20px',
                  borderRadius: '25px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid white',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  {progress.completed ? '🎉 COMPLETED!' : 
                   progress.quizTaken ? '🚀 IN PROGRESS' : '⭐ NEW!'}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', color: 'white', width: '100%' }}>
                  {getModuleIcon(module)}
                  <div style={{ flex: 1 }}>
                    <h3 style={{ 
                      fontSize: '1.6rem', 
                      fontWeight: 'bold',
                      marginBottom: '8px',
                      textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
                    }}>
                      {module.title}
                    </h3>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '20px',
                      fontSize: '14px',
                      opacity: '0.9'
                    }}>
                      <span style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        background: 'rgba(255,255,255,0.2)',
                        padding: '6px 12px',
                        borderRadius: '15px'
                      }}>
                        <FaClock /> {formattedDuration}
                      </span>
                      <span style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        background: 'rgba(255,255,255,0.2)',
                        padding: '6px 12px',
                        borderRadius: '15px'
                      }}>
                        <FaBook /> {module.sections.length} sections
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* UPDATED: Super fun module content */}
              <div style={{ padding: '30px' }}>
                <p style={{ 
                  color: '#7f8c8d', 
                  marginBottom: '25px', 
                  lineHeight: '1.6',
                  fontSize: '15px',
                  fontWeight: '500'
                }}>
                  {module.description}
                </p>

                {/* UPDATED: Fun progress section */}
                <div style={{ marginBottom: '25px' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    fontSize: '15px', 
                    color: '#6C5CE7',
                    marginBottom: '12px',
                    fontWeight: '600'
                  }}>
                    <span>Your Adventure Progress 🗺️</span>
                    <span>{progress.completedSections}/{progress.totalSections} sections</span>
                  </div>
                  <div style={progressBarStyle}>
                    <div style={{ 
                      ...progressFillStyle, 
                      width: `${(progress.completedSections / progress.totalSections) * 100}%` 
                    }}></div>
                  </div>
                </div>

                {/* UPDATED: Fun section preview */}
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ 
                    fontSize: '16px', 
                    color: '#6C5CE7', 
                    marginBottom: '15px',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <FaGamepad /> Your Mission Sections:
                  </h4>
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '10px', 
                    maxHeight: '140px', 
                    overflowY: 'auto',
                    paddingRight: '10px'
                  }}>
                    {module.sections.map((section, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 15px',
                        background: progress.completedSections > index ? 
                          'linear-gradient(45deg, #d4edda, #c3e6cb)' : 
                          '#f8f9fa',
                        borderRadius: '15px',
                        border: progress.completedSections > index ? 
                          '2px solid #27ae60' : '2px solid #FFD93D',
                        transition: 'all 0.3s ease'
                      }}>
                        <span style={{ 
                          fontSize: '14px', 
                          color: progress.completedSections > index ? '#27ae60' : '#6C5CE7',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          fontWeight: progress.completedSections > index ? 'bold' : '600'
                        }}>
                          {section.type === 'quiz' ? 
                            <FaQuestionCircle style={{ 
                              color: progress.completedSections > index ? '#27ae60' : '#FD79A8',
                              fontSize: '16px'
                            }} /> : 
                            <FaBook style={{ 
                              color: progress.completedSections > index ? '#27ae60' : '#6C5CE7',
                              fontSize: '16px'
                            }} />
                          }
                          {section.title}
                          {progress.completedSections > index && (
                            <FaCheckCircle style={{ color: '#27ae60', fontSize: '14px' }} />
                          )}
                        </span>
                        <span style={{ 
                          fontSize: '12px', 
                          color: '#bdc3c7',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontWeight: '600'
                        }}>
                          <FaClock /> {section.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* UPDATED: Super fun action buttons */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <Link 
                    to={`/module/${module.id}/learn`}
                    style={{
                      flex: 1,
                      padding: '16px',
                      background: module.gradient,
                      color: 'white',
                      textDecoration: 'none',
                      borderRadius: '15px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      fontSize: '15px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      transition: 'all 0.3s ease',
                      border: '2px solid transparent',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-3px) scale(1.05)';
                      e.target.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0) scale(1)';
                      e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                    }}
                  >
                    <FaRocket />
                    {progress.completedSections > 0 ? 'Continue Mission! 🚀' : 'Start Adventure! 🎯'}
                  </Link>
                  
                  <Link
                    to={`/module/${module.id}/quiz`}
                    style={{
                      padding: '16px 20px',
                      background: '#f8f9fa',
                      border: `3px solid ${module.color}`,
                      color: module.color,
                      borderRadius: '15px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      fontWeight: 'bold'
                    }}
                    title="Take the Quiz! 🧠"
                    onMouseEnter={(e) => {
                      e.target.style.background = module.color;
                      e.target.style.color = 'white';
                      e.target.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#f8f9fa';
                      e.target.style.color = module.color;
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    <FaQuestionCircle />
                  </Link>
                </div>

                {/* UPDATED: Fun quiz status */}
                {progress.quizTaken && (
                  <div style={{ 
                    marginTop: '20px', 
                    padding: '15px',
                    background: progress.score >= 70 ? 
                      'linear-gradient(45deg, #d4edda, #c3e6cb)' : 
                      'linear-gradient(45deg, #fff3cd, #ffeaa7)',
                    border: `3px solid ${progress.score >= 70 ? '#27ae60' : '#FFD93D'}`,
                    borderRadius: '15px',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      gap: '10px',
                      fontWeight: 'bold',
                      color: progress.score >= 70 ? '#155724' : '#856404',
                      fontSize: '15px'
                    }}>
                      <FaTrophy style={{ fontSize: '18px' }} />
                      Quiz Score: {progress.score}%
                      {progress.score >= 70 && (
                        <span style={{ 
                          background: '#28a745',
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '15px',
                          fontSize: '12px',
                          marginLeft: '10px',
                          border: '2px solid white'
                        }}>
                          🎉 LEGENDARY!
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* UPDATED: Fun fact */}
                <div style={{
                  marginTop: '20px',
                  padding: '15px',
                  background: 'linear-gradient(45deg, #E3F2FD, #BBDEFB)',
                  borderRadius: '15px',
                  border: '2px solid #6C5CE7',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '13px',
                    color: '#6C5CE7',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}>
                    <FaStar style={{ color: '#FFD93D' }} />
                    {module.funFact}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* UPDATED: Super fun call to action */}
      <div style={{
        maxWidth: '1400px',
        margin: '60px auto 0',
        background: 'linear-gradient(135deg, #FF6B6B 0%, #6C5CE7 100%)',
        padding: '50px',
        borderRadius: '30px',
        color: 'white',
        textAlign: 'center',
        boxShadow: '0 20px 60px rgba(255, 107, 107, 0.4)',
        border: '4px solid #FFD93D',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Floating emojis */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          fontSize: '40px',
          animation: 'bounce 2s infinite'
        }}>
          🚀
        </div>
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          fontSize: '40px',
          animation: 'bounce 2s infinite 0.5s'
        }}>
          🌟
        </div>
        
        <h2 style={{ 
          marginBottom: '20px', 
          fontSize: '2.5rem',
          fontWeight: 'bold',
          textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
        }}>
          Ready to Become a Digital Superhero? 🦸‍♂️
        </h2>
        <p style={{ 
          fontSize: '1.3rem', 
          opacity: '0.9', 
          marginBottom: '30px',
          maxWidth: '700px',
          margin: '0 auto 30px',
          fontWeight: '600',
          textShadow: '1px 1px 0px rgba(0,0,0,0.1)'
        }}>
          Start with Module 1 today and begin your EPIC journey to digital safety! 
          Complete all 6 modules to earn your Cybersecurity LEGEND certificate! 🏆
        </p>
        <Link 
          to="/module/1/learn"
          style={{
            padding: '18px 35px',
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '20px',
            fontWeight: 'bold',
            fontSize: '18px',
            border: '3px solid rgba(255,255,255,0.3)',
            backdropFilter: 'blur(10px)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            transition: 'all 0.3s ease',
            textShadow: '1px 1px 0px rgba(0,0,0,0.1)'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.3)';
            e.target.style.transform = 'translateY(-3px) scale(1.05)';
            e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = 'none';
          }}
        >
          <FaRocket />
          Start Your Cyber Adventure NOW! 🎮
          <FaArrowRight />
        </Link>
      </div>

      {/* Add some fun animations */}
      <style>
        {`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          
          ::-webkit-scrollbar {
            width: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          
          ::-webkit-scrollbar-thumb {
            background: linear-gradient(45deg, #FF6B6B, #6C5CE7);
            border-radius: 10px;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(45deg, #FF8E8E, #A29BFE);
          }
        `}
      </style>
    </div>
  );
};

export default Modules;