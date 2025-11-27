/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaGraduationCap, 
  FaTrophy, 
  FaUser, 
  FaChartLine,
  FaDownload,
  FaUsers,
  FaLock,
  FaEye,
  FaNetworkWired,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaGamepad,
  FaCrown,
  FaUserNinja
} from 'react-icons/fa';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

const Home = ({ user }) => {
  const [userProgress, setUserProgress] = useState(null);
  const [todaysMission, setTodaysMission] = useState('');
  const [greeting, setGreeting] = useState('');

  // Fetch user progress from Firestore
  useEffect(() => {
    const fetchUserProgress = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUserProgress(data);
            determineTodaysMission(data.moduleProgress || {});
          }
        } catch (error) {
          console.error('Error fetching user progress:', error);
        }
      }
    };

    fetchUserProgress();
  }, [user]);

  // Set greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good morning');
    } else if (hour < 17) {
      setGreeting('Good afternoon');
    } else {
      setGreeting('Good evening');
    }
  }, []);

  // Determine today's mission based on progress
  const determineTodaysMission = (moduleProgress) => {
    const modules = [
      { id: 1, title: "Cyber Basics Bootcamp", priority: 1 },
      { id: 2, title: "Password Power-Up", priority: 2 },
      { id: 3, title: "Phishing Fighter", priority: 3 },
      { id: 4, title: "Social Media Shield", priority: 4 },
      { id: 5, title: "Cyberbullying Defender", priority: 5 },
      { id: 6, title: "Mobile Security Master", priority: 6 }
    ];

    // Find the first incomplete module
    let targetModule = null;
    let nextAction = 'start';

    for (const module of modules) {
      const progress = moduleProgress[module.id];
      
      if (!progress || !progress.isCompleted) {
        targetModule = module;
        
        if (progress && progress.completed > 0) {
          nextAction = 'continue';
        } else if (progress && progress.percentage > 0) {
          nextAction = 'continue';
        }
        break;
      }
    }

    // If all modules are completed
    if (!targetModule) {
      setTodaysMission('All missions completed! 🎉 Level up by helping others or take on advanced challenges!');
      return;
    }

    // Get progress details for the target module
    const progress = moduleProgress[targetModule.id];
    const completedSections = progress?.completed || 0;
    const totalSections = getTotalSections(targetModule.id);
    const percentage = progress?.percentage || 0;

    let missionText = '';
    
    if (nextAction === 'start') {
      missionText = `🚀 Start ${targetModule.title} - Begin your cyber adventure!`;
    } else if (nextAction === 'continue') {
      if (percentage >= 80) {
        missionText = `🔥 Complete ${targetModule.title} - You're crushing it! (${completedSections}/${totalSections} levels)`;
      } else if (percentage >= 50) {
        missionText = `⚡ Continue ${targetModule.title} - You're on fire! (${completedSections}/${totalSections} levels)`;
      } else {
        missionText = `🎯 Continue ${targetModule.title} - Keep leveling up! (${completedSections}/${totalSections} levels)`;
      }
    }

    // Add urgency for modules with quizzes pending
    if (progress && completedSections === totalSections - 1) {
      missionText += ' - Boss level unlocked! 🎮';
    }

    setTodaysMission(missionText);
  };

  // Helper function to get total sections for each module
  const getTotalSections = (moduleId) => {
    const sections = {
      1: 7, // Cyber Basics Bootcamp
      2: 5, // Password Power-Up
      3: 5, // Phishing Fighter
      4: 5, // Social Media Shield
      5: 5, // Cyberbullying Defender
      6: 5  // Mobile Security Master
    };
    return sections[moduleId] || 5;
  };

  // Calculate overall progress
  const calculateOverallProgress = () => {
    if (!userProgress?.moduleProgress) return 0;
    
    const modules = Object.values(userProgress.moduleProgress);
    if (modules.length === 0) return 0;
    
    const totalPercentage = modules.reduce((sum, module) => sum + (module.percentage || 0), 0);
    return Math.round(totalPercentage / modules.length);
  };

  // Get completed module count
  const getCompletedModules = () => {
    if (!userProgress?.moduleProgress) return 0;
    
    return Object.values(userProgress.moduleProgress).filter(module => module.isCompleted).length;
  };

  // Get next recommended module
  const getNextRecommendedModule = () => {
    const modules = [
      { id: 1, title: "Cyber Basics Bootcamp" },
      { id: 2, title: "Password Power-Up" },
      { id: 3, title: "Phishing Fighter" },
      { id: 4, title: "Social Media Shield" },
      { id: 5, title: "Cyberbullying Defender" },
      { id: 6, title: "Mobile Security Master" }
    ];

    if (!userProgress?.moduleProgress) return modules[0];

    for (const module of modules) {
      const progress = userProgress.moduleProgress[module.id];
      if (!progress || !progress.isCompleted) {
        return module;
      }
    }

    return null; // All modules completed
  };

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    padding: '100px 20px 40px'
  };

  const heroStyle = {
    textAlign: 'center',
    color: 'white',
    marginBottom: '60px',
    maxWidth: '800px',
    margin: '0 auto 60px'
  };

  const quickAccessStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '25px',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    padding: '25px',
    borderRadius: '20px',
    textAlign: 'center',
    boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    textDecoration: 'none',
    color: 'inherit',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    height: '100%',
    border: '2px solid rgba(255,255,255,0.3)',
    backdropFilter: 'blur(10px)'
  };

  const iconContainerStyle = {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
    fontSize: '35px',
    background: 'linear-gradient(45deg, #ff6b6b, #ffd93d)',
    boxShadow: '0 8px 25px rgba(255, 107, 107, 0.3)'
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    maxWidth: '1000px',
    margin: '40px auto',
    color: 'white'
  };

  const statCardStyle = {
    background: 'rgba(255,255,255,0.15)',
    padding: '20px',
    borderRadius: '15px',
    textAlign: 'center',
    backdropFilter: 'blur(10px)',
    border: '2px solid rgba(255,255,255,0.2)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
  };

  const missionStyle = {
    background: 'rgba(255,255,255,0.2)',
    padding: '25px',
    borderRadius: '20px',
    display: 'inline-block',
    backdropFilter: 'blur(10px)',
    border: '2px solid rgba(255,255,255,0.3)',
    maxWidth: '600px',
    margin: '0 auto',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
  };

  const progressBarStyle = {
    width: '100%',
    height: '10px',
    background: 'rgba(255,255,255,0.3)',
    borderRadius: '5px',
    margin: '15px 0',
    overflow: 'hidden'
  };

  const progressFillStyle = {
    height: '100%',
    background: 'linear-gradient(45deg, #ffd700, #ffed4e)',
    borderRadius: '5px',
    transition: 'width 0.5s ease',
    width: `${calculateOverallProgress()}%`,
    boxShadow: '0 0 10px rgba(255, 215, 0, 0.5)'
  };

  const nextModule = getNextRecommendedModule();
  const completedModules = getCompletedModules();
  const overallProgress = calculateOverallProgress();

  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <div style={heroStyle}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          marginBottom: '20px', 
          fontWeight: 'bold',
          background: 'linear-gradient(45deg, #fff, #ffd700)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          {greeting}, {user?.displayName?.split(' ')[0] || 'Cyber Warrior'}! 🎮
        </h1>
        <p style={{ 
          fontSize: '1.4rem', 
          marginBottom: '30px', 
          opacity: '0.9',
          lineHeight: '1.6',
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
        }}>
          {overallProgress === 0 
            ? "Ready to level up your cyber skills? Let's become digital ninjas together! 🚀"
            : overallProgress < 50
            ? "You're on fire! Keep grinding to unlock epic cyber powers! 🔥"
            : overallProgress < 80
            ? "Woah! You're becoming a cybersecurity legend! Keep slaying! ⚡"
            : "You're basically a cybersecurity superhero now! Legend status! 🦸‍♂️"
          }
        </p>
        
        {/* Today's Mission */}
        <div style={missionStyle}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '15px' }}>
            {todaysMission.includes('Start') && <FaExclamationTriangle style={{ color: '#ffd700', fontSize: '1.8rem' }} />}
            {todaysMission.includes('Continue') && <FaClock style={{ color: '#3498db', fontSize: '1.8rem' }} />}
            {todaysMission.includes('Complete') && <FaCheckCircle style={{ color: '#27ae60', fontSize: '1.8rem' }} />}
            <h2 style={{ margin: 0, fontSize: '1.8rem', color: '#ffd700', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>🎯 Daily Quest</h2>
          </div>
          <p style={{ fontSize: '1.3rem', margin: '0 0 15px 0', lineHeight: '1.5', fontWeight: '600' }}>
            {todaysMission || "🚀 Start Cyber Basics Bootcamp - Begin your epic adventure!"}
          </p>
          
          {/* Progress Bar */}
          <div style={progressBarStyle}>
            <div style={progressFillStyle}></div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', opacity: '0.9', fontWeight: '600' }}>
            <span>XP Progress: {overallProgress}%</span>
            <span>{completedModules}/6 Quests Conquered</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={statsGridStyle}>
        <div style={statCardStyle}>
          <div style={{ fontSize: '2.8rem', fontWeight: 'bold', marginBottom: '10px', color: '#ffd700' }}>
            {completedModules}/6
          </div>
          <div style={{ fontSize: '1.1rem', opacity: '0.9' }}>Quests Conquered 🏆</div>
        </div>
        
        <div style={statCardStyle}>
          <div style={{ fontSize: '2.8rem', fontWeight: 'bold', marginBottom: '10px', color: '#ff6b6b' }}>
            {overallProgress}%
          </div>
          <div style={{ fontSize: '1.1rem', opacity: '0.9' }}>Total XP Earned ⚡</div>
        </div>
        
        <div style={statCardStyle}>
          <div style={{ fontSize: '2.8rem', fontWeight: 'bold', marginBottom: '10px', color: '#3498db' }}>
            {nextModule ? nextModule.id : '🎉'}
          </div>
          <div style={{ fontSize: '1.1rem', opacity: '0.9' }}>
            {nextModule ? 'Next Quest' : 'All Quests Complete!'}
          </div>
        </div>

        <div style={statCardStyle}>
          <div style={{ fontSize: '2.8rem', fontWeight: 'bold', marginBottom: '10px', color: '#27ae60' }}>32+</div>
          <div style={{ fontSize: '1.1rem', opacity: '0.9' }}>Levels to Master 🎮</div>
        </div>
      </div>

      {/* Quick Access Grid */}
      <div style={quickAccessStyle}>
        <Link to="/dashboard" style={cardStyle} onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-10px)';
          e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
        }} onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
        }}>
          <div style={{ ...iconContainerStyle, background: 'linear-gradient(45deg, #667eea, #764ba2)' }}>
            <FaChartLine style={{ color: 'white' }} />
          </div>
          <h3 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: '1.5rem', fontWeight: '800' }}>My Stats Hub</h3>
          <p style={{ color: '#7f8c8d', lineHeight: '1.5', fontSize: '1rem' }}>
            Check your XP, achievements, and track your epic journey to become a cyber legend
          </p>
        </Link>

        <Link to="/modules" style={cardStyle} onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-10px)';
          e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
        }} onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
        }}>
          <div style={{ ...iconContainerStyle, background: 'linear-gradient(45deg, #27ae60, #2ecc71)' }}>
            <FaGamepad style={{ color: 'white' }} />
          </div>
          <h3 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: '1.5rem', fontWeight: '800' }}>Learning Quests</h3>
          <p style={{ color: '#7f8c8d', lineHeight: '1.5', fontSize: '1rem' }}>
            {nextModule 
              ? `⚡ Continue: ${nextModule.title}`
              : '🎉 Review your completed quests and boss levels'
            }
          </p>
        </Link>

        <Link to="/leaderboard" style={cardStyle} onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-10px)';
          e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
        }} onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
        }}>
          <div style={{ ...iconContainerStyle, background: 'linear-gradient(45deg, #f39c12, #f1c40f)' }}>
            <FaCrown style={{ color: 'white' }} />
          </div>
          <h3 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: '1.5rem', fontWeight: '800' }}>Hall of Fame</h3>
          <p style={{ color: '#7f8c8d', lineHeight: '1.5', fontSize: '1rem' }}>
            See who's ruling the cyber kingdom and climb to the top of the ranks
          </p>
        </Link>

        <Link to="/resources" style={cardStyle} onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-10px)';
          e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
        }} onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
        }}>
          <div style={{ ...iconContainerStyle, background: 'linear-gradient(45deg, #9b59b6, #8e44ad)' }}>
            <FaDownload style={{ color: 'white' }} />
          </div>
          <h3 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: '1.5rem', fontWeight: '800' }}>Power-Up Kit</h3>
          <p style={{ color: '#7f8c8d', lineHeight: '1.5', fontSize: '1rem' }}>
            Grab cheat sheets, epic guides, and all the tools to become unstoppable
          </p>
        </Link>

        <Link to="/profile" style={cardStyle} onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-10px)';
          e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
        }} onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
        }}>
          <div style={{ ...iconContainerStyle, background: 'linear-gradient(45deg, #3498db, #2980b9)' }}>
            <FaUserNinja style={{ color: 'white' }} />
          </div>
          <h3 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: '1.5rem', fontWeight: '800' }}>My Player Card</h3>
          <p style={{ color: '#7f8c8d', lineHeight: '1.5', fontSize: '1rem' }}>
            Show off your achievements, badges, and level up your cyber identity
          </p>
        </Link>
      </div>

      {/* Cybersecurity Tips Section */}
      <div style={{ 
        maxWidth: '1000px', 
        margin: '60px auto 0', 
        background: 'rgba(255,255,255,0.15)',
        padding: '30px',
        borderRadius: '20px',
        backdropFilter: 'blur(10px)',
        color: 'white',
        border: '2px solid rgba(255,255,255,0.3)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '25px', fontSize: '2.2rem', color: '#ffd700' }}>💡 Pro Gamer Tip</h2>
        <div style={{ 
          background: 'rgba(255,255,255,0.2)', 
          padding: '25px', 
          borderRadius: '15px',
          textAlign: 'center',
          border: '2px solid rgba(255,255,255,0.2)'
        }}>
          <p style={{ fontSize: '1.3rem', lineHeight: '1.6', marginBottom: '20px', fontWeight: '600' }}>
            {completedModules === 0 
              ? "🎮 Create passwords that are like secret codes - mix letters, numbers, and symbols to make them hacker-proof!"
              : completedModules < 3
              ? "🛡️ Turn on two-factor authentication - it's like having a secret handshake that only you know!"
              : completedModules < 6
              ? "👀 Watch out for sus emails and links - if it looks sketchy, it probably is! Always double-check before clicking."
              : "🚀 Keep your apps and software updated - it's like getting the latest gear to stay ahead of cyber villains!"
            }
          </p>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '15px', 
            flexWrap: 'wrap',
            marginTop: '20px'
          }}>
            <span style={{ 
              background: 'rgba(255,255,255,0.25)', 
              padding: '10px 18px', 
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '600',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              🔒 {completedModules >= 2 ? 'Password Master' : 'Learn Passwords'}
            </span>
            <span style={{ 
              background: 'rgba(255,255,255,0.25)', 
              padding: '10px 18px', 
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '600',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              📧 {completedModules >= 3 ? 'Email Ninja' : 'Learn Email Safety'}
            </span>
            <span style={{ 
              background: 'rgba(255,255,255,0.25)', 
              padding: '10px 18px', 
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '600',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              🌐 {completedModules >= 4 ? 'Social Media Pro' : 'Learn Social Media'}
            </span>
            <span style={{ 
              background: 'rgba(255,255,255,0.25)', 
              padding: '10px 18px', 
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '600',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              📱 {completedModules >= 6 ? 'Mobile Guardian' : 'Learn Mobile Security'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;