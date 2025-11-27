/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-dupe-keys */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable no-undef */
import React, { useState, useEffect, useRef } from 'react';
import { doc, getDoc, setDoc, collection, query, getDocs, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import { 
  FaGraduationCap, 
  FaTrophy, 
  FaCertificate, 
  FaChartLine,
  FaAward,
  FaEnvelope,
  FaShieldAlt,
  FaDownload,
  FaShare,
  FaStar,
  FaHome,
  FaBook,
  FaLock,
  FaExclamationTriangle,
  FaSchool,
  FaUser,
  FaCalendar,
  FaCheckCircle,
  FaBars,
  FaTimes,
  FaFire,
  FaRocket,
  FaCrown,
  FaHeart,
  FaGamepad,
  FaMedal,
  FaUserCircle
} from 'react-icons/fa';
import html2canvas from 'html2canvas';

const Profile = ({ user }) => {
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState('certificates');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [materialsDownloaded, setMaterialsDownloaded] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const certificateRefs = useRef({});
  const mobileMenuRef = useRef(null);

  // 🚨 UPDATED: EPIC Module configuration - MUST MATCH DASHBOARD
  const MODULES_CONFIG = {
    1: { title: "🛡️ Cybersecurity Superhero Starter", totalSections: 7, emoji: "🛡️" },
    2: { title: "🔐 Password BOSS Training", totalSections: 4, emoji: "🔐" },
    3: { title: "🎣 Phishing SLAYER Academy", totalSections: 5, emoji: "🎣" },
    4: { title: "📱 Mobile Security MASTER", totalSections: 5, emoji: "📱" },
    5: { title: "💪 Cyberbullying DEFENDER", totalSections: 5, emoji: "💪" },
    6: { title: "🌐 Digital Footprint LEGEND", totalSections: 5, emoji: "🌐" }
  };

  // 🚨 UPDATED: EPIC Certificate data for each module - FIXED with accurate skills
  const certificateData = {
    1: {
      title: "🛡️ Cybersecurity Superhero Starter Pack",
      description: "has officially become a DIGITAL DEFENDER! 🦸‍♂️ Crushed the cybersecurity basics and learned to protect their online world like a true hero!",
      skills: [
        "🎯 Spotting digital dangers",
        "🔐 Password power-ups", 
        "👀 Privacy protection pro",
        "🌐 Safe surfing skills",
        "🚨 Threat detection",
        "📢 Smart reporting"
      ],
      color: "#FF6B6B",
      gradient: "linear-gradient(135deg, #FF6B6B, #FF8E53)",
      accentColor: "#FF8E53",
      emoji: "🛡️"
    },
    2: {
      title: "🔐 Password BOSS Certification", 
      description: "has achieved LEGENDARY status in password creation! 🏆 Now creating unhackable passwords that would make hackers cry! 😭",
      skills: [
        "💪 BEAST MODE passwords",
        "🎯 Password manager mastery",
        "🔒 2FA setup superstar",
        "🧠 Memory tricks pro",
        "🔄 Secure updates",
        "🚫 Hack-proof accounts"
      ],
      color: "#4ECDC4",
      gradient: "linear-gradient(135deg, #4ECDC4, #44A08D)",
      accentColor: "#44A08D",
      emoji: "🔐"
    },
    3: {
      title: "🎣 Phishing SLAYER Badge",
      description: "has become a HUMAN SCAM DETECTOR! 🕵️‍♀️ Can spot fake emails and messages from a mile away - phishers don't stand a chance!",
      skills: [
        "👀 Eagle-eye detection",
        "📧 Email verification pro",
        "🎭 Scammer spotting",
        "🔗 Link analysis master",
        "📎 Attachment safety",
        "🚨 Quick reporting"
      ],
      color: "#FFD93D",
      gradient: "linear-gradient(135deg, #FFD93D, #FFB347)",
      accentColor: "#FFB347",
      emoji: "🎣"
    },
    4: {
      title: "📱 Mobile Security MASTER",
      description: "has transformed their phone into a DIGITAL FORTRESS! 📱💪 Now protecting apps, data, and privacy like a tech ninja!",
      skills: [
        "🔒 App security guru",
        "📡 WiFi warrior",
        "🔄 Update champion",
        "🦠 Virus vanquisher",
        "📍 Lost phone locator",
        "🎯 Permission pro"
      ],
      color: "#6C5CE7",
      gradient: "linear-gradient(135deg, #6C5CE7, #A29BFE)",
      accentColor: "#A29BFE",
      emoji: "📱"
    },
    5: {
      title: "💪 Cyberbullying DEFENDER",
      description: "has become a MENTAL HEALTH HERO! ❤️‍🩹 Mastering how to handle online haters and protect their squad's digital wellbeing!",
      skills: [
        "🛡️ Bully blocking",
        "📸 Evidence expert",
        "👥 Squad support",
        "🚨 Reporting pro",
        "💖 Self-care master",
        "🌟 Positive vibes"
      ],
      color: "#FF9FF3",
      gradient: "linear-gradient(135deg, #FF9FF3, #F368E0)",
      accentColor: "#F368E0",
      emoji: "💪"
    },
    6: {
      title: "🌐 Digital Footprint LEGEND",
      description: "has crafted an EPIC online reputation! 🌟 Now leaving digital footprints that tell an awesome story for years to come!",
      skills: [
        "📖 Story crafting",
        "🔒 Privacy settings",
        "👀 Future planning",
        "🎯 Content creation",
        "🧹 Digital cleanup",
        "🌟 Reputation building"
      ],
      color: "#00D2D3",
      gradient: "linear-gradient(135deg, #00D2D3, #00A8A8)",
      accentColor: "#00A8A8",
      emoji: "🌐"
    }
  };

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuOpen && mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  // 🚨 UPDATED: Calculate materials downloaded accurately
  const calculateMaterialsDownloaded = async (userId) => {
    try {
      const downloadLogsQuery = query(
        collection(db, 'downloadLogs'),
        where('userId', '==', userId)
      );
      const querySnapshot = await getDocs(downloadLogsQuery);
      
      const uniqueMaterials = new Set();
      querySnapshot.forEach((doc) => {
        const downloadData = doc.data();
        if (downloadData.resourceName) {
          uniqueMaterials.add(downloadData.resourceName);
        }
      });
      
      console.log('📥 Profile - Materials downloaded:', uniqueMaterials.size);
      return uniqueMaterials.size;
    } catch (error) {
      console.error('Error calculating materials downloaded:', error);
      return 0;
    }
  };

  // 🚨 UPDATED: Use the SAME certificate calculation as Dashboard
  const calculateCertificates = (userData) => {
    if (!userData) return [];
    
    console.log('🔍 Profile - User data certificates:', userData.certificates);
    
    // Check if user has certificates array (same as dashboard)
    if (userData.certificates && Array.isArray(userData.certificates)) {
      console.log('✅ Profile - Found certificates in database:', userData.certificates.length);
      return userData.certificates;
    }
    
    // Fallback: Calculate certificates based on quiz results and requirements (SAME as dashboard)
    const certificates = [];
    const quizResults = userData.quizResults || [];
    
    // Count modules with 70% or higher scores (SAME as dashboard)
    const highScoreResults = quizResults.filter(result => result.score >= 70);
    const uniqueHighScoreModules = [...new Set(highScoreResults.map(result => result.moduleId))];
    const hasEnoughModules = uniqueHighScoreModules.length >= 2;
    
    // Only include certificates that meet BOTH requirements (SAME as dashboard)
    Object.keys(MODULES_CONFIG).forEach(moduleId => {
      const moduleQuizResult = quizResults
        .filter(result => result.moduleId === parseInt(moduleId) || result.moduleId === moduleId)
        .sort((a, b) => (b.timestamp?.toDate?.() || 0) - (a.timestamp?.toDate?.() || 0))[0];
      
      // Certificate is valid ONLY if:
      // 1. Has quiz result with score >= 70 for this module
      // 2. User has completed at least 2 different modules with 70%+ scores
      const hasHighScore = moduleQuizResult && moduleQuizResult.score >= 70;
      const isEligibleForCertificate = hasHighScore && hasEnoughModules;
      
      if (isEligibleForCertificate) {
        const certData = certificateData[moduleId] || {
          title: MODULES_CONFIG[moduleId]?.title || `Module ${moduleId}`,
          description: "has demonstrated exceptional cybersecurity skills!",
          skills: [
            "🎯 Problem solving",
            "🔐 Security awareness", 
            "💡 Critical thinking",
            "🚨 Risk assessment",
            "📊 Data protection",
            "🌟 Digital citizenship"
          ],
          color: "#667eea",
          gradient: "linear-gradient(135deg, #667eea, #764ba2)",
          accentColor: "#764ba2",
          emoji: "🏆"
        };
        
        certificates.push({
          moduleId: moduleId,
          moduleName: MODULES_CONFIG[moduleId]?.title || `Module ${moduleId}`,
          score: moduleQuizResult.score,
          date: moduleQuizResult.timestamp || new Date(),
          certificateId: `LHS-CS-${moduleId}-${moduleQuizResult.timestamp?.toDate?.()?.getTime() || Date.now()}`,
          type: 'valid_certificate',
          requirementsMet: true,
          ...certData
        });
      }
    });
    
    console.log('🔄 Profile - Calculated certificates:', certificates.length);
    return certificates;
  };

  // 🚨 UPDATED: Calculate completed modules accurately (same as dashboard)
  const calculateCompletedModules = (userData) => {
    if (!userData?.quizResults) return 0;
    
    const highScoreResults = userData.quizResults.filter(result => result.score >= 70);
    const uniqueHighScoreModules = [...new Set(highScoreResults.map(result => result.moduleId))];
    
    console.log('🎯 Profile - Completed modules:', {
      allResults: userData.quizResults,
      highScoreResults: highScoreResults,
      uniqueModules: uniqueHighScoreModules,
      count: uniqueHighScoreModules.length
    });
    
    return uniqueHighScoreModules.length;
  };

  // 🚨 UPDATED: Get quiz score for a specific module accurately
  const getModuleQuizScore = (userData, moduleId) => {
    if (!userData) return 0;
    
    // Try quizResults first (most accurate)
    if (userData.quizResults) {
      const moduleResult = userData.quizResults
        .filter(result => result.moduleId === parseInt(moduleId) || result.moduleId === moduleId.toString())
        .sort((a, b) => (b.timestamp?.toDate?.() || 0) - (a.timestamp?.toDate?.() || 0))[0];
      
      if (moduleResult && moduleResult.score) {
        return moduleResult.score;
      }
    }
    
    // Try quizScores as fallback
    if (userData.quizScores && userData.quizScores[moduleId]) {
      return userData.quizScores[moduleId].percentage || 0;
    }
    
    return 0;
  };

  // 🚨 UPDATED: Calculate average score accurately (same as dashboard)
  const calculateAverageScore = (userData) => {
    if (!userData?.quizResults || userData.quizResults.length === 0) return 0;
    
    const scores = userData.quizResults
      .filter(result => result.score)
      .map(result => result.score);
    
    if (scores.length === 0) return 0;
    
    const average = scores.reduce((acc, score) => acc + score, 0) / scores.length;
    console.log('📊 Profile - Average score calculation:', { scores, average: Math.round(average) });
    
    return Math.round(average);
  };

  // 🚨 UPDATED: Calculate total quizzes accurately (same as dashboard)
  const calculateTotalQuizzes = (userData) => {
    if (!userData) return 0;
    
    // Use quizResults for accurate count
    const quizCount = userData.quizResults ? userData.quizResults.length : 0;
    console.log('📝 Profile - Total quizzes:', quizCount);
    
    return quizCount;
  };

  // 🚨 UPDATED: Calculate overall progress accurately (same as dashboard)
  const calculateOverallProgress = (userData) => {
    if (!userData) return 0;
    
    const completedModulesCount = calculateCompletedModules(userData);
    const progress = Math.min(Math.round((completedModulesCount / Object.keys(MODULES_CONFIG).length) * 100), 100);
    
    console.log('📈 Profile - Overall progress:', { 
      completedModulesCount, 
      totalModules: Object.keys(MODULES_CONFIG).length,
      progress 
    });
    
    return progress;
  };

  // 🚨 UPDATED: Calculate total score accurately (same as dashboard)
  const calculateTotalScore = (userData, materialsCount) => {
    if (!userData) return 0;
    
    // Use the actual totalScore from database if available
    if (userData.totalScore !== undefined && userData.totalScore !== null) {
      console.log('⭐ Profile - Using database totalScore:', userData.totalScore);
      return userData.totalScore;
    }
    
    // Fallback calculation if totalScore doesn't exist
    let score = 0;
    
    // Points for completed modules (70%+ scores)
    const completedModulesCount = calculateCompletedModules(userData);
    score += completedModulesCount * 200;
    
    // Points for materials downloaded
    score += materialsCount * 10;
    
    // Points for quiz performance
    const quizResults = userData.quizResults || [];
    quizResults.forEach(quiz => {
      if (quiz.score) {
        score += 25 + Math.round(quiz.score * 0.5);
      }
    });
    
    // Points for certificates (actual earned ones)
    const certificates = calculateCertificates(userData);
    score += certificates.length * 50;
    
    const totalScore = Math.round(score);
    console.log('🏆 Profile - Calculated total score:', {
      completedModules: completedModulesCount,
      materialsDownloaded: materialsCount,
      quizResults: quizResults.length,
      certificates: certificates.length,
      totalScore
    });
    
    return totalScore;
  };

  useEffect(() => {
    const fetchUserData = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUserData(data);
            
            const materialsCount = await calculateMaterialsDownloaded(user.uid);
            setMaterialsDownloaded(materialsCount);
            
            console.log('🎯 Profile - Final user data:', {
              userData: data,
              materialsDownloaded: materialsCount,
              completedModules: calculateCompletedModules(data),
              certificates: calculateCertificates(data).length,
              totalScore: calculateTotalScore(data, materialsCount)
            });
          } else {
            const newUserData = {
              firstName: user.displayName?.split(' ')[0] || 'Digital Superstar',
              lastName: user.displayName?.split(' ')[1] || '',
              email: user.email,
              grade: '',
              age: '',
              school: '',
              createdAt: new Date(),
              lastLogin: new Date(),
              completedSections: {},
              quizScores: {},
              quizResults: [],
              certificates: [],
              moduleProgress: {
                1: { completed: 0, total: 7, percentage: 0, isCompleted: false },
                2: { completed: 0, total: 4, percentage: 0, isCompleted: false },
                3: { completed: 0, total: 5, percentage: 0, isCompleted: false },
                4: { completed: 0, total: 5, percentage: 0, isCompleted: false },
                5: { completed: 0, total: 5, percentage: 0, isCompleted: false },
                6: { completed: 0, total: 5, percentage: 0, isCompleted: false }
              }
            };
            await setDoc(doc(db, 'users', user.uid), newUserData);
            setUserData(newUserData);
            setMaterialsDownloaded(0);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          setError('😅 Oops! Failed to load your EPIC profile data');
        } finally {
          setLoading(false);
        }
      }
    };

    fetchUserData();
  }, [user]);

  const getScoreColor = (score) => {
    if (score >= 80) return '#27ae60';
    if (score >= 60) return '#f39c12';
    return '#e74c3c';
  };

  const getProfileInitials = () => {
    if (!userData?.firstName && !userData?.lastName) {
      return user?.email?.[0]?.toUpperCase() || '⭐';
    }
    return `${userData.firstName?.[0] || ''}${userData.lastName?.[0] || ''}`.toUpperCase();
  };

  const getDisplayName = () => {
    if (!userData?.firstName && !userData?.lastName) {
      return user?.email?.split('@')[0] || 'Digital Superstar';
    }
    return `${userData.firstName || ''} ${userData.lastName || ''}`.trim();
  };

  const downloadCertificateAsImage = async (certificate, index) => {
    const certificateElement = certificateRefs.current[index];
    if (!certificateElement) return;

    try {
      const canvas = await html2canvas(certificateElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: true
      });
      
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `CyberSafe_LEGEND_${certificate.moduleName || certificate.moduleId}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error generating certificate image:', error);
      alert('😅 Oops! Error downloading your EPIC certificate. Please try again!');
    }
  };

  const shareCertificateAsImage = async (certificate, index) => {
    const certificateElement = certificateRefs.current[index];
    if (!certificateElement) return;

    try {
      const canvas = await html2canvas(certificateElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: true
      });
      
      canvas.toBlob(async (blob) => {
        if (navigator.share && navigator.canShare) {
          const file = new File([blob], `CyberSafe_LEGEND_${certificate.moduleName || certificate.moduleId}.png`, { 
            type: 'image/png' 
          });
          
          if (navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({
                files: [file],
                title: '🎮 My EPIC Cybersecurity Certificate!',
                text: `🚀 I just became a ${certificate.moduleName || `Module ${certificate.moduleId}`} LEGEND at CyberSafe Lesotho with ${certificate.score}%! Check out my digital skills!`
              });
            } catch (error) {
              console.log('Error sharing:', error);
              downloadCertificateAsImage(certificate, index);
            }
          } else {
            downloadCertificateAsImage(certificate, index);
          }
        } else {
          downloadCertificateAsImage(certificate, index);
        }
      });
    } catch (error) {
      console.error('Error generating certificate image:', error);
      alert('😅 Oops! Error sharing your EPIC certificate. Please try again!');
    }
  };

  // Responsive container styles
  const containerStyle = {
    padding: isMobile ? '20px 15px' : '40px 20px',
    background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
    minHeight: 'calc(100vh - 80px)',
    width: '100%',
    overflowX: 'hidden',
    fontFamily: "'Poppins', sans-serif"
  };

  const cardStyle = {
    background: 'white',
    borderRadius: isMobile ? '20px' : '25px',
    padding: isMobile ? '25px' : '30px',
    boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
    marginBottom: isMobile ? '25px' : '30px',
    width: '100%',
    border: '4px solid #FFD93D'
  };

  // Mobile menu toggle
  const MobileMenuToggle = () => (
    <button
      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      style={{
        position: 'fixed',
        top: '25px',
        right: '25px',
        zIndex: 1000,
        background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        width: '60px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        cursor: 'pointer',
        boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.1)';
        e.target.style.boxShadow = '0 12px 30px rgba(0,0,0,0.4)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
      }}
    >
      {mobileMenuOpen ? <FaTimes /> : <FaBars />}
    </button>
  );

  // Mobile Navigation Menu with SCROLL
  const MobileNavigation = () => (
    <div 
      ref={mobileMenuRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(255,107,107,0.95) 0%, rgba(78,205,196,0.95) 100%)',
        zIndex: 999,
        padding: '100px 30px 30px',
        display: mobileMenuOpen ? 'flex' : 'none',
        flexDirection: 'column',
        gap: '15px',
        backdropFilter: 'blur(10px)',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch'
      }}
    >
      <button
        onClick={() => { setActiveTab('certificates'); setMobileMenuOpen(false); }}
        style={{
          padding: '25px',
          background: activeTab === 'certificates' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
          color: 'white',
          border: 'none',
          borderRadius: '20px',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          fontWeight: '600',
          fontSize: '20px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          border: activeTab === 'certificates' ? '3px solid #FFD93D' : '3px solid transparent',
          flexShrink: 0
        }}
      >
        <FaCertificate />
        🏆 My Certificates
        {certificatesEarned > 0 && (
          <span style={{
            marginLeft: 'auto',
            background: 'rgba(255,255,255,0.3)',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '16px',
            fontWeight: 'bold',
            border: '2px solid rgba(255,255,255,0.2)'
          }}>
            {certificatesEarned}
          </span>
        )}
      </button>
      
      <button
        onClick={() => { setActiveTab('achievements'); setMobileMenuOpen(false); }}
        style={{
          padding: '25px',
          background: activeTab === 'achievements' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
          color: 'white',
          border: 'none',
          borderRadius: '20px',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          fontWeight: '600',
          fontSize: '20px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          border: activeTab === 'achievements' ? '3px solid #FFD93D' : '3px solid transparent',
          flexShrink: 0
        }}
      >
        <FaTrophy />
        🎯 Achievements
      </button>
      
      <button
        onClick={() => { setActiveTab('progress'); setMobileMenuOpen(false); }}
        style={{
          padding: '25px',
          background: activeTab === 'progress' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
          color: 'white',
          border: 'none',
          borderRadius: '20px',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          fontWeight: '600',
          fontSize: '20px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          border: activeTab === 'progress' ? '3px solid #FFD93D' : '3px solid transparent',
          flexShrink: 0
        }}
      >
        <FaChartLine />
        📊 Progress Details
      </button>

      {/* Additional menu items for better scrolling */}
      <button
        onClick={() => { window.location.href = '/modules'; setMobileMenuOpen(false); }}
        style={{
          padding: '25px',
          background: 'rgba(255,255,255,0.1)',
          color: 'white',
          border: 'none',
          borderRadius: '20px',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          fontWeight: '600',
          fontSize: '20px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          border: '3px solid transparent',
          flexShrink: 0
        }}
      >
        <FaBook />
        📚 Continue Learning
      </button>

      <button
        onClick={() => { window.location.href = '/'; setMobileMenuOpen(false); }}
        style={{
          padding: '25px',
          background: 'rgba(255,255,255,0.1)',
          color: 'white',
          border: 'none',
          borderRadius: '20px',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          fontWeight: '600',
          fontSize: '20px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          border: '3px solid transparent',
          flexShrink: 0
        }}
      >
        <FaHome />
        🏠 Back to Dashboard
      </button>

      <button
        onClick={() => { window.location.href = '/leaderboard'; setMobileMenuOpen(false); }}
        style={{
          padding: '25px',
          background: 'rgba(255,255,255,0.1)',
          color: 'white',
          border: 'none',
          borderRadius: '20px',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          fontWeight: '600',
          fontSize: '20px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          border: '3px solid transparent',
          flexShrink: 0
        }}
      >
        <FaTrophy />
        🏅 View Leaderboard
      </button>

      {/* Close button at the bottom */}
      <button
        onClick={() => setMobileMenuOpen(false)}
        style={{
          padding: '25px',
          background: 'rgba(255,255,255,0.2)',
          color: 'white',
          border: '2px solid rgba(255,255,255,0.3)',
          borderRadius: '20px',
          cursor: 'pointer',
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          fontWeight: '600',
          fontSize: '20px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          marginTop: 'auto',
          flexShrink: 0
        }}
      >
        <FaTimes />
        Close Menu
      </button>
    </div>
  );

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ 
          textAlign: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={cardStyle}>
            <h2 style={{ 
              color: '#2c3e50', 
              marginBottom: '20px',
              fontSize: isMobile ? '1.5rem' : '1.8rem'
            }}>🎮 Loading Your EPIC Profile...</h2>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center',
              alignItems: 'center',
              padding: '50px'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                border: '4px solid #f3f3f3',
                borderTop: '4px solid #FF6B6B',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
            </div>
            <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>Getting your digital superhero stats ready! ⚡</p>
          </div>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={containerStyle}>
        <div style={{ 
          textAlign: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={cardStyle}>
            <FaExclamationTriangle style={{ fontSize: '70px', color: '#FF6B6B', marginBottom: '25px' }} />
            <h2 style={{ 
              color: '#2c3e50', 
              marginBottom: '20px',
              fontSize: isMobile ? '1.5rem' : '1.8rem'
            }}>😅 Oops! Profile Loading Error</h2>
            <p style={{ color: '#7f8c8d', marginBottom: '30px', fontSize: '1.1rem' }}>{error}</p>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '16px 32px',
                background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                color: 'white',
                border: 'none',
                borderRadius: '15px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                boxShadow: '0 8px 25px rgba(255,107,107,0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 12px 30px rgba(255,107,107,0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 8px 25px rgba(255,107,107,0.3)';
              }}
            >
              🔄 Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div style={containerStyle}>
        <div style={{ 
          textAlign: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={cardStyle}>
            <FaExclamationTriangle style={{ fontSize: '70px', color: '#bdc3c7', marginBottom: '25px' }} />
            <h2 style={{ 
              color: '#2c3e50', 
              marginBottom: '20px',
              fontSize: isMobile ? '1.5rem' : '1.8rem'
            }}>🤔 No Profile Data Found</h2>
            <p style={{ color: '#7f8c8d', marginBottom: '30px', fontSize: '1.1rem' }}>
              Unable to load your EPIC profile. Let's try refreshing!
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '16px 32px',
                background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                color: 'white',
                border: 'none',
                borderRadius: '15px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                boxShadow: '0 8px 25px rgba(255,107,107,0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 12px 30px rgba(255,107,107,0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 8px 25px rgba(255,107,107,0.3)';
              }}
            >
              🚀 Refresh Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 🚨 UPDATED: Calculate statistics using SAME functions as Dashboard
  const completedModulesCount = calculateCompletedModules(userData);
  const overallProgress = calculateOverallProgress(userData);
  const totalPoints = calculateTotalScore(userData, materialsDownloaded);
  const certificatesEarned = calculateCertificates(userData).length;
  const averageScore = calculateAverageScore(userData);
  const totalQuizzes = calculateTotalQuizzes(userData);

  console.log('🎯 Profile - Final stats:', {
    certificatesEarned,
    completedModulesCount,
    totalPoints,
    averageScore,
    totalQuizzes,
    materialsDownloaded
  });

  return (
    <div style={containerStyle}>
      {isMobile && <MobileMenuToggle />}
      {isMobile && <MobileNavigation />}
      
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        width: '100%'
      }}>
        {/* EPIC Profile Header */}
        <div style={{ 
          ...cardStyle, 
          textAlign: 'center',
          background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          marginTop: isMobile ? '25px' : '0',
          padding: isMobile ? '30px 25px' : '40px 30px'
        }}>
          {/* Floating Elements */}
          <div style={{
            position: 'absolute',
            top: '-60px',
            right: '-60px',
            width: '180px',
            height: '180px',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '50%'
          }}></div>
          
          <div style={{
            position: 'absolute',
            bottom: '-40px',
            left: '-40px',
            width: '120px',
            height: '120px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%'
          }}></div>
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              width: isMobile ? '100px' : '120px',
              height: isMobile ? '100px' : '120px',
              background: 'rgba(255,255,255,0.25)',
              borderRadius: '50%',
              margin: '0 auto 25px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: isMobile ? '35px' : '45px',
              fontWeight: 'bold',
              border: '4px solid rgba(255,255,255,0.4)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
            }}>
              {getProfileInitials()}
            </div>

            <div>
              <h1 style={{ 
                marginBottom: '15px', 
                fontSize: isMobile ? '2rem' : '2.5rem',
                lineHeight: '1.2',
                fontWeight: 'bold',
                textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
              }}>
                {getDisplayName()}
              </h1>
              <p style={{ 
                opacity: '0.9', 
                marginBottom: '10px', 
                fontSize: isMobile ? '1.1rem' : '1.3rem',
                lineHeight: '1.4',
                fontWeight: '500'
              }}>
                {userData.school && `🏫 ${userData.school} • `}
                {userData.grade && `📚 Grade ${userData.grade} • `}
                {userData.age && `🎂 ${userData.age} years young`}
              </p>
              <p style={{ 
                opacity: '0.8', 
                marginBottom: '0', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '12px',
                fontSize: isMobile ? '1rem' : '1.1rem',
                flexWrap: 'wrap',
                fontWeight: '500'
              }}>
                <FaEnvelope />
                📧 {userData.email || user?.email}
              </p>
            </div>
          </div>
        </div>

        <div style={{ 
          display: isMobile ? 'block' : 'grid', 
          gridTemplateColumns: '1fr 2fr', 
          gap: isMobile ? '0' : '30px' 
        }}>
          {/* Left Sidebar - Hidden on mobile, shown in menu */}
          {!isMobile && (
            <div>
              {/* EPIC Quick Stats */}
              <div style={cardStyle}>
                <h3 style={{ 
                  color: '#2c3e50', 
                  marginBottom: '25px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  fontSize: '1.3rem',
                  fontWeight: 'bold'
                }}>
                  <FaChartLine /> 📊 Quick Stats
                </h3>
                
                <div style={{ marginBottom: '25px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ color: '#7f8c8d', fontSize: '15px', fontWeight: '500' }}>Overall Progress</span>
                    <span style={{ fontWeight: 'bold', color: '#2c3e50', fontSize: '16px' }}>{overallProgress}% 🎯</span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '12px',
                    background: '#e0e0e0',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{
                      width: `${overallProgress}%`,
                      height: '100%',
                      background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                      borderRadius: '8px',
                      boxShadow: '0 2px 8px rgba(255,107,107,0.3)'
                    }}></div>
                  </div>
                </div>

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '20px',
                  textAlign: 'center'
                }}>
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#FF6B6B', marginBottom: '8px' }}>
                      {completedModulesCount}
                    </div>
                    <div style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '600' }}>Modules Completed</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#FFD93D', marginBottom: '8px' }}>
                      {totalPoints}
                    </div>
                    <div style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '600' }}>Total Points</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#4ECDC4', marginBottom: '8px' }}>
                      {certificatesEarned}
                    </div>
                    <div style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '600' }}>Certificates</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#6C5CE7', marginBottom: '8px' }}>
                      {totalQuizzes}
                    </div>
                    <div style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '600' }}>Quizzes Taken</div>
                  </div>
                </div>
              </div>

              {/* EPIC Navigation */}
              <div style={cardStyle}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <button
                    onClick={() => setActiveTab('certificates')}
                    style={{
                      padding: '18px',
                      background: activeTab === 'certificates' ? 
                        'linear-gradient(45deg, #FF6B6B, #4ECDC4)' : 'transparent',
                      color: activeTab === 'certificates' ? 'white' : '#2c3e50',
                      border: 'none',
                      borderRadius: '15px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      fontSize: '16px',
                      boxShadow: activeTab === 'certificates' ? '0 6px 20px rgba(255,107,107,0.3)' : 'none'
                    }}
                  >
                    <FaCertificate />
                    🏆 My Certificates
                    {certificatesEarned > 0 && (
                      <span style={{
                        marginLeft: 'auto',
                        background: activeTab === 'certificates' ? 'rgba(255,255,255,0.2)' : '#FF6B6B',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '15px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        border: '2px solid rgba(255,255,255,0.2)'
                      }}>
                        {certificatesEarned}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('achievements')}
                    style={{
                      padding: '18px',
                      background: activeTab === 'achievements' ? 
                        'linear-gradient(45deg, #FF6B6B, #4ECDC4)' : 'transparent',
                      color: activeTab === 'achievements' ? 'white' : '#2c3e50',
                      border: 'none',
                      borderRadius: '15px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      fontSize: '16px',
                      boxShadow: activeTab === 'achievements' ? '0 6px 20px rgba(255,107,107,0.3)' : 'none'
                    }}
                  >
                    <FaTrophy />
                    🎯 Achievements
                  </button>
                  <button
                    onClick={() => setActiveTab('progress')}
                    style={{
                      padding: '18px',
                      background: activeTab === 'progress' ? 
                        'linear-gradient(45deg, #FF6B6B, #4ECDC4)' : 'transparent',
                      color: activeTab === 'progress' ? 'white' : '#2c3e50',
                      border: 'none',
                      borderRadius: '15px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      fontSize: '16px',
                      boxShadow: activeTab === 'progress' ? '0 6px 20px rgba(255,107,107,0.3)' : 'none'
                    }}
                  >
                    <FaChartLine />
                    📊 Progress Details
                  </button>
                </div>
              </div>

              {/* EPIC Quick Actions */}
              <div style={cardStyle}>
                <h3 style={{ 
                  color: '#2c3e50', 
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}>
                  <FaRocket />
                  🚀 Quick Actions
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <button
                    onClick={() => window.location.href = '/modules'}
                    style={{
                      padding: '16px',
                      background: '#f8f9fa',
                      border: '2px solid #FFD93D',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontWeight: '600',
                      color: '#2c3e50',
                      transition: 'all 0.3s ease',
                      fontSize: '15px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'linear-gradient(45deg, #FF6B6B, #4ECDC4)';
                      e.target.style.color = 'white';
                      e.target.style.transform = 'scale(1.02)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#f8f9fa';
                      e.target.style.color = '#2c3e50';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    <FaBook />
                    📚 Continue Learning
                  </button>
                  <button
                    onClick={() => window.location.href = '/'}
                    style={{
                      padding: '16px',
                      background: '#f8f9fa',
                      border: '2px solid #FFD93D',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontWeight: '600',
                      color: '#2c3e50',
                      transition: 'all 0.3s ease',
                      fontSize: '15px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'linear-gradient(45deg, #FF6B6B, #4ECDC4)';
                      e.target.style.color = 'white';
                      e.target.style.transform = 'scale(1.02)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#f8f9fa';
                      e.target.style.color = '#2c3e50';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    <FaHome />
                    🏠 Back to Dashboard
                  </button>
                </div>
              </div>

              {/* EPIC Account Information */}
              <div style={cardStyle}>
                <h3 style={{ 
                  color: '#2c3e50', 
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}>
                  <FaShieldAlt />
                  🔒 Account Info
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '500' }}>🎉 Member Since</span>
                    <span style={{ color: '#2c3e50', fontSize: '14px', fontWeight: '600' }}>
                      {userData.createdAt?.toDate ? userData.createdAt.toDate().toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '500' }}>⚡ Last Active</span>
                    <span style={{ color: '#2c3e50', fontSize: '14px', fontWeight: '600' }}>
                      {userData.lastLogin?.toDate ? userData.lastLogin.toDate().toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '500' }}>🟢 Account Status</span>
                    <span style={{ color: '#27ae60', fontSize: '14px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <FaLock /> ACTIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div>
            {activeTab === 'certificates' && (
              <div style={cardStyle}>
                <h2 style={{ 
                  color: '#2c3e50', 
                  marginBottom: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: isMobile ? '1.5rem' : '1.8rem',
                  fontWeight: 'bold'
                }}>
                  <FaCertificate /> 🏆 My EPIC Certificates
                </h2>
                
                {/* EPIC Certificate Requirements Info */}
                <div style={{
                  background: 'linear-gradient(45deg, #E8F4FD, #E3F2FD)',
                  border: '3px solid #4ECDC4',
                  borderRadius: '20px',
                  padding: isMobile ? '20px' : '25px',
                  marginBottom: '30px'
                }}>
                  <h4 style={{ 
                    color: '#2c3e50', 
                    marginBottom: '12px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px',
                    fontSize: '1.2rem',
                    fontWeight: 'bold'
                  }}>
                    <FaCheckCircle color="#27ae60" />
                    🎓 Certificate Requirements
                  </h4>
                  <p style={{ color: '#2c3e50', margin: 0, fontSize: '15px', lineHeight: '1.5', fontWeight: '500' }}>
                    To unlock EPIC certificates, you must:
                  </p>
                  <ul style={{ 
                    textAlign: 'left', 
                    display: 'inline-block', 
                    margin: '12px 0 0 0', 
                    paddingLeft: '20px', 
                    fontSize: '14px', 
                    lineHeight: '1.6',
                    fontWeight: '500'
                  }}>
                    <li>🎯 Score 70% or higher on module quizzes</li>
                    <li>⭐ Complete at least 2 different modules with 70%+ scores</li>
                  </ul>
                </div>
                
                {certificatesEarned > 0 ? (
                  <div style={{ display: 'grid', gap: '35px' }}>
                    {calculateCertificates(userData).map((cert, index) => {
                      // 🚨 UPDATED: Handle undefined skills array with accurate module-specific skills
                      const skills = cert.skills || certificateData[cert.moduleId]?.skills || [
                        "🎯 Problem solving",
                        "🔐 Security awareness", 
                        "💡 Critical thinking",
                        "🚨 Risk assessment",
                        "📊 Data protection",
                        "🌟 Digital citizenship"
                      ];
                      
                      return (
                        <div key={index}>
                          <div
                            ref={el => certificateRefs.current[index] = el}
                            style={{
                              padding: isMobile ? '30px' : '60px',
                              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                              borderRadius: isMobile ? '20px' : '25px',
                              color: '#2c3e50',
                              textAlign: 'center',
                              position: 'relative',
                              overflow: 'hidden',
                              minHeight: isMobile ? '350px' : '450px',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center',
                              alignItems: 'center',
                              border: '4px solid #FFD93D',
                              fontFamily: "'Poppins', sans-serif",
                              boxShadow: '0 15px 40px rgba(0,0,0,0.15)'
                            }}
                          >
                            {/* Awesome Top Border */}
                            <div style={{
                              position: 'absolute',
                              top: '0',
                              left: '0',
                              right: '0',
                              height: '10px',
                              background: cert.gradient || certificateData[cert.moduleId]?.gradient || 'linear-gradient(135deg, #FF6B6B, #4ECDC4)',
                              borderTopLeftRadius: isMobile ? '16px' : '21px',
                              borderTopRightRadius: isMobile ? '16px' : '21px'
                            }}></div>
                            
                            {/* EPIC Header with Icons */}
                            <div style={{ marginBottom: '30px', position: 'relative', width: '100%' }}>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '15px',
                                marginBottom: '15px'
                              }}>
                                <FaTrophy style={{ 
                                  fontSize: isMobile ? '35px' : '45px', 
                                  color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B',
                                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
                                }} />
                                <h1 style={{ 
                                  color: '#2c3e50', 
                                  fontSize: isMobile ? '22px' : '30px', 
                                  margin: '0', 
                                  fontWeight: '900',
                                  textTransform: 'uppercase',
                                  letterSpacing: '2px',
                                  background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                                  WebkitBackgroundClip: 'text',
                                  WebkitTextFillColor: 'transparent'
                                }}>
                                  DIGITAL SUPERSTAR
                                </h1>
                                <FaCrown style={{ 
                                  fontSize: isMobile ? '35px' : '45px', 
                                  color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B',
                                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
                                }} />
                              </div>
                              <div style={{ 
                                color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', 
                                fontSize: isMobile ? '18px' : '22px', 
                                borderBottom: `4px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`, 
                                paddingBottom: '15px',
                                fontWeight: '700',
                                letterSpacing: '2px',
                                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                              }}>
                                🏆 Certificate of EPIC Achievement 🏆
                              </div>
                            </div>

                            {/* EPIC Achievement Text */}
                            <div style={{ marginBottom: '30px', width: '100%' }}>
                              <p style={{ 
                                color: '#7f8c8d', 
                                fontSize: isMobile ? '15px' : '17px', 
                                marginBottom: '20px',
                                fontStyle: 'italic',
                                fontWeight: '600'
                              }}>
                                🎉 This legendary certificate proves that
                              </p>
                              
                              <h2 style={{ 
                                color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', 
                                fontSize: isMobile ? '22px' : '28px', 
                                margin: '0 0 25px 0', 
                                fontWeight: '900',
                                textDecoration: 'underline',
                                textShadow: '0 4px 8px rgba(0,0,0,0.15)',
                                background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                padding: '12px 20px',
                                border: `3px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`,
                                borderRadius: '15px',
                                display: 'inline-block'
                              }}>
                                {getDisplayName()}
                              </h2>
                              
                              <p style={{ 
                                color: '#5d6d7e', 
                                fontSize: isMobile ? '13px' : '15px', 
                                lineHeight: '1.6', 
                                margin: '0 auto 25px auto',
                                maxWidth: '600px',
                                fontWeight: '600'
                              }}>
                                {cert.description || certificateData[cert.moduleId]?.description || "has demonstrated exceptional cybersecurity skills!"}
                              </p>
                            </div>

                            {/* Cool Separator */}
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              margin: '25px 0',
                              gap: '10px',
                              width: '100%'
                            }}>
                              <div style={{ 
                                flex: 1, 
                                height: '3px', 
                                background: `linear-gradient(90deg, transparent, ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'})` 
                              }}></div>
                              <FaFire style={{ color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', fontSize: isMobile ? '18px' : '22px' }} />
                              <div style={{ 
                                flex: 1, 
                                height: '3px', 
                                background: `linear-gradient(90deg, ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}, transparent)` 
                              }}></div>
                            </div>

                            {/* EPIC Module Details */}
                            <div style={{ marginBottom: '30px', width: '100%' }}>
                              <h3 style={{ 
                                color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', 
                                fontSize: isMobile ? '20px' : '24px', 
                                margin: '0 0 25px 0',
                                fontWeight: '800',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                              }}>
                                {cert.emoji || certificateData[cert.moduleId]?.emoji || '🏆'} {cert.moduleName}
                              </h3>
                              
                              <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: '1fr 1fr 1fr',
                                gap: isMobile ? '20px' : '30px',
                                marginBottom: '25px',
                                alignItems: 'center'
                              }}>
                                <div style={{ textAlign: 'center' }}>
                                  <div style={{ 
                                    fontSize: isMobile ? '24px' : '30px', 
                                    fontWeight: '900', 
                                    color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B',
                                    textShadow: '0 4px 8px rgba(0,0,0,0.15)',
                                    background: 'rgba(0,0,0,0.03)',
                                    padding: '15px',
                                    borderRadius: '15px',
                                    border: `3px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`
                                  }}>
                                    {cert.score}% 🎯
                                  </div>
                                  <div style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', fontWeight: '700', marginTop: '8px' }}>Final Score</div>
                                </div>
                                
                                <div style={{ textAlign: 'center' }}>
                                  <div style={{ 
                                    fontSize: isMobile ? '14px' : '16px', 
                                    fontWeight: '800', 
                                    color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B',
                                    padding: '10px 15px',
                                    background: 'rgba(0,0,0,0.03)',
                                    borderRadius: '12px',
                                    border: `3px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`
                                  }}>
                                    {cert.date?.toDate ? cert.date.toDate().toLocaleDateString('en-US', { 
                                      year: 'numeric', 
                                      month: 'long', 
                                      day: 'numeric' 
                                    }) : new Date().toLocaleDateString()}
                                  </div>
                                  <div style={{ color: '#7f8c8d', fontSize: isMobile ? '12px' : '14px', fontWeight: '700', marginTop: '6px' }}>🎉 Date Earned</div>
                                </div>
                                
                                <div style={{ textAlign: 'center' }}>
                                  <div style={{ 
                                    fontSize: isMobile ? '12px' : '14px', 
                                    fontWeight: '800', 
                                    color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B',
                                    fontFamily: 'monospace',
                                    padding: '10px 12px',
                                    background: 'rgba(0,0,0,0.03)',
                                    borderRadius: '10px',
                                    border: `3px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`
                                  }}>
                                    {cert.certificateId}
                                  </div>
                                  <div style={{ color: '#7f8c8d', fontSize: isMobile ? '12px' : '14px', fontWeight: '700', marginTop: '6px' }}>🔑 Certificate ID</div>
                                </div>
                              </div>
                            </div>

                            {/* EPIC Skills Section */}
                            <div style={{ marginBottom: '30px', width: '100%' }}>
                              <h4 style={{ 
                                color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', 
                                margin: '0 0 20px 0', 
                                fontSize: isMobile ? '16px' : '18px',
                                fontWeight: '800',
                                textTransform: 'uppercase',
                                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                              }}>
                                💪 SUPER SKILLS UNLOCKED:
                              </h4>
                              <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: '10px',
                                maxWidth: '500px',
                                margin: '0 auto',
                                fontSize: isMobile ? '11px' : '13px'
                              }}>
                                {skills.slice(0, 4).map((skill, skillIndex) => (
                                  <div key={skillIndex} style={{ 
                                    textAlign: 'left', 
                                    padding: '10px 12px',
                                    background: 'rgba(0,0,0,0.03)',
                                    borderRadius: '10px',
                                    borderLeft: `4px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`,
                                    fontWeight: '600',
                                    color: '#2c3e50',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease',
                                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateX(5px) scale(1.02)';
                                    e.currentTarget.style.background = 'rgba(0,0,0,0.05)';
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateX(0) scale(1)';
                                    e.currentTarget.style.background = 'rgba(0,0,0,0.03)';
                                  }}
                                  >
                                    <FaAward style={{ color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', fontSize: isMobile ? '12px' : '14px' }} />
                                    {skill}
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* EPIC Footer Signatures */}
                            <div style={{ 
                              display: 'grid', 
                              gridTemplateColumns: '1fr 1fr 1fr',
                              gap: isMobile ? '20px' : '30px',
                              marginTop: '30px',
                              paddingTop: '25px',
                              borderTop: `3px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`,
                              width: '100%'
                            }}>
                              <div style={{ textAlign: 'left' }}>
                                <div style={{ 
                                  borderBottom: `3px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`, 
                                  paddingBottom: '6px',
                                  marginBottom: '8px',
                                  fontWeight: '900', 
                                  color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', 
                                  fontSize: isMobile ? '12px' : '14px' 
                                }}>
                                  🎮 Mr T.Motholo
                                </div>
                                <div style={{ color: '#7f8c8d', fontSize: isMobile ? '10px' : '12px', lineHeight: '1.4', fontWeight: '600' }}>
                                  Cybersecurity Sensei<br />
                                  Lesotho High School
                                </div>
                              </div>
                              
                              <div style={{ textAlign: 'center' }}>
                                <div style={{ 
                                  borderBottom: `3px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`, 
                                  paddingBottom: '6px',
                                  marginBottom: '8px',
                                  fontWeight: '900', 
                                  color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', 
                                  fontSize: isMobile ? '12px' : '14px' 
                                }}>
                                  🚀 CyberSafe Lesotho
                                </div>
                                <div style={{ color: '#7f8c8d', fontSize: isMobile ? '10px' : '12px', lineHeight: '1.4', fontWeight: '600' }}>
                                  Official Digital Dojo
                                </div>
                              </div>
                              
                              <div style={{ textAlign: 'right' }}>
                                <div style={{ 
                                  borderBottom: `3px solid ${cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B'}`, 
                                  paddingBottom: '6px',
                                  marginBottom: '8px',
                                  fontWeight: '900', 
                                  color: cert.color || certificateData[cert.moduleId]?.color || '#FF6B6B', 
                                  fontSize: isMobile ? '12px' : '14px' 
                                }}>
                                  👑 Miss M.Ramothamo
                                </div>
                                <div style={{ color: '#7f8c8d', fontSize: isMobile ? '10px' : '12px', lineHeight: '1.4', fontWeight: '600' }}>
                                  School Principal<br />
                                  Lesotho High School
                                </div>
                              </div>
                            </div>

                            {/* EPIC Watermark */}
                            <div style={{
                              position: 'absolute',
                              bottom: '15px',
                              right: '15px',
                              color: 'rgba(0,0,0,0.03)',
                              fontSize: isMobile ? '40px' : '50px',
                              fontWeight: '900',
                              transform: 'rotate(-15deg)',
                              userSelect: 'none',
                              pointerEvents: 'none',
                              textShadow: '0 4px 8px rgba(0,0,0,0.1)'
                            }}>
                              LEGEND
                            </div>

                            {/* Floating Emojis */}
                            <div style={{
                              position: 'absolute',
                              top: '60px',
                              left: '40px',
                              fontSize: isMobile ? '25px' : '30px',
                              animation: 'float 3s ease-in-out infinite',
                              userSelect: 'none',
                              pointerEvents: 'none'
                            }}>
                              ⭐
                            </div>
                            <div style={{
                              position: 'absolute',
                              top: '140px',
                              right: '50px',
                              fontSize: isMobile ? '20px' : '25px',
                              animation: 'float 4s ease-in-out infinite 0.5s',
                              userSelect: 'none',
                              pointerEvents: 'none'
                            }}>
                              🎯
                            </div>
                            <div style={{
                              position: 'absolute',
                              bottom: '100px',
                              left: '50px',
                              fontSize: isMobile ? '18px' : '22px',
                              animation: 'float 3.5s ease-in-out infinite 1s',
                              userSelect: 'none',
                              pointerEvents: 'none'
                            }}>
                              💪
                            </div>
                          </div>

                          <div style={{ 
                            display: 'flex', 
                            gap: '15px', 
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            marginTop: '20px'
                          }}>
                            <button
                              onClick={() => downloadCertificateAsImage(cert, index)}
                              style={{
                                padding: isMobile ? '14px 20px' : '16px 28px',
                                background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '15px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                fontWeight: 'bold',
                                fontSize: isMobile ? '14px' : '16px',
                                minHeight: '50px',
                                boxShadow: '0 6px 20px rgba(255,107,107,0.3)',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = 'scale(1.05)';
                                e.target.style.boxShadow = '0 8px 25px rgba(255,107,107,0.4)';
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = 'scale(1)';
                                e.target.style.boxShadow = '0 6px 20px rgba(255,107,107,0.3)';
                              }}
                            >
                              <FaDownload />
                              📥 Download as Image
                            </button>
                            <button
                              onClick={() => shareCertificateAsImage(cert, index)}
                              style={{
                                padding: isMobile ? '14px 20px' : '16px 28px',
                                background: 'linear-gradient(45deg, #27ae60, #2ecc71)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '15px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                fontWeight: 'bold',
                                fontSize: isMobile ? '14px' : '16px',
                                minHeight: '50px',
                                boxShadow: '0 6px 20px rgba(39,174,96,0.3)',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = 'scale(1.05)';
                                e.target.style.boxShadow = '0 8px 25px rgba(39,174,96,0.4)';
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = 'scale(1)';
                                e.target.style.boxShadow = '0 6px 20px rgba(39,174,96,0.3)';
                              }}
                            >
                              <FaShare />
                              📤 Share as Image
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '50px 25px' : '80px', 
                    color: '#7f8c8d',
                    background: '#f8f9fa',
                    borderRadius: '20px',
                    border: '3px dashed #FFD93D'
                  }}>
                    <FaLock style={{ fontSize: isMobile ? '50px' : '70px', marginBottom: '25px', color: '#bdc3c7' }} />
                    <h3 style={{ 
                      marginBottom: '20px', 
                      color: '#2c3e50',
                      fontSize: isMobile ? '1.3rem' : '1.6rem',
                      fontWeight: 'bold'
                    }}>🔒 No EPIC Certificates Yet</h3>
                    <p style={{ marginBottom: '30px', lineHeight: '1.6', fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '500' }}>
                      To unlock your EPIC certificates, you need to:
                    </p>
                    <ul style={{ 
                      textAlign: 'left', 
                      display: 'inline-block', 
                      marginBottom: '30px', 
                      lineHeight: '1.8',
                      fontSize: isMobile ? '0.9rem' : '1rem',
                      fontWeight: '500'
                    }}>
                      <li>🎯 Score 70% or higher on module quizzes</li>
                      <li>⭐ Complete at least 2 different modules with 70%+ scores</li>
                    </ul>
                    <button
                      onClick={() => window.location.href = '/modules'}
                      style={{
                        padding: '16px 32px',
                        background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '15px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '16px',
                        minHeight: '50px',
                        boxShadow: '0 8px 25px rgba(255,107,107,0.3)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.05)';
                        e.target.style.boxShadow = '0 12px 30px rgba(255,107,107,0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.boxShadow = '0 8px 25px rgba(255,107,107,0.3)';
                      }}
                    >
                      🚀 Start Learning Journey
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Achievements Tab */}
            {activeTab === 'achievements' && (
              <div style={cardStyle}>
                <h2 style={{ 
                  color: '#2c3e50', 
                  marginBottom: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: isMobile ? '1.5rem' : '1.8rem',
                  fontWeight: 'bold'
                }}>
                  <FaTrophy /> 🎯 EPIC Achievements
                </h2>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))', 
                  gap: '25px' 
                }}>
                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '25px' : '30px', 
                    background: totalQuizzes > 0 ? 
                      'linear-gradient(45deg, #E8F5E8, #D1F2EB)' : '#f8f9fa',
                    borderRadius: '20px',
                    border: `3px solid ${totalQuizzes > 0 ? '#27ae60' : '#e0e0e0'}`,
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease'
                  }}>
                    <FaTrophy style={{ 
                      fontSize: isMobile ? '40px' : '50px', 
                      marginBottom: '20px', 
                      color: totalQuizzes > 0 ? '#27ae60' : '#bdc3c7'
                    }} />
                    <h4 style={{ 
                      color: '#2c3e50', 
                      marginBottom: '12px', 
                      fontSize: isMobile ? '1.1rem' : '1.3rem',
                      fontWeight: 'bold'
                    }}>First Steps Hero</h4>
                    <p style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', marginBottom: '15px', fontWeight: '500' }}>
                      Complete your first EPIC quiz
                    </p>
                    {totalQuizzes > 0 ? (
                      <span style={{
                        background: '#27ae60',
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        boxShadow: '0 4px 12px rgba(39,174,96,0.3)'
                      }}>
                        🎉 ACHIEVED! 🏆
                      </span>
                    ) : (
                      <span style={{
                        background: '#f8f9fa',
                        color: '#6c757d',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        border: '2px solid #e0e0e0'
                      }}>
                        🔒 Locked
                      </span>
                    )}
                  </div>

                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '25px' : '30px', 
                    background: completedModulesCount >= 6 ? 
                      'linear-gradient(45deg, #E8F5E8, #D1F2EB)' : '#f8f9fa',
                    borderRadius: '20px',
                    border: `3px solid ${completedModulesCount >= 6 ? '#27ae60' : '#e0e0e0'}`,
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
                  }}>
                    <FaGraduationCap style={{ 
                      fontSize: isMobile ? '40px' : '50px', 
                      marginBottom: '20px', 
                      color: completedModulesCount >= 6 ? '#27ae60' : '#bdc3c7'
                    }} />
                    <h4 style={{ 
                      color: '#2c3e50', 
                      marginBottom: '12px', 
                      fontSize: isMobile ? '1.1rem' : '1.3rem',
                      fontWeight: 'bold'
                    }}>Module MASTER</h4>
                    <p style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', marginBottom: '15px', fontWeight: '500' }}>
                      Conquer all 6 EPIC modules (score ≥70%)
                    </p>
                    <div style={{ 
                      background: '#e0e0e0',
                      borderRadius: '15px',
                      height: '10px',
                      marginBottom: '15px',
                      overflow: 'hidden',
                      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                      <div style={{
                        width: `${(completedModulesCount / 6) * 100}%`,
                        height: '100%',
                        background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                        borderRadius: '15px'
                      }}></div>
                    </div>
                    <span style={{
                      background: completedModulesCount >= 6 ? '#27ae60' : '#f8f9fa',
                      color: completedModulesCount >= 6 ? 'white' : '#6c757d',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      boxShadow: completedModulesCount >= 6 ? '0 4px 12px rgba(39,174,96,0.3)' : 'none'
                    }}>
                      {completedModulesCount >= 6 ? '🎉 ACHIEVED! 🏆' : `${completedModulesCount}/6`}
                    </span>
                  </div>

                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '25px' : '30px', 
                    background: certificatesEarned >= 6 ? 
                      'linear-gradient(45deg, #E8F5E8, #D1F2EB)' : '#f8f9fa',
                    borderRadius: '20px',
                    border: `3px solid ${certificatesEarned >= 6 ? '#27ae60' : '#e0e0e0'}`,
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
                  }}>
                    <FaAward style={{ 
                      fontSize: isMobile ? '40px' : '50px', 
                      marginBottom: '20px', 
                      color: certificatesEarned >= 6 ? '#27ae60' : '#bdc3c7'
                    }} />
                    <h4 style={{ 
                      color: '#2c3e50', 
                      marginBottom: '12px', 
                      fontSize: isMobile ? '1.1rem' : '1.3rem',
                      fontWeight: 'bold'
                    }}>Certified LEGEND</h4>
                    <p style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', marginBottom: '15px', fontWeight: '500' }}>
                      Unlock all 6 EPIC certificates
                    </p>
                    <div style={{ 
                      background: '#e0e0e0',
                      borderRadius: '15px',
                      height: '10px',
                      marginBottom: '15px',
                      overflow: 'hidden',
                      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                      <div style={{
                        width: `${(certificatesEarned / 6) * 100}%`,
                        height: '100%',
                        background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                        borderRadius: '15px'
                      }}></div>
                    </div>
                    <span style={{
                      background: certificatesEarned >= 6 ? '#27ae60' : '#f8f9fa',
                      color: certificatesEarned >= 6 ? 'white' : '#6c757d',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      boxShadow: certificatesEarned >= 6 ? '0 4px 12px rgba(39,174,96,0.3)' : 'none'
                    }}>
                      {certificatesEarned >= 6 ? '🎉 ACHIEVED! 🏆' : `${certificatesEarned}/6`}
                    </span>
                  </div>

                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '25px' : '30px', 
                    background: averageScore >= 80 ? 
                      'linear-gradient(45deg, #E8F5E8, #D1F2EB)' : '#f8f9fa',
                    borderRadius: '20px',
                    border: `3px solid ${averageScore >= 80 ? '#27ae60' : '#e0e0e0'}`,
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
                  }}>
                    <FaStar style={{ 
                      fontSize: isMobile ? '40px' : '50px', 
                      marginBottom: '20px', 
                      color: averageScore >= 80 ? '#27ae60' : '#bdc3c7'
                    }} />
                    <h4 style={{ 
                      color: '#2c3e50', 
                      marginBottom: '12px', 
                      fontSize: isMobile ? '1.1rem' : '1.3rem',
                      fontWeight: 'bold'
                    }}>High Score CHAMPION</h4>
                    <p style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', marginBottom: '15px', fontWeight: '500' }}>
                      Maintain 80% average EPIC score
                    </p>
                    <div style={{ 
                      fontSize: isMobile ? '1.5rem' : '1.8rem', 
                      fontWeight: 'bold', 
                      color: averageScore >= 80 ? '#27ae60' : '#bdc3c7',
                      marginBottom: '15px',
                      textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                      {averageScore}%
                    </div>
                    <span style={{
                      background: averageScore >= 80 ? '#27ae60' : '#f8f9fa',
                      color: averageScore >= 80 ? 'white' : '#6c757d',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      boxShadow: averageScore >= 80 ? '0 4px 12px rgba(39,174,96,0.3)' : 'none'
                    }}>
                      {averageScore >= 80 ? '🎉 ACHIEVED! 🏆' : '🔥 In Progress'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Progress Tab */}
            {activeTab === 'progress' && (
              <div style={cardStyle}>
                <h2 style={{ 
                  color: '#2c3e50', 
                  marginBottom: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: isMobile ? '1.5rem' : '1.8rem',
                  fontWeight: 'bold'
                }}>
                  <FaChartLine /> 📊 EPIC Progress Details
                </h2>
                
                <h3 style={{ 
                  color: '#2c3e50', 
                  marginBottom: '25px', 
                  fontSize: isMobile ? '1.2rem' : '1.4rem',
                  fontWeight: 'bold'
                }}>Module Progress Journey</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '35px' }}>
                  {[1, 2, 3, 4, 5, 6].map(moduleId => {
                    const moduleConfig = MODULES_CONFIG[moduleId];
                    const completedSections = userData.completedSections?.[moduleId] || [];
                    const bestScore = getModuleQuizScore(userData, moduleId);
                    const sectionsProgress = Math.round((completedSections.length / moduleConfig.totalSections) * 100);
                    const isCompleted = bestScore >= 70;

                    return (
                      <div key={moduleId} style={{
                        padding: isMobile ? '20px' : '25px',
                        background: '#f8f9fa',
                        borderRadius: '20px',
                        border: `3px solid ${isCompleted ? '#27ae60' : '#FFD93D'}`,
                        boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-5px)';
                        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                      }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div style={{
                              width: '50px',
                              height: '50px',
                              background: isCompleted ? 
                                'linear-gradient(135deg, #27ae60, #2ecc71)' : 
                                'linear-gradient(135deg, #667eea, #764ba2)',
                              borderRadius: '12px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontSize: '20px',
                              fontWeight: 'bold'
                            }}>
                              {moduleConfig.emoji}
                            </div>
                            <div>
                              <h3 style={{ 
                                color: '#2c3e50', 
                                margin: '0 0 5px 0', 
                                fontSize: '1.1rem',
                                fontWeight: '600'
                              }}>
                                {moduleConfig.title}
                              </h3>
                              <p style={{ color: '#7f8c8d', margin: '0', fontSize: '0.9rem' }}>
                                {moduleConfig.totalSections} sections • {isCompleted ? '🎉 Completed!' : 'In Progress'}
                              </p>
                            </div>
                          </div>
                          
                          <div style={{ textAlign: 'right' }}>
                            {bestScore > 0 && (
                              <div style={{
                                background: bestScore >= 70 ? '#27ae60' : '#f39c12',
                                color: 'white',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                fontWeight: 'bold',
                                marginBottom: '8px'
                              }}>
                                Quiz: {bestScore}%
                              </div>
                            )}
                            {isCompleted && calculateCertificates(userData).some(cert => 
                              cert.moduleId === parseInt(moduleId) || cert.moduleId === moduleId
                            ) && (
                              <div style={{
                                background: '#FF6B6B',
                                color: 'white',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                fontWeight: 'bold'
                              }}>
                                🏆 Certificate Earned
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Sections Progress */}
                        <div style={{ marginBottom: '15px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: isMobile ? '12px' : '14px', color: '#7f8c8d', fontWeight: '500' }}>Sections Conquered</span>
                            <span style={{ fontSize: isMobile ? '12px' : '14px', color: '#2c3e50', fontWeight: '600' }}>
                              {completedSections.length}/{moduleConfig.totalSections} ({sectionsProgress}%)
                            </span>
                          </div>
                          <div style={{
                            width: '100%',
                            height: '8px',
                            background: '#e0e0e0',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                          }}>
                            <div style={{
                              width: `${sectionsProgress}%`,
                              height: '100%',
                              background: 'linear-gradient(45deg, #4ECDC4, #44A08D)',
                              borderRadius: '8px'
                            }}></div>
                          </div>
                        </div>

                        {/* Quiz Score */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ flex: 1, marginRight: '20px' }}>
                            <div style={{
                              width: '100%',
                              height: '10px',
                              background: '#e0e0e0',
                              borderRadius: '8px',
                              overflow: 'hidden',
                              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                            }}>
                              <div style={{
                                width: `${Math.min(bestScore, 100)}%`,
                                height: '100%',
                                background: isCompleted ? '#27ae60' : getScoreColor(bestScore),
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right', minWidth: '90px' }}>
                            <div style={{ 
                              fontWeight: 'bold', 
                              color: getScoreColor(bestScore),
                              fontSize: isMobile ? '1.1rem' : '1.3rem',
                              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }}>
                              {bestScore}%
                            </div>
                            <div style={{ fontSize: isMobile ? '12px' : '14px', color: '#7f8c8d', fontWeight: '500' }}>
                              Quiz Score
                            </div>
                          </div>
                        </div>
                        
                        {bestScore > 0 && (
                          <div style={{ 
                            fontSize: isMobile ? '12px' : '14px', 
                            color: '#7f8c8d', 
                            marginTop: '12px',
                            textAlign: 'center',
                            fontWeight: '500'
                          }}>
                            {isCompleted ? '✅ Quiz CRUSHED!' : '🎯 Quiz Attempted'}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <h3 style={{ 
                  color: '#2c3e50', 
                  marginBottom: '25px', 
                  fontSize: isMobile ? '1.2rem' : '1.4rem',
                  fontWeight: 'bold'
                }}>📈 Learning Statistics</h3>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(auto-fit, minmax(180px, 1fr))', 
                  gap: '20px' 
                }}>
                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '20px' : '25px', 
                    background: 'linear-gradient(45deg, #E3F2FD, #F3E5F5)', 
                    borderRadius: '20px',
                    border: '3px solid #4ECDC4'
                  }}>
                    <div style={{ 
                      fontSize: isMobile ? '1.8rem' : '2.2rem', 
                      fontWeight: 'bold', 
                      color: '#FF6B6B', 
                      marginBottom: '10px',
                      textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                      {totalQuizzes}
                    </div>
                    <div style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', fontWeight: '600' }}>Quizzes Conquered</div>
                  </div>
                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '20px' : '25px', 
                    background: 'linear-gradient(45deg, #E8F5E8, #D1F2EB)', 
                    borderRadius: '20px',
                    border: '3px solid #27ae60'
                  }}>
                    <div style={{ 
                      fontSize: isMobile ? '1.8rem' : '2.2rem', 
                      fontWeight: 'bold', 
                      color: '#27ae60', 
                      marginBottom: '10px',
                      textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                      {averageScore}%
                    </div>
                    <div style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', fontWeight: '600' }}>Average EPIC Score</div>
                  </div>
                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '20px' : '25px', 
                    background: 'linear-gradient(45deg, #FFF3CD, #FFEAA7)', 
                    borderRadius: '20px',
                    border: '3px solid #FFD93D'
                  }}>
                    <div style={{ 
                      fontSize: isMobile ? '1.8rem' : '2.2rem', 
                      fontWeight: 'bold', 
                      color: '#f39c12', 
                      marginBottom: '10px',
                      textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                      {totalPoints}
                    </div>
                    <div style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', fontWeight: '600' }}>Total Awesome Points</div>
                  </div>
                  <div style={{ 
                    textAlign: 'center', 
                    padding: isMobile ? '20px' : '25px', 
                    background: 'linear-gradient(45deg, #F8D7DA, #FFCDD2)', 
                    borderRadius: '20px',
                    border: '3px solid #e74c3c'
                  }}>
                    <div style={{ 
                      fontSize: isMobile ? '1.8rem' : '2.2rem', 
                      fontWeight: 'bold', 
                      color: '#e74c3c', 
                      marginBottom: '10px',
                      textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                      {materialsDownloaded}
                    </div>
                    <div style={{ color: '#7f8c8d', fontSize: isMobile ? '13px' : '15px', fontWeight: '600' }}>Materials Downloaded</div>
                  </div>
                </div>

                <div style={{ marginTop: '35px' }}>
                  <h3 style={{ 
                    color: '#2c3e50', 
                    marginBottom: '20px', 
                    fontSize: isMobile ? '1.2rem' : '1.4rem',
                    fontWeight: 'bold'
                  }}>⚡ Recent Quiz Activity</h3>
                  {totalQuizzes > 0 ? (
                    <div style={{ maxHeight: '250px', overflowY: 'auto' }}>
                      {/* Show from quizResults (most accurate) */}
                      {(userData.quizResults || [])
                        .sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0))
                        .slice(0, 5)
                        .map((result, index) => (
                          <div key={`results-${index}`} style={{
                            padding: isMobile ? '15px' : '18px',
                            background: '#f8f9fa',
                            borderRadius: '15px',
                            marginBottom: '12px',
                            borderLeft: `5px solid ${getScoreColor(result.score)}`,
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateX(5px)';
                            e.currentTarget.style.boxShadow = '0 6px 15px rgba(0,0,0,0.15)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateX(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                          }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <div>
                                <div style={{ fontWeight: '700', color: '#2c3e50', fontSize: isMobile ? '14px' : '16px' }}>
                                  {MODULES_CONFIG[result.moduleId]?.title || `Module ${result.moduleId}`}
                                </div>
                                <div style={{ fontSize: isMobile ? '12px' : '14px', color: '#7f8c8d', fontWeight: '500' }}>
                                  {result.timestamp?.toDate ? result.timestamp.toDate().toLocaleDateString() : 'Recent'}
                                </div>
                              </div>
                              <div style={{ 
                                fontWeight: 'bold', 
                                color: getScoreColor(result.score),
                                fontSize: isMobile ? '16px' : '18px',
                                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                              }}>
                                {result.score}%
                              </div>
                            </div>
                          </div>
                        ))
                      }
                    </div>
                  ) : (
                    <div style={{ 
                      textAlign: 'center', 
                      padding: isMobile ? '30px 20px' : '50px', 
                      color: '#7f8c8d',
                      background: '#f8f9fa',
                      borderRadius: '20px',
                      border: '3px dashed #FFD93D'
                    }}>
                      🎮 No quiz attempts yet. Start your EPIC learning journey to see your progress here!
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Animation */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        @keyframes spin { 
          0% { transform: rotate(0deg); } 
          100% { transform: rotate(360deg); } 
        }
      `}</style>

      {/* Mobile-specific styles */}
      <style>{`
        @media (max-width: 768px) {
          input, select, textarea {
            font-size: 16px !important;
          }
          
          button, a {
            touch-action: manipulation;
            min-height: 44px;
          }
          
          * {
            -webkit-tap-highlight-color: transparent;
          }
        }
      `}</style>
    </div>
  );
};

export default Profile;