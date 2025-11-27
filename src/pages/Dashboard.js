/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { 
  FaGraduationCap, 
  FaTrophy, 
  FaCertificate, 
  FaChartLine,
  FaAward,
  FaShieldAlt,
  FaUser,
  FaBook,
  FaDownload,
  FaStar,
  FaFire,
  FaRocket,
  FaCrown,
  FaGamepad,
  FaMedal,
  FaCheckCircle,
  FaExclamationTriangle
} from 'react-icons/fa';

const Dashboard = ({ user }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [materialsDownloaded, setMaterialsDownloaded] = useState(0);
  const navigate = useNavigate();

  // Module configuration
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
      
      console.log('📥 Dashboard - Materials downloaded:', uniqueMaterials.size);
      return uniqueMaterials.size;
    } catch (error) {
      console.error('Error calculating materials downloaded:', error);
      return 0;
    }
  };

  // Calculate completed modules accurately (70%+ score)
  const calculateCompletedModules = (userData) => {
    if (!userData?.quizResults) return 0;
    
    const highScoreResults = userData.quizResults.filter(result => result.score >= 70);
    const uniqueHighScoreModules = [...new Set(highScoreResults.map(result => result.moduleId))];
    
    console.log('🎯 Dashboard - Completed modules calculation:', {
      allResults: userData.quizResults,
      highScoreResults: highScoreResults,
      uniqueModules: uniqueHighScoreModules,
      count: uniqueHighScoreModules.length
    });
    
    return uniqueHighScoreModules.length;
  };

  // Calculate certificates accurately - ONLY for eligible modules
  const calculateCertificates = (userData) => {
    if (!userData) return [];
    
    console.log('🔍 Dashboard - User data certificates:', userData.certificates);
    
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
      
      console.log('✅ Dashboard - Valid certificates from database:', validCertificates.length);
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
    
    console.log('🔄 Dashboard - Calculated certificates:', certificates.length);
    return certificates;
  };

  // Calculate average score accurately
  const calculateAverageScore = (userData) => {
    if (!userData?.quizResults || userData.quizResults.length === 0) return 0;
    
    const scores = userData.quizResults
      .filter(result => result.score)
      .map(result => result.score);
    
    if (scores.length === 0) return 0;
    
    const average = scores.reduce((acc, score) => acc + score, 0) / scores.length;
    console.log('📊 Dashboard - Average score calculation:', { scores, average: Math.round(average) });
    
    return Math.round(average);
  };

  // Calculate total quizzes accurately
  const calculateTotalQuizzes = (userData) => {
    if (!userData) return 0;
    
    // Use quizResults for accurate count
    const quizCount = userData.quizResults ? userData.quizResults.length : 0;
    console.log('📝 Dashboard - Total quizzes:', quizCount);
    
    return quizCount;
  };

  // Calculate overall progress accurately
  const calculateOverallProgress = (userData) => {
    if (!userData) return 0;
    
    const completedModulesCount = calculateCompletedModules(userData);
    const progress = Math.min(Math.round((completedModulesCount / Object.keys(MODULES_CONFIG).length) * 100), 100);
    
    console.log('📈 Dashboard - Overall progress:', { 
      completedModulesCount, 
      totalModules: Object.keys(MODULES_CONFIG).length,
      progress 
    });
    
    return progress;
  };

  // Calculate total score accurately
  const calculateTotalScore = (userData, materialsCount) => {
    if (!userData) return 0;
    
    // Use the actual totalScore from database if available
    if (userData.totalScore !== undefined && userData.totalScore !== null) {
      console.log('⭐ Dashboard - Using database totalScore:', userData.totalScore);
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
    console.log('🏆 Dashboard - Calculated total score:', {
      completedModules: completedModulesCount,
      materialsDownloaded: materialsCount,
      quizResults: quizResults.length,
      certificates: certificates.length,
      totalScore
    });
    
    return totalScore;
  };

  // Get quiz score for a module
  const getModuleQuizScore = (moduleId) => {
    if (!userData?.quizResults) return 0;
    
    const moduleResult = userData.quizResults
      .filter(result => result.moduleId === parseInt(moduleId) || result.moduleId === moduleId.toString())
      .sort((a, b) => (b.timestamp?.toDate?.() || 0) - (a.timestamp?.toDate?.() || 0))[0];
    
    return moduleResult?.score || 0;
  };

  // Check if module is completed (70%+ quiz score)
  const isModuleCompleted = (moduleId) => {
    return getModuleQuizScore(moduleId) >= 70;
  };

  // Get module progress
  const getModuleProgress = (moduleId) => {
    if (!userData) return 0;
    
    // Try to get from moduleProgress first
    if (userData.moduleProgress && userData.moduleProgress[moduleId]) {
      return userData.moduleProgress[moduleId].percentage || 0;
    }
    
    // Fallback: Calculate from completed sections
    const completedSections = userData.completedSections?.[moduleId] || [];
    const totalSections = MODULES_CONFIG[moduleId]?.totalSections || 1;
    const progress = Math.round((completedSections.length / totalSections) * 100);
    
    return progress;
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
            
            console.log('🎯 Dashboard - Final user data:', {
              userData: data,
              materialsDownloaded: materialsCount,
              completedModules: calculateCompletedModules(data),
              certificates: calculateCertificates(data).length,
              totalScore: calculateTotalScore(data, materialsCount),
              quizResults: data.quizResults
            });
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user]);

  if (loading) {
    return (
      <div style={{
        padding: '40px 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{
          background: 'white',
          padding: '50px',
          borderRadius: '20px',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h2 style={{ color: '#2c3e50', marginBottom: '10px' }}>Loading Your Epic Dashboard...</h2>
          <p style={{ color: '#7f8c8d' }}>Preparing your cybersecurity journey! 🚀</p>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{
        padding: '40px 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{
          background: 'white',
          padding: '50px',
          borderRadius: '20px',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          maxWidth: '500px',
          width: '100%'
        }}>
          <FaShieldAlt style={{ fontSize: '70px', color: '#667eea', marginBottom: '20px' }} />
          <h2 style={{ color: '#2c3e50', marginBottom: '15px' }}>Welcome to CyberSafe Lesotho! 🛡️</h2>
          <p style={{ color: '#7f8c8d', marginBottom: '25px', lineHeight: '1.6' }}>
            Join our cybersecurity adventure! Learn to protect your digital world and become a cyber hero.
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => navigate('/login')}
              style={{
                padding: '14px 28px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                boxShadow: '0 6px 20px rgba(102, 126, 234, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.3)';
              }}
            >
              🎮 Login to Play
            </button>
            <button 
              onClick={() => navigate('/register')}
              style={{
                padding: '14px 28px',
                background: 'linear-gradient(135deg, #4ECDC4, #44A08D)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                boxShadow: '0 6px 20px rgba(78, 205, 196, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 8px 25px rgba(78, 205, 196, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 6px 20px rgba(78, 205, 196, 0.3)';
              }}
            >
              🚀 Join Adventure
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate statistics
  const completedModulesCount = calculateCompletedModules(userData);
  const certificatesEarned = calculateCertificates(userData).length;
  const averageScore = calculateAverageScore(userData);
  const totalQuizzes = calculateTotalQuizzes(userData);
  const overallProgress = calculateOverallProgress(userData);
  const totalPoints = calculateTotalScore(userData, materialsDownloaded);

  console.log('🎯 Dashboard - Final statistics:', {
    completedModulesCount,
    certificatesEarned,
    averageScore,
    totalQuizzes,
    overallProgress,
    totalPoints,
    materialsDownloaded
  });

  return (
    <div style={{
      padding: '30px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Welcome Header */}
        <div style={{
          background: 'white',
          padding: '30px',
          borderRadius: '20px',
          marginBottom: '25px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h1 style={{
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '10px',
            fontSize: '2.2rem',
            fontWeight: 'bold'
          }}>
            Welcome back, {userData?.firstName || 'Cyber Hero'}! 🎮
          </h1>
          <p style={{ color: '#7f8c8d', fontSize: '1.1rem', marginBottom: '0' }}>
            Continue your journey to become a cybersecurity legend! ⚡
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '25px'
        }}>
          {/* Overall Progress */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            textAlign: 'center',
            border: '3px solid #FFD93D'
          }}>
            <FaChartLine style={{ fontSize: '40px', color: '#FFD93D', marginBottom: '15px' }} />
            <h3 style={{ color: '#2c3e50', marginBottom: '10px', fontSize: '1.1rem', fontWeight: '600' }}>Overall Progress</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>
              {overallProgress}%
            </div>
            <div style={{
              width: '100%',
              height: '10px',
              background: '#e0e0e0',
              borderRadius: '5px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${overallProgress}%`,
                height: '100%',
                background: 'linear-gradient(135deg, #FFD93D, #FFB347)',
                borderRadius: '5px'
              }}></div>
            </div>
          </div>

          {/* Completed Modules */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            textAlign: 'center',
            border: '3px solid #4ECDC4'
          }}>
            <FaGraduationCap style={{ fontSize: '40px', color: '#4ECDC4', marginBottom: '15px' }} />
            <h3 style={{ color: '#2c3e50', marginBottom: '10px', fontSize: '1.1rem', fontWeight: '600' }}>Modules Completed</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '5px' }}>
              {completedModulesCount}/6
            </div>
            <p style={{ color: '#7f8c8d', fontSize: '0.9rem', margin: '0' }}>
              {completedModulesCount >= 6 ? '🎉 All modules conquered!' : 'Keep going!'}
            </p>
          </div>

          {/* Certificates Earned */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            textAlign: 'center',
            border: '3px solid #FF6B6B'
          }}>
            <FaCertificate style={{ fontSize: '40px', color: '#FF6B6B', marginBottom: '15px' }} />
            <h3 style={{ color: '#2c3e50', marginBottom: '10px', fontSize: '1.1rem', fontWeight: '600' }}>Certificates Earned</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '5px' }}>
              {certificatesEarned}
            </div>
            <p style={{ color: '#7f8c8d', fontSize: '0.9rem', margin: '0' }}>
              {certificatesEarned >= 6 ? '🏆 Legend status!' : 'Earn more certificates!'}
            </p>
          </div>

          {/* Total Points */}
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            textAlign: 'center',
            border: '3px solid #6C5CE7'
          }}>
            <FaTrophy style={{ fontSize: '40px', color: '#6C5CE7', marginBottom: '15px' }} />
            <h3 style={{ color: '#2c3e50', marginBottom: '10px', fontSize: '1.1rem', fontWeight: '600' }}>Total Points</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '5px' }}>
              {totalPoints}
            </div>
            <p style={{ color: '#7f8c8d', fontSize: '0.9rem', margin: '0' }}>
              Your cybersecurity XP! ⭐
            </p>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '25px',
          alignItems: 'start'
        }}>
          
          {/* Modules Progress */}
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{
              color: '#2c3e50',
              marginBottom: '25px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}>
              <FaBook /> Your Learning Journey 📚
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {Object.entries(MODULES_CONFIG).map(([moduleId, module]) => {
                const progress = getModuleProgress(moduleId);
                const quizScore = getModuleQuizScore(moduleId);
                const isCompleted = isModuleCompleted(moduleId);
                const hasCertificate = certificatesEarned > 0 && calculateCertificates(userData).some(cert => 
                  cert.moduleId === parseInt(moduleId) || cert.moduleId === moduleId
                );

                return (
                  <div key={moduleId} style={{
                    padding: '20px',
                    background: '#f8f9fa',
                    borderRadius: '15px',
                    border: `3px solid ${isCompleted ? '#27ae60' : '#e0e0e0'}`,
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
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
                          {module.emoji}
                        </div>
                        <div>
                          <h3 style={{ 
                            color: '#2c3e50', 
                            margin: '0 0 5px 0', 
                            fontSize: '1.1rem',
                            fontWeight: '600'
                          }}>
                            {module.title}
                          </h3>
                          <p style={{ color: '#7f8c8d', margin: '0', fontSize: '0.9rem' }}>
                            {module.totalSections} sections • {isCompleted ? '🎉 Completed!' : 'In Progress'}
                          </p>
                        </div>
                      </div>
                      
                      <div style={{ textAlign: 'right' }}>
                        {quizScore > 0 && (
                          <div style={{
                            background: quizScore >= 70 ? '#27ae60' : '#f39c12',
                            color: 'white',
                            padding: '6px 12px',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            marginBottom: '8px'
                          }}>
                            Quiz: {quizScore}%
                          </div>
                        )}
                        {hasCertificate && (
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

                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Progress</span>
                        <span style={{ fontSize: '0.9rem', color: '#2c3e50', fontWeight: '600' }}>{progress}%</span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '8px',
                        background: '#e0e0e0',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${progress}%`,
                          height: '100%',
                          background: isCompleted ? 
                            'linear-gradient(135deg, #27ae60, #2ecc71)' : 
                            'linear-gradient(135deg, #667eea, #764ba2)',
                          borderRadius: '4px'
                        }}></div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        onClick={() => navigate(`/module/${moduleId}`)}
                        style={{
                          padding: '10px 20px',
                          background: 'linear-gradient(135deg, #667eea, #764ba2)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          flex: 1,
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'scale(1.02)';
                          e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'scale(1)';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        {isCompleted ? '🔁 Review' : '🎮 Continue'}
                      </button>
                      
                      {isCompleted && hasCertificate && (
                        <button
                          onClick={() => navigate(`/certificate/${moduleId}`)}
                          style={{
                            padding: '10px 20px',
                            background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'scale(1.02)';
                            e.target.style.boxShadow = '0 4px 12px rgba(255, 107, 107, 0.3)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'scale(1)';
                            e.target.style.boxShadow = 'none';
                          }}
                        >
                          🏆 View Certificate
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            
            {/* Quick Stats */}
            <div style={{
              background: 'white',
              padding: '25px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{
                color: '#2c3e50',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '1.2rem',
                fontWeight: 'bold'
              }}>
                <FaStar /> Quick Stats ⚡
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Quizzes Taken</span>
                  <span style={{ color: '#2c3e50', fontWeight: '600' }}>{totalQuizzes}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Average Score</span>
                  <span style={{ 
                    color: averageScore >= 70 ? '#27ae60' : averageScore >= 50 ? '#f39c12' : '#e74c3c', 
                    fontWeight: '600' 
                  }}>
                    {averageScore}%
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Materials Downloaded</span>
                  <span style={{ color: '#2c3e50', fontWeight: '600' }}>{materialsDownloaded}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Learning Streak</span>
                  <span style={{ color: '#2c3e50', fontWeight: '600' }}>🔥 3 days</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{
              background: 'white',
              padding: '25px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{
                color: '#2c3e50',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '1.2rem',
                fontWeight: 'bold'
              }}>
                <FaRocket /> Quick Actions 🚀
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button
                  onClick={() => navigate('/profile')}
                  style={{
                    padding: '12px 20px',
                    background: 'linear-gradient(135deg, #4ECDC4, #44A08D)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.02)';
                    e.target.style.boxShadow = '0 4px 12px rgba(78, 205, 196, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <FaUser />
                  View My Profile
                </button>
                
                <button
                  onClick={() => navigate('/leaderboard')}
                  style={{
                    padding: '12px 20px',
                    background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.02)';
                    e.target.style.boxShadow = '0 4px 12px rgba(255, 107, 107, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <FaTrophy />
                  View Leaderboard
                </button>
                
                <button
                  onClick={() => navigate('/materials')}
                  style={{
                    padding: '12px 20px',
                    background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.02)';
                    e.target.style.boxShadow = '0 4px 12px rgba(108, 92, 231, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <FaDownload />
                  Download Materials
                </button>
              </div>
            </div>

            {/* Recent Achievements */}
            <div style={{
              background: 'white',
              padding: '25px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{
                color: '#2c3e50',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '1.2rem',
                fontWeight: 'bold'
              }}>
                <FaAward /> Recent Achievements 🏆
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {certificatesEarned > 0 ? (
                  <div style={{
                    padding: '12px',
                    background: '#E8F5E8',
                    borderRadius: '10px',
                    border: '2px solid #27ae60'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <FaCertificate style={{ color: '#27ae60' }} />
                      <div>
                        <div style={{ color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>
                          {certificatesEarned} Certificate{certificatesEarned !== 1 ? 's' : ''} Earned!
                        </div>
                        <div style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>
                          Keep up the great work! 🎉
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{
                    padding: '12px',
                    background: '#FFF3CD',
                    borderRadius: '10px',
                    border: '2px solid #FFD93D'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <FaExclamationTriangle style={{ color: '#FFD93D' }} />
                      <div>
                        <div style={{ color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>
                          No certificates yet
                        </div>
                        <div style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>
                          Complete 2 modules with 70%+ to earn certificates!
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {completedModulesCount > 0 && (
                  <div style={{
                    padding: '12px',
                    background: '#E3F2FD',
                    borderRadius: '10px',
                    border: '2px solid #2196F3'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <FaCheckCircle style={{ color: '#2196F3' }} />
                      <div>
                        <div style={{ color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>
                          {completedModulesCount} Module{completedModulesCount !== 1 ? 's' : ''} Completed!
                        </div>
                        <div style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>
                          Amazing progress! ⚡
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {materialsDownloaded > 0 && (
                  <div style={{
                    padding: '12px',
                    background: '#F3E5F5',
                    borderRadius: '10px',
                    border: '2px solid #9C27B0'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <FaDownload style={{ color: '#9C27B0' }} />
                      <div>
                        <div style={{ color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>
                          {materialsDownloaded} Material{materialsDownloaded !== 1 ? 's' : ''} Downloaded
                        </div>
                        <div style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>
                          Great learning resources! 📚
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;