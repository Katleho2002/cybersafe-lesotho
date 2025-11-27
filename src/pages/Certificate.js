/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useRef, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../firebase/config';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { 
  FaDownload, 
  FaPrint, 
  FaShare, 
  FaArrowLeft,
  FaLock,
  FaAward,
  FaShieldAlt,
  FaStar,
  FaTrophy,
  FaFire,
  FaRocket,
  FaCrown,
  FaHeart,
  FaGamepad,
  FaGraduationCap
} from 'react-icons/fa';

const Certificate = ({ user }) => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const certificateRef = useRef();
  const [userData, setUserData] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [completedModules, setCompletedModules] = useState(0);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  // 🚨 UPDATED: EPIC Certificate data for each module with accurate descriptions and skills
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

  // 🚨 UPDATED: Calculate completed modules accurately
  const calculateCompletedModules = (userData) => {
    if (!userData?.quizResults) return 0;
    
    const highScoreResults = userData.quizResults.filter(result => result.score >= 70);
    const uniqueHighScoreModules = [...new Set(highScoreResults.map(result => result.moduleId))];
    
    console.log('🎯 Certificate - Completed modules calculation:', {
      allResults: userData.quizResults,
      highScoreResults: highScoreResults,
      uniqueModules: uniqueHighScoreModules,
      count: uniqueHighScoreModules.length
    });
    
    return uniqueHighScoreModules.length;
  };

  useEffect(() => {
    const fetchUserData = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUserData(data);
            
            // Find the quiz result for this module
            const results = data.quizResults || [];
            const moduleResult = results
              .filter(result => result.moduleId === parseInt(moduleId) || result.moduleId === moduleId)
              .sort((a, b) => (b.timestamp?.toDate?.() || 0) - (a.timestamp?.toDate?.() || 0))[0];
            
            setQuizResult(moduleResult);

            // Count modules with 70% or higher scores
            const completedCount = calculateCompletedModules(data);
            setCompletedModules(completedCount);

            // Get current certificates
            const certificates = data.certificates || [];

            // DELETE ALL CERTIFICATES that don't meet requirements
            const validCertificates = certificates.filter(cert => {
              const certQuizResult = results.find(result => 
                result.moduleId === cert.moduleId || result.moduleId === parseInt(cert.moduleId)
              );
              
              // Certificate is valid ONLY if:
              // 1. Has a quiz result with score >= 70 for this specific module
              // 2. User has completed at least 2 different modules with 70%+ scores
              const hasValidQuizForThisModule = certQuizResult && certQuizResult.score >= 70;
              const hasEnoughModulesOverall = completedCount >= 2;
              
              return hasValidQuizForThisModule && hasEnoughModulesOverall;
            });
            
            // Remove invalid certificates from database
            if (validCertificates.length !== certificates.length) {
              console.log('🚨 DELETING INVALID CERTIFICATES:', certificates.length - validCertificates.length);
              await updateDoc(doc(db, 'users', user.uid), {
                certificates: validCertificates
              });
            }

            // Only create new certificate if BOTH requirements are met
            const hasQuizResult = moduleResult && moduleResult.score !== undefined;
            const hasHighScore = hasQuizResult && moduleResult.score >= 70;
            const hasEnoughModules = completedCount >= 2;
            const isEligibleForCertificate = hasHighScore && hasEnoughModules;

            console.log('🎯 Certificate - Eligibility check:', {
              moduleId,
              hasQuizResult,
              hasHighScore,
              completedCount,
              hasEnoughModules,
              isEligibleForCertificate
            });

            if (isEligibleForCertificate) {
              const certificateExists = validCertificates?.some(cert => 
                cert.moduleId === parseInt(moduleId) || cert.moduleId === moduleId
              );
              
              if (!certificateExists) {
                await updateDoc(doc(db, 'users', user.uid), {
                  certificates: arrayUnion({
                    moduleId: parseInt(moduleId),
                    moduleName: certificateData[moduleId]?.title || `Module ${moduleId}`,
                    score: moduleResult.score,
                    date: new Date(),
                    certificateId: `LHS-CS-${moduleId}-${Date.now()}`,
                    issuedAt: new Date().toISOString(),
                    requirementsMet: true
                  })
                });
              }
            }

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
  }, [user, moduleId]);

  // Helper function to get user's full name
  const getUserFullName = () => {
    if (!userData) return 'Digital Superstar';
    
    const firstName = userData.firstName || '';
    const lastName = userData.lastName || '';
    
    if (firstName && lastName) {
      return `${firstName} ${lastName}`;
    } else if (firstName) {
      return firstName;
    } else if (lastName) {
      return lastName;
    } else if (user?.displayName) {
      return user.displayName;
    } else if (user?.email) {
      return user.email.split('@')[0];
    } else {
      return 'Digital Superstar';
    }
  };

  const downloadPDF = async () => {
    setDownloading(true);
    try {
      const element = certificateRef.current;
      const canvas = await html2canvas(element, { 
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`CyberSafe_LEGEND_${getUserFullName().replace(/\s+/g, '_')}_Module_${moduleId}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('😅 Oops! Error generating your epic certificate. Please try again!');
    } finally {
      setDownloading(false);
    }
  };

  const printCertificate = () => {
    const certificateElement = certificateRef.current;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>🎮 Certificate - ${getUserFullName()}</title>
          <style>
            body { margin: 0; padding: 20px; background: white; font-family: 'Poppins', sans-serif; }
            .certificate-container { 
              max-width: 800px; 
              margin: 0 auto; 
              border: 3px solid #FF6B6B;
              padding: 40px;
              text-align: center;
              background: white;
              boxShadow: 0 10px 30px rgba(0,0,0,0.1);
            }
            @media print {
              body { margin: 0; padding: 0; }
              .certificate-container { border: 3px solid #FF6B6B !important; margin: 0 !important; boxShadow: none !important; }
            }
          </style>
        </head>
        <body>
          <div class="certificate-container">
            ${certificateElement.innerHTML}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.onafterprint = () => printWindow.close();
  };

  const shareCertificate = async () => {
    if (navigator.share) {
      try {
        const element = certificateRef.current;
        const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff' });
        
        canvas.toBlob(async (blob) => {
          const file = new File([blob], `cybersecurity-legend-${getUserFullName()}.png`, { type: 'image/png' });
          await navigator.share({
            title: `🎮 My EPIC Cybersecurity Certificate - ${certificateData[moduleId]?.title}`,
            text: `🚀 I just became a ${certificateData[moduleId]?.title} at CyberSafe Lesotho! Check out my digital skills!`,
            files: [file]
          });
        });
      } catch (error) {
        downloadPDF();
      }
    } else {
      downloadPDF();
    }
  };

  const containerStyle = {
    padding: '20px',
    background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Poppins', sans-serif"
  };

  const certificateStyle = {
    background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
    padding: '50px 40px',
    maxWidth: '900px',
    width: '100%',
    textAlign: 'center',
    border: '4px solid #FFD93D',
    borderRadius: '25px',
    position: 'relative',
    marginBottom: '30px',
    fontFamily: "'Poppins', sans-serif",
    boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
    overflow: 'hidden'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ ...certificateStyle, textAlign: 'center', padding: '60px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid #f3f3f3',
            borderTop: `4px solid ${certificateData[moduleId]?.color || '#FF6B6B'}`,
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h3 style={{ color: '#2c3e50', marginBottom: '10px', fontSize: '1.4rem' }}>🎮 Creating Your EPIC Certificate...</h3>
          <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>Getting your digital trophy ready! 🏆</p>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={containerStyle}>
        <div style={{ ...certificateStyle, textAlign: 'center' }}>
          <FaShieldAlt style={{ fontSize: '70px', color: '#FF6B6B', marginBottom: '20px' }} />
          <h2 style={{ color: '#2c3e50', marginBottom: '15px', fontSize: '1.8rem' }}>🔒 Login Required, Superstar!</h2>
          <p style={{ color: '#7f8c8d', marginBottom: '25px', fontSize: '1.1rem' }}>You gotta log in to see your EPIC certificates! 🚀</p>
          <button 
            onClick={() => navigate('/login')}
            style={{
              padding: '14px 35px',
              background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '18px',
              fontWeight: 'bold',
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
            🎮 Go to Login
          </button>
        </div>
      </div>
    );
  }

  // 🚨 UPDATED: STRICT Certificate eligibility check
  const hasQuizResult = quizResult && quizResult.score !== undefined;
  const hasHighScore = hasQuizResult && quizResult.score >= 70;
  const hasEnoughModules = completedModules >= 2;
  const isEligibleForCertificate = hasHighScore && hasEnoughModules;
  
  const currentCert = certificateData[moduleId];

  // CERTIFICATE LOCKED - Show this if requirements NOT met
  if (!isEligibleForCertificate) {
    return (
      <div style={containerStyle}>
        <div style={{ ...certificateStyle, textAlign: 'center' }}>
          <FaLock style={{ fontSize: '70px', color: '#FF6B6B', marginBottom: '20px' }} />
          <h2 style={{ color: '#2c3e50', marginBottom: '15px', fontSize: '1.8rem' }}>🔒 Certificate Locked, Champion!</h2>
          <p style={{ color: '#7f8c8d', marginBottom: '20px', lineHeight: '1.5', fontSize: '1.1rem' }}>
            {!hasQuizResult ? (
              <>🎯 You haven't conquered this module's quiz yet!</>
            ) : !hasHighScore ? (
              <>📊 You scored {quizResult.score}% - need 70%+ to become a legend! 💪</>
            ) : !hasEnoughModules ? (
              <>⭐ You need {2 - completedModules} more module(s) with 70%+ scores to unlock EPIC status!</>
            ) : (
              '🎮 Certificate requirements not met yet!'
            )}
          </p>
          <p style={{ fontWeight: 'bold', marginBottom: '25px', color: '#2c3e50', fontSize: '1.1rem' }}>
            🏆 Your Progress: {completedModules}/2 modules with 70%+ scores
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => navigate(`/module/${moduleId}`)}
              style={{
                padding: '14px 28px',
                background: 'linear-gradient(135deg, #4ECDC4, #44A08D)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                boxShadow: '0 6px 20px rgba(78,205,196,0.3)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 8px 25px rgba(78,205,196,0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 6px 20px rgba(78,205,196,0.3)';
              }}
            >
              <FaGamepad />
              {hasQuizResult ? '🔄 Retake Quiz' : '🎮 Take Quiz'}
            </button>
            <button 
              onClick={() => navigate('/modules')}
              style={{
                padding: '14px 28px',
                background: 'linear-gradient(135deg, #95a5a6, #7f8c8d)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                boxShadow: '0 6px 20px rgba(149,165,166,0.3)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 8px 25px rgba(149,165,166,0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 6px 20px rgba(149,165,166,0.3)';
              }}
            >
              <FaArrowLeft />
              Back to Modules
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Only show certificate if BOTH requirements are met
  const certificateId = `LHS-CS-${moduleId}-${quizResult.timestamp?.toDate?.()?.getTime() || Date.now()}`;
  const issueDate = quizResult.timestamp?.toDate ? quizResult.timestamp.toDate() : new Date();

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: '900px', width: '100%' }}>
        {/* EPIC Action Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: '15px', 
          justifyContent: 'center', 
          marginBottom: '30px', 
          flexWrap: 'wrap' 
        }}>
          <button 
            onClick={downloadPDF} 
            disabled={downloading}
            style={{
              padding: '14px 28px',
              background: 'linear-gradient(135deg, #27ae60, #229954)',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: downloading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontWeight: 'bold',
              fontSize: '16px',
              boxShadow: '0 6px 20px rgba(39, 174, 96, 0.3)',
              transition: 'all 0.3s ease',
              opacity: downloading ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
              if (!downloading) {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 8px 25px rgba(39, 174, 96, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!downloading) {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 6px 20px rgba(39, 174, 96, 0.3)';
              }
            }}
          >
            <FaDownload /> {downloading ? '🎨 Creating Magic...' : '📥 Download PDF'}
          </button>
          <button 
            onClick={printCertificate}
            style={{
              padding: '14px 28px',
              background: 'linear-gradient(135deg, #3498db, #2980b9)',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontWeight: 'bold',
              fontSize: '16px',
              boxShadow: '0 6px 20px rgba(52, 152, 219, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 8px 25px rgba(52, 152, 219, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 6px 20px rgba(52, 152, 219, 0.3)';
            }}
          >
            <FaPrint /> 🖨️ Print
          </button>
          <button 
            onClick={() => navigate('/profile')}
            style={{
              padding: '14px 28px',
              background: 'linear-gradient(135deg, #95a5a6, #7f8c8d)',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontWeight: 'bold',
              fontSize: '16px',
              boxShadow: '0 6px 20px rgba(149, 165, 166, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 8px 25px rgba(149, 165, 166, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 6px 20px rgba(149, 165, 166, 0.3)';
            }}
          >
            <FaArrowLeft /> 🏠 Back to Profile
          </button>
        </div>

        {/* EPIC CERTIFICATE DESIGN */}
        <div ref={certificateRef} style={certificateStyle}>
          {/* Awesome Top Border */}
          <div style={{
            position: 'absolute',
            top: '0',
            left: '0',
            right: '0',
            height: '10px',
            background: currentCert?.gradient || 'linear-gradient(135deg, #FF6B6B, #4ECDC4)',
            borderTopLeftRadius: '21px',
            borderTopRightRadius: '21px'
          }}></div>
          
          {/* EPIC Header with Icons */}
          <div style={{ marginBottom: '30px', position: 'relative' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <FaTrophy style={{ 
                fontSize: '50px', 
                color: currentCert?.color || '#FF6B6B',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
              }} />
              <h1 style={{ 
                color: '#2c3e50', 
                fontSize: '36px', 
                margin: '0', 
                fontWeight: '900',
                textTransform: 'uppercase',
                letterSpacing: '3px',
                background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                DIGITAL SUPERSTAR
              </h1>
              <FaCrown style={{ 
                fontSize: '50px', 
                color: currentCert?.color || '#FF6B6B',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
              }} />
            </div>
            <div style={{ 
              color: currentCert?.color || '#FF6B6B', 
              fontSize: '24px', 
              borderBottom: `4px solid ${currentCert?.color || '#FF6B6B'}`, 
              paddingBottom: '20px',
              fontWeight: '700',
              letterSpacing: '2px',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              🏆 Certificate of EPIC Achievement 🏆
            </div>
          </div>

          {/* Awesome Achievement Text */}
          <div style={{ marginBottom: '30px' }}>
            <p style={{ 
              color: '#7f8c8d', 
              fontSize: '18px', 
              marginBottom: '25px',
              fontStyle: 'italic',
              fontWeight: '600'
            }}>
              🎉 This legendary certificate proves that
            </p>
            
            <h2 style={{ 
              color: currentCert?.color || '#FF6B6B', 
              fontSize: '32px', 
              margin: '0 0 30px 0', 
              fontWeight: '900',
              textDecoration: 'underline',
              textShadow: '0 4px 8px rgba(0,0,0,0.15)',
              background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              padding: '10px 20px',
              border: `3px solid ${currentCert?.color || '#FF6B6B'}`,
              borderRadius: '15px',
              display: 'inline-block'
            }}>
              {getUserFullName()}
            </h2>
            
            <p style={{ 
              color: '#5d6d7e', 
              fontSize: '18px', 
              lineHeight: '1.6', 
              margin: '0 auto 30px auto',
              maxWidth: '700px',
              fontWeight: '600'
            }}>
              {currentCert.description}
            </p>
          </div>

          {/* Cool Separator */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            margin: '35px 0',
            gap: '15px'
          }}>
            <div style={{ 
              flex: 1, 
              height: '3px', 
              background: `linear-gradient(90deg, transparent, ${currentCert?.color || '#FF6B6B'})` 
            }}></div>
            <FaFire style={{ color: currentCert?.color || '#FF6B6B', fontSize: '25px' }} />
            <div style={{ 
              flex: 1, 
              height: '3px', 
              background: `linear-gradient(90deg, ${currentCert?.color || '#FF6B6B'}, transparent)` 
            }}></div>
          </div>

          {/* Module EPIC Details */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              color: currentCert?.color || '#FF6B6B', 
              fontSize: '26px', 
              margin: '0 0 30px 0',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              {currentCert.emoji} {currentCert.title}
            </h3>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '30px',
              marginBottom: '30px',
              alignItems: 'center'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '32px', 
                  fontWeight: '900', 
                  color: currentCert?.color || '#FF6B6B',
                  textShadow: '0 4px 8px rgba(0,0,0,0.15)',
                  background: 'rgba(0,0,0,0.03)',
                  padding: '15px',
                  borderRadius: '15px',
                  border: `3px solid ${currentCert?.color || '#FF6B6B'}`
                }}>
                  {quizResult.score}% 🎯
                </div>
                <div style={{ color: '#7f8c8d', fontSize: '16px', fontWeight: '700', marginTop: '10px' }}>Final Score</div>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: '800', 
                  color: currentCert?.color || '#FF6B6B',
                  padding: '12px 20px',
                  background: 'rgba(0,0,0,0.03)',
                  borderRadius: '15px',
                  border: `3px solid ${currentCert?.color || '#FF6B6B'}`
                }}>
                  {issueDate.toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
                <div style={{ color: '#7f8c8d', fontSize: '16px', fontWeight: '700', marginTop: '10px' }}>🎉 Date Earned</div>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: '14px', 
                  fontWeight: '800', 
                  color: currentCert?.color || '#FF6B6B',
                  fontFamily: 'monospace',
                  padding: '12px 15px',
                  background: 'rgba(0,0,0,0.03)',
                  borderRadius: '12px',
                  border: `3px solid ${currentCert?.color || '#FF6B6B'}`
                }}>
                  {certificateId}
                </div>
                <div style={{ color: '#7f8c8d', fontSize: '16px', fontWeight: '700', marginTop: '10px' }}>🔑 Certificate ID</div>
              </div>
            </div>
          </div>

          {/* EPIC Skills Section */}
          <div style={{ marginBottom: '40px' }}>
            <h4 style={{ 
              color: currentCert?.color || '#FF6B6B', 
              margin: '0 0 25px 0', 
              fontSize: '22px',
              fontWeight: '800',
              textTransform: 'uppercase',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              💪 SUPER SKILLS UNLOCKED:
            </h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '15px',
              maxWidth: '600px',
              margin: '0 auto',
              fontSize: '16px'
            }}>
              {currentCert.skills.map((skill, index) => (
                <div key={index} style={{ 
                  textAlign: 'left', 
                  padding: '12px 18px',
                  background: 'rgba(0,0,0,0.03)',
                  borderRadius: '12px',
                  borderLeft: `5px solid ${currentCert?.color || '#FF6B6B'}`,
                  fontWeight: '600',
                  color: '#2c3e50',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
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
                  <FaAward style={{ color: currentCert?.color || '#FF6B6B', fontSize: '16px' }} />
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* EPIC Footer Signatures */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '35px',
            marginTop: '45px',
            paddingTop: '35px',
            borderTop: `3px solid ${currentCert?.color || '#FF6B6B'}`
          }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ 
                borderBottom: `3px solid ${currentCert?.color || '#FF6B6B'}`, 
                paddingBottom: '8px',
                marginBottom: '12px',
                fontWeight: '900', 
                color: currentCert?.color || '#FF6B6B', 
                fontSize: '16px' 
              }}>
                🎮 Mr T.Motholo
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px', lineHeight: '1.4', fontWeight: '600' }}>
                Cybersecurity Sensei<br />
                Lesotho High School
              </div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                borderBottom: `3px solid ${currentCert?.color || '#FF6B6B'}`, 
                paddingBottom: '8px',
                marginBottom: '12px',
                fontWeight: '900', 
                color: currentCert?.color || '#FF6B6B', 
                fontSize: '16px' 
              }}>
                🚀 CyberSafe Lesotho
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px', lineHeight: '1.4', fontWeight: '600' }}>
                Official Digital Dojo
              </div>
            </div>
            
            <div style={{ textAlign: 'right' }}>
              <div style={{ 
                borderBottom: `3px solid ${currentCert?.color || '#FF6B6B'}`, 
                paddingBottom: '8px',
                marginBottom: '12px',
                fontWeight: '900', 
                color: currentCert?.color || '#FF6B6B', 
                fontSize: '16px' 
              }}>
                👑 Miss M.Ramothamo
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px', lineHeight: '1.4', fontWeight: '600' }}>
                School Principal<br />
                Lesotho High School
              </div>
            </div>
          </div>

          {/* EPIC Watermark */}
          <div style={{
            position: 'absolute',
            bottom: '25px',
            right: '25px',
            color: 'rgba(0,0,0,0.03)',
            fontSize: '70px',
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
            top: '50px',
            left: '30px',
            fontSize: '40px',
            animation: 'float 3s ease-in-out infinite',
            userSelect: 'none',
            pointerEvents: 'none'
          }}>
            ⭐
          </div>
          <div style={{
            position: 'absolute',
            top: '120px',
            right: '40px',
            fontSize: '35px',
            animation: 'float 4s ease-in-out infinite 0.5s',
            userSelect: 'none',
            pointerEvents: 'none'
          }}>
            🎯
          </div>
          <div style={{
            position: 'absolute',
            bottom: '80px',
            left: '40px',
            fontSize: '30px',
            animation: 'float 3.5s ease-in-out infinite 1s',
            userSelect: 'none',
            pointerEvents: 'none'
          }}>
            💪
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
    </div>
  );
};

export default Certificate;