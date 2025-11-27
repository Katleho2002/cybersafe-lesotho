/* eslint-disable no-dupe-keys */
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import { 
  FaTrophy, 
  FaCrown, 
  FaMedal, 
  FaSchool, 
  FaFilter,
  FaChartLine,
  FaAward,
  FaFire,
  FaSearch,
  FaBook,
  FaCheckCircle,
  FaStar,
  FaDownload,
  FaSync,
  FaGraduationCap,
  FaShieldAlt,
  FaGamepad,
  FaRocket,
  FaGhost,
  FaDragon,
  FaUserNinja,
  FaUserSecret
} from 'react-icons/fa';

const Leaderboard = ({ user, isMobile = false }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  // Module configuration matching Dashboard
  const MODULES_CONFIG = {
    1: { title: "🛡️ Cybersecurity Superhero Starter", totalSections: 7, emoji: "🛡️" },
    2: { title: "🔐 Password BOSS Training", totalSections: 4, emoji: "🔐" },
    3: { title: "🎣 Phishing SLAYER Academy", totalSections: 5, emoji: "🎣" },
    4: { title: "📱 Mobile Security MASTER", totalSections: 5, emoji: "📱" },
    5: { title: "💪 Cyberbullying DEFENDER", totalSections: 5, emoji: "💪" },
    6: { title: "🌐 Digital Footprint LEGEND", totalSections: 5, emoji: "🌐" }
  };

  // Calculate materials downloaded accurately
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
      
      console.log('📥 Leaderboard - Materials downloaded for user', userId, ':', uniqueMaterials.size);
      return uniqueMaterials.size;
    } catch (error) {
      console.error('Error calculating materials downloaded:', error);
      return 0;
    }
  };

  // Calculate completed modules accurately (70%+ score) - SAME as Dashboard
  const calculateCompletedModules = (userData) => {
    if (!userData?.quizResults) return 0;
    
    const highScoreResults = userData.quizResults.filter(result => result.score >= 70);
    const uniqueHighScoreModules = [...new Set(highScoreResults.map(result => result.moduleId))];
    
    console.log('🎯 Leaderboard - Completed modules for user:', {
      userId: userData.id,
      allResults: userData.quizResults,
      highScoreResults: highScoreResults,
      uniqueModules: uniqueHighScoreModules,
      count: uniqueHighScoreModules.length
    });
    
    return uniqueHighScoreModules.length;
  };

  // Calculate certificates accurately - SAME as Dashboard
  const calculateCertificates = (userData) => {
    if (!userData) return [];
    
    // Use certificates from database if they exist and are valid
    if (userData.certificates && Array.isArray(userData.certificates)) {
      // Filter only valid certificates that meet requirements
      const validCertificates = userData.certificates.filter(cert => {
        const moduleQuizResult = userData.quizResults?.find(result => 
          (result.moduleId === parseInt(cert.moduleId) || result.moduleId === cert.moduleId.toString()) && 
          result.score >= 70
        );
        return moduleQuizResult !== undefined;
      });
      
      return validCertificates;
    }
    
    // Fallback: Calculate certificates based on quiz results and requirements
    const certificates = [];
    const quizResults = userData.quizResults || [];
    
    // Count modules with 70% or higher scores
    const highScoreResults = quizResults.filter(result => result.score >= 70);
    const uniqueHighScoreModules = [...new Set(highScoreResults.map(result => result.moduleId))];
    const hasEnoughModules = uniqueHighScoreModules.length >= 2;
    
    // Only include certificates that meet BOTH requirements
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
        certificates.push({
          moduleId: moduleId,
          moduleName: MODULES_CONFIG[moduleId]?.title || `Module ${moduleId}`,
          score: moduleQuizResult.score,
          date: moduleQuizResult.timestamp || new Date(),
          certificateId: `LHS-CS-${moduleId}-${moduleQuizResult.timestamp?.toDate?.()?.getTime() || Date.now()}`,
          type: 'valid_certificate',
          requirementsMet: true
        });
      }
    });
    
    return certificates;
  };

  // Calculate average score accurately - SAME as Dashboard
  const calculateAverageScore = (userData) => {
    if (!userData?.quizResults || userData.quizResults.length === 0) return 0;
    
    const scores = userData.quizResults
      .filter(result => result.score)
      .map(result => result.score);
    
    if (scores.length === 0) return 0;
    
    const average = scores.reduce((acc, score) => acc + score, 0) / scores.length;
    return Math.round(average);
  };

  // Calculate overall progress accurately - SAME as Dashboard
  const calculateOverallProgress = (userData) => {
    if (!userData) return 0;
    
    const completedModulesCount = calculateCompletedModules(userData);
    return Math.min(Math.round((completedModulesCount / Object.keys(MODULES_CONFIG).length) * 100), 100);
  };

  // Calculate total score accurately - SAME as Dashboard
  const calculateTotalScore = (userData, materialsCount) => {
    if (!userData) return 0;
    
    // Use the actual totalScore from database if available
    if (userData.totalScore !== undefined && userData.totalScore !== null) {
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
    
    return Math.round(score);
  };

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const usersQuery = query(
        collection(db, 'users'), 
        orderBy('totalScore', 'desc'), 
        limit(50)
      );
      const querySnapshot = await getDocs(usersQuery);
      const users = [];
      
      for (const doc of querySnapshot.docs) {
        const userData = doc.data();
        
        const materialsDownloaded = await calculateMaterialsDownloaded(doc.id);
        const completedModulesCount = calculateCompletedModules(userData);
        const averageScore = calculateAverageScore(userData);
        const overallProgress = calculateOverallProgress(userData);
        const certificates = calculateCertificates(userData);
        const totalScore = calculateTotalScore(userData, materialsDownloaded);

        console.log('👤 Leaderboard - User stats:', {
          name: `${userData.firstName} ${userData.lastName}`,
          completedModulesCount,
          materialsDownloaded,
          certificatesCount: certificates.length,
          totalScore,
          overallProgress
        });

        // Only include users with some activity
        if (completedModulesCount > 0 || materialsDownloaded > 0 || totalScore > 0) {
          users.push({ 
            id: doc.id, 
            ...userData,
            totalScore,
            averageScore,
            completedModulesCount,
            materialsDownloaded,
            overallProgress,
            certificatesCount: certificates.length,
            totalQuizzes: userData.quizResults ? userData.quizResults.length : 0,
            totalActivities: completedModulesCount + materialsDownloaded + (userData.quizResults ? userData.quizResults.length : 0)
          });
        }
      }

      // Sort by total score
      users.sort((a, b) => b.totalScore - a.totalScore);
      setLeaderboard(users);
      setLastUpdated(new Date());
      
      console.log('🏆 Leaderboard - Final results:', users.map(u => ({
        name: `${u.firstName} ${u.lastName}`,
        completedModules: u.completedModulesCount,
        certificates: u.certificatesCount,
        totalScore: u.totalScore
      })));
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [timeFilter]);

  const getRankIcon = (rank) => {
    if (rank === 0) return <FaCrown style={{ color: '#ffd700' }} />;
    if (rank === 1) return <FaMedal style={{ color: '#c0c0c0' }} />;
    if (rank === 2) return <FaMedal style={{ color: '#cd7f32' }} />;
    return <span style={{ fontWeight: 'bold', color: '#667eea' }}>{rank + 1}</span>;
  };

  const getRankColor = (rank) => {
    if (rank === 0) return { background: 'linear-gradient(45deg, #FFD700, #FFEC8B)', color: '#856404' };
    if (rank === 1) return { background: 'linear-gradient(45deg, #C0C0C0, #E8E8E8)', color: '#495057' };
    if (rank === 2) return { background: 'linear-gradient(45deg, #CD7F32, #E8B886)', color: '#774f38' };
    return { background: 'white', color: '#2c3e50' };
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#27ae60';
    if (score >= 60) return '#f39c12';
    return '#e74c3c';
  };

  const getProgressLevel = (student) => {
    const progressPercentage = student.overallProgress;
    
    if (progressPercentage >= 90) return { level: 'Cyber Legend 🐉', color: '#27ae60', icon: FaDragon };
    if (progressPercentage >= 70) return { level: 'Hacker Hunter 🕵️', color: '#3498db', icon: FaUserSecret };
    if (progressPercentage >= 50) return { level: 'Code Ninja 🥷', color: '#f39c12', icon: FaUserNinja };
    if (progressPercentage >= 25) return { level: 'Digital Ghost 👻', color: '#9b59b6', icon: FaGhost };
    return { level: 'Newbie Player 🎮', color: '#e74c3c', icon: FaGamepad };
  };

  const filteredLeaderboard = leaderboard.filter(student => 
    student.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.school?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate statistics
  const totalMaterialsDownloaded = filteredLeaderboard.reduce((acc, student) => acc + student.materialsDownloaded, 0);
  const averageMaterials = filteredLeaderboard.length > 0 ? Math.round(totalMaterialsDownloaded / filteredLeaderboard.length) : 0;
  const averageScore = filteredLeaderboard.length > 0 ? Math.round(filteredLeaderboard.reduce((acc, student) => acc + student.averageScore, 0) / filteredLeaderboard.length) : 0;
  const topScore = filteredLeaderboard[0]?.totalScore || 0;
  const totalCertificates = filteredLeaderboard.reduce((acc, student) => acc + student.certificatesCount, 0);

  // Responsive styles
  const containerStyle = {
    padding: isMobile ? '20px 15px' : '40px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    minHeight: 'calc(100vh - 80px)',
    width: '100%',
    maxWidth: '100vw',
    overflowX: 'hidden'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: isMobile ? '16px' : '20px',
    padding: isMobile ? '20px' : '25px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    marginBottom: isMobile ? '15px' : '25px',
    width: '100%',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.2)'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ ...cardStyle, textAlign: 'center', padding: isMobile ? '40px 20px' : '60px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid rgba(255,255,255,0.3)',
            borderTop: '4px solid #ff6b6b',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h3 style={{ fontSize: isMobile ? '1.3rem' : '1.5rem', color: '#2c3e50' }}>Loading Game Board... 🎮</h3>
          <p style={{ color: '#7f8c8d', marginTop: '10px', fontSize: isMobile ? '0.9rem' : '1rem' }}>
            Leveling up the scores... 🚀
          </p>
        </div>
      </div>
    );
  }

  const userRank = filteredLeaderboard.findIndex(student => student.id === user?.uid);
  const topThree = filteredLeaderboard.slice(0, 3);
  const restOfLeaderboard = filteredLeaderboard.slice(3);

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
        {/* Header Card */}
        <div style={{ ...cardStyle, textAlign: 'center', background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.95) 100%)' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: isMobile ? '10px' : '15px', 
            marginBottom: isMobile ? '10px' : '15px',
            flexDirection: isMobile ? 'column' : 'row'
          }}>
            <FaGamepad style={{ fontSize: isMobile ? '35px' : '45px', color: '#ff6b6b' }} />
            <h1 style={{ 
              background: 'linear-gradient(45deg, #667eea, #ff6b6b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: 0, 
              fontSize: isMobile ? '1.8rem' : '2.5rem',
              textAlign: 'center',
              fontWeight: 'bold'
            }}>
              Cyber Game Leaderboard
            </h1>
          </div>
          <p style={{ 
            color: '#5a67d8', 
            marginBottom: isMobile ? '15px' : '20px', 
            fontSize: isMobile ? '1rem' : '1.2rem',
            lineHeight: '1.4',
            fontWeight: '500'
          }}>
            Level up your cyber skills and dominate the board! 🚀
          </p>

          {/* Search and Filter Controls */}
          <div style={{ 
            display: 'flex', 
            gap: isMobile ? '10px' : '15px', 
            justifyContent: 'center', 
            flexWrap: 'wrap', 
            alignItems: 'center',
            flexDirection: isMobile ? 'column' : 'row'
          }}>
            <div style={{ 
              position: 'relative', 
              width: isMobile ? '100%' : '250px',
              maxWidth: '100%'
            }}>
              <FaSearch style={{ 
                position: 'absolute', 
                left: '15px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: '#7f8c8d' 
              }} />
              <input
                type="text"
                placeholder="Find players..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: isMobile ? '12px 12px 12px 40px' : '14px 14px 14px 45px',
                  border: '2px solid #e1e8ed',
                  borderRadius: '25px',
                  fontSize: isMobile ? '14px' : '15px',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  background: 'rgba(255,255,255,0.8)'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e1e8ed'}
              />
            </div>
            
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: isMobile ? '8px' : '10px',
              width: isMobile ? '100%' : 'auto',
              justifyContent: isMobile ? 'center' : 'flex-start'
            }}>
              <FaFilter style={{ color: '#667eea' }} />
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                style={{
                  padding: isMobile ? '10px 15px' : '12px 18px',
                  border: '2px solid #e1e8ed',
                  borderRadius: '20px',
                  fontSize: isMobile ? '14px' : '15px',
                  cursor: 'pointer',
                  outline: 'none',
                  width: isMobile ? '100%' : 'auto',
                  background: 'rgba(255,255,255,0.8)'
                }}
              >
                <option value="all">All Time ⏰</option>
                <option value="monthly">This Month 📅</option>
                <option value="weekly">This Week 🗓️</option>
              </select>
            </div>

            <button
              onClick={fetchLeaderboard}
              style={{
                padding: isMobile ? '12px 18px' : '14px 20px',
                background: 'linear-gradient(45deg, #ff6b6b, #ff8e8e)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontSize: isMobile ? '14px' : '15px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s ease',
                width: isMobile ? '100%' : 'auto',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <FaSync />
              Refresh Scores
            </button>
          </div>

          {lastUpdated && (
            <p style={{ 
              fontSize: isMobile ? '11px' : '12px', 
              color: '#7f8c8d', 
              marginTop: isMobile ? '12px' : '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px'
            }}>
              🔄 Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </div>

        {/* User Position Card */}
        {user && userRank !== -1 && (
          <div style={{
            ...cardStyle,
            background: 'linear-gradient(45deg, #ff6b6b, #ff8e8e)',
            color: 'white',
            textAlign: 'center',
            padding: isMobile ? '20px' : '25px',
            boxShadow: '0 8px 25px rgba(255, 107, 107, 0.3)'
          }}>
            <h3 style={{ 
              marginBottom: isMobile ? '12px' : '18px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: isMobile ? '8px' : '12px',
              fontSize: isMobile ? '1.2rem' : '1.4rem'
            }}>
              <FaRocket />
              Your Game Stats 🎯
            </h3>
            <div style={{ 
              fontSize: isMobile ? '2.5rem' : '3rem', 
              fontWeight: 'bold', 
              marginBottom: isMobile ? '10px' : '15px',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }}>
              #{userRank + 1}
            </div>
            <p style={{ 
              opacity: '0.9', 
              marginBottom: isMobile ? '12px' : '18px', 
              fontSize: isMobile ? '1rem' : '1.2rem',
              fontWeight: '500'
            }}>
              {filteredLeaderboard[userRank]?.firstName} {filteredLeaderboard[userRank]?.lastName}
            </p>
            <div style={{ 
              display: 'inline-block',
              background: 'rgba(255,255,255,0.2)',
              padding: isMobile ? '8px 18px' : '10px 24px',
              borderRadius: '25px',
              fontWeight: '600',
              fontSize: isMobile ? '13px' : '15px',
              lineHeight: '1.4',
              backdropFilter: 'blur(10px)'
            }}>
              🎮 {filteredLeaderboard[userRank]?.totalScore || 0} XP • 
              📚 {filteredLeaderboard[userRank]?.completedModulesCount || 0}/6 levels • 
              🏆 {filteredLeaderboard[userRank]?.certificatesCount || 0} badges
            </div>
          </div>
        )}

        {/* Top Three Students */}
        {topThree.length > 0 && (
          <div style={cardStyle}>
            <h3 style={{ 
              color: '#2c3e50', 
              marginBottom: isMobile ? '18px' : '28px', 
              textAlign: 'center',
              fontSize: isMobile ? '1.4rem' : '1.6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isMobile ? '10px' : '12px'
            }}>
              <FaCrown style={{ color: '#ffd700' }} />
              Top Cyber Champions 👑
            </h3>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr', 
              gap: isMobile ? '15px' : '20px',
              marginBottom: isMobile ? '20px' : '30px'
            }}>
              {topThree.map((student, index) => {
                const progressLevel = getProgressLevel(student);
                const LevelIcon = progressLevel.icon;
                
                return (
                  <div key={student.id} style={{
                    textAlign: 'center',
                    padding: isMobile ? '25px 15px' : '30px 20px',
                    background: getRankColor(index).background,
                    color: getRankColor(index).color,
                    borderRadius: isMobile ? '16px' : '20px',
                    position: 'relative',
                    transform: index === 0 && !isMobile ? 'scale(1.08)' : 'scale(1)',
                    zIndex: 3 - index,
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    border: index === 0 ? '3px solid #ffd700' : '2px solid rgba(255,255,255,0.3)'
                  }}>
                    <div style={{
                      width: isMobile ? '50px' : '60px',
                      height: isMobile ? '50px' : '60px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 15px',
                      fontSize: isMobile ? '18px' : '22px',
                      fontWeight: 'bold',
                      border: index === 0 ? '3px solid #ffd700' : '2px solid rgba(255,255,255,0.5)'
                    }}>
                      {getRankIcon(index)}
                    </div>
                    
                    <h4 style={{ 
                      marginBottom: isMobile ? '8px' : '12px', 
                      fontSize: isMobile ? '1.1rem' : '1.3rem', 
                      fontWeight: 'bold',
                      lineHeight: '1.2'
                    }}>
                      {student.firstName} {student.lastName}
                    </h4>
                    
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      gap: '6px',
                      marginBottom: isMobile ? '8px' : '12px',
                      fontSize: isMobile ? '11px' : '13px',
                      fontWeight: '600'
                    }}>
                      <LevelIcon style={{ fontSize: isMobile ? '10px' : '12px' }} />
                      {progressLevel.level}
                    </div>
                    
                    <div style={{ 
                      fontSize: isMobile ? '1.8rem' : '2.2rem', 
                      fontWeight: 'bold', 
                      marginBottom: isMobile ? '8px' : '12px',
                      color: getRankColor(index).color,
                      textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                    }}>
                      {student.totalScore || 0}
                    </div>
                    
                    <div style={{ 
                      fontSize: isMobile ? '12px' : '14px', 
                      opacity: '0.8', 
                      fontWeight: '500',
                      marginBottom: isMobile ? '10px' : '15px'
                    }}>
                      XP Points 💫
                    </div>
                    
                    <div style={{ 
                      fontSize: isMobile ? '11px' : '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      opacity: '0.9'
                    }}>
                      <span>🎯 {student.completedModulesCount || 0}/6 levels cleared</span>
                      <span>🏆 {student.certificatesCount || 0} badges earned</span>
                      <span>📥 {student.materialsDownloaded || 0} power-ups collected</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Leaderboard */}
        <div style={cardStyle}>
          <h3 style={{ 
            color: '#2c3e50', 
            marginBottom: isMobile ? '18px' : '25px',
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '10px' : '12px',
            fontSize: isMobile ? '1.3rem' : '1.5rem'
          }}>
            <FaGamepad /> Player Rankings 🎮
          </h3>
          
          <div style={{ maxHeight: isMobile ? '400px' : '500px', overflowY: 'auto' }}>
            {restOfLeaderboard.map((student, index) => {
              const actualIndex = index + 3;
              const isCurrentUser = student.id === user?.uid;
              const progressLevel = getProgressLevel(student);
              const LevelIcon = progressLevel.icon;
              
              return (
                <div key={student.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: isMobile ? '15px' : '20px',
                  background: isCurrentUser ? 'linear-gradient(45deg, #e3f2fd, #bbdefb)' : 'rgba(255,255,255,0.7)',
                  borderRadius: isMobile ? '12px' : '15px',
                  marginBottom: isMobile ? '10px' : '15px',
                  border: isCurrentUser ? '2px solid #2196f3' : '1px solid rgba(255,255,255,0.5)',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  flexDirection: isMobile ? 'column' : 'row',
                  gap: isMobile ? '12px' : '0',
                  backdropFilter: 'blur(10px)'
                }}>
                  {/* Rank and Basic Info */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: isMobile ? '12px' : '18px',
                    width: isMobile ? '100%' : 'auto'
                  }}>
                    <div style={{
                      width: isMobile ? '40px' : '45px',
                      height: isMobile ? '40px' : '45px',
                      borderRadius: '50%',
                      background: actualIndex < 3 ? getRankColor(actualIndex).background : 'linear-gradient(45deg, #667eea, #764ba2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: actualIndex < 3 ? getRankColor(actualIndex).color : 'white',
                      fontWeight: 'bold',
                      fontSize: isMobile ? '13px' : '15px',
                      flexShrink: 0,
                      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                    }}>
                      {getRankIcon(actualIndex)}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: isMobile ? '8px' : '12px',
                        marginBottom: '6px',
                        flexWrap: 'wrap'
                      }}>
                        <div style={{ 
                          fontWeight: '700', 
                          color: '#2c3e50',
                          fontSize: isMobile ? '14px' : '16px',
                          wordBreak: 'break-word'
                        }}>
                          {student.firstName} {student.lastName}
                        </div>
                        {isCurrentUser && (
                          <span style={{
                            background: 'linear-gradient(45deg, #667eea, #764ba2)',
                            color: 'white',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: isMobile ? '10px' : '12px',
                            fontWeight: '600'
                          }}>
                            👤 That's You!
                          </span>
                        )}
                      </div>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: isMobile ? '6px' : '10px',
                        flexWrap: 'wrap'
                      }}>
                        <span style={{
                          background: progressLevel.color,
                          color: 'white',
                          padding: '4px 8px',
                          borderRadius: '12px',
                          fontSize: isMobile ? '10px' : '11px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          <LevelIcon style={{ fontSize: isMobile ? '8px' : '9px' }} />
                          {progressLevel.level}
                        </span>
                        <div style={{ 
                          fontSize: isMobile ? '12px' : '14px', 
                          color: '#7f8c8d',
                          display: 'flex',
                          alignItems: 'center',
                          gap: isMobile ? '4px' : '8px'
                        }}>
                          <FaSchool style={{ fontSize: isMobile ? '10px' : '12px' }} />
                          {student.school || 'Mystery School 🏫'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats Section */}
                  <div style={{ 
                    display: 'grid',
                    gridTemplateColumns: isMobile ? 'repeat(4, 1fr)' : 'repeat(4, auto)',
                    gap: isMobile ? '10px' : '18px',
                    alignItems: 'center',
                    width: isMobile ? '100%' : 'auto',
                    textAlign: isMobile ? 'center' : 'left'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ 
                        fontSize: isMobile ? '11px' : '13px', 
                        color: '#7f8c8d',
                        marginBottom: '4px'
                      }}>
                        Levels
                      </div>
                      <div style={{ 
                        fontWeight: 'bold', 
                        color: '#2c3e50',
                        fontSize: isMobile ? '12px' : '15px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        justifyContent: 'center'
                      }}>
                        🎯 {student.completedModulesCount || 0}/6
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ 
                        fontSize: isMobile ? '11px' : '13px', 
                        color: '#7f8c8d',
                        marginBottom: '4px'
                      }}>
                        Badges
                      </div>
                      <div style={{ 
                        fontWeight: 'bold', 
                        color: '#2c3e50',
                        fontSize: isMobile ? '12px' : '15px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        justifyContent: 'center'
                      }}>
                        🏆 {student.certificatesCount || 0}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ 
                        fontSize: isMobile ? '11px' : '13px', 
                        color: '#7f8c8d',
                        marginBottom: '4px'
                      }}>
                        Power-ups
                      </div>
                      <div style={{ 
                        fontWeight: 'bold', 
                        color: '#2c3e50',
                        fontSize: isMobile ? '12px' : '15px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        justifyContent: 'center'
                      }}>
                        📥 {student.materialsDownloaded || 0}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ 
                        fontSize: isMobile ? '11px' : '13px', 
                        color: '#7f8c8d',
                        marginBottom: '4px'
                      }}>
                        Progress
                      </div>
                      <div style={{ 
                        fontWeight: 'bold', 
                        color: getScoreColor(student.overallProgress),
                        fontSize: isMobile ? '12px' : '15px'
                      }}>
                        {student.overallProgress}% 🚀
                      </div>
                    </div>
                  </div>

                  {/* Points */}
                  <div style={{ 
                    fontWeight: 'bold', 
                    color: '#2c3e50',
                    background: 'linear-gradient(45deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6))',
                    padding: isMobile ? '8px 12px' : '10px 18px',
                    borderRadius: '25px',
                    fontSize: isMobile ? '13px' : '16px',
                    minWidth: isMobile ? '70px' : '90px',
                    textAlign: 'center',
                    width: isMobile ? '100%' : 'auto',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.3)'
                  }}>
                    {student.totalScore || 0} XP 💫
                  </div>
                </div>
              );
            })}
          </div>

          {filteredLeaderboard.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: isMobile ? '40px 25px' : '50px', 
              color: '#7f8c8d',
              background: 'rgba(255,255,255,0.5)',
              borderRadius: '15px',
              backdropFilter: 'blur(10px)'
            }}>
              <FaGhost style={{ fontSize: isMobile ? '50px' : '60px', marginBottom: '20px', opacity: '0.5' }} />
              <h4 style={{ marginBottom: '15px', color: '#2c3e50', fontSize: isMobile ? '1.2rem' : '1.4rem' }}>No Players Found 👻</h4>
              <p style={{ fontSize: isMobile ? '1rem' : '1.1rem' }}>No one's playing yet or they're all hiding! Be the first to level up! 🎮</p>
            </div>
          )}
        </div>

        {/* Statistics Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: isMobile ? '12px' : '18px' 
        }}>
          {[
            { value: filteredLeaderboard.length, label: 'Active Players', color: '#667eea', emoji: '👥' },
            { value: topScore, label: 'High Score', color: '#27ae60', emoji: '🏆' },
            { value: Math.round(totalCertificates / Math.max(filteredLeaderboard.length, 1)), label: 'Avg Badges', color: '#f39c12', emoji: '🎖️' },
            { value: averageMaterials, label: 'Avg Power-ups', color: '#e74c3c', emoji: '📥' }
          ].map((stat, index) => (
            <div key={index} style={{...cardStyle, textAlign: 'center', padding: isMobile ? '20px 15px' : '25px 20px'}}>
              <div style={{ 
                fontSize: isMobile ? '1.8rem' : '2.2rem', 
                fontWeight: 'bold', 
                color: stat.color, 
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}>
                {stat.emoji} {stat.value}
              </div>
              <div style={{ 
                color: '#7f8c8d', 
                fontSize: isMobile ? '13px' : '15px', 
                fontWeight: '600' 
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Leaderboard;