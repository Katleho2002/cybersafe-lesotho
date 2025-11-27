import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { 
  FaArrowLeft, 
  FaCheck, 
  FaTimes, 
  FaChartLine,
  FaClock,
  FaTrophy,
  FaRedo
} from 'react-icons/fa';

const Results = ({ user }) => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizResult = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            // Find the most recent quiz result for this module
            const results = data.quizResults || [];
            const moduleResult = results
              .filter(result => result.moduleId === parseInt(moduleId))
              .sort((a, b) => b.timestamp?.toDate() - a.timestamp?.toDate())[0];
            
            setQuizResult(moduleResult);
          }
        } catch (error) {
          console.error('Error fetching quiz result:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchQuizResult();
  }, [user, moduleId]);

  const getModuleName = (id) => {
    const modules = {
      1: "Introduction to Cybersecurity",
      2: "Password Security & Management", 
      3: "Phishing Awareness & Email Security",
      4: "Social Media Safety & Privacy",
      5: "Cyberbullying Prevention & Response",
      6: "Mobile Device Security"
    };
    return modules[id] || `Module ${id}`;
  };

  const getScoreMessage = (score) => {
    if (score >= 90) return { message: 'Excellent! 🎉', color: '#27ae60' };
    if (score >= 80) return { message: 'Very Good! 👍', color: '#2ecc71' };
    if (score >= 70) return { message: 'Good Job! 👏', color: '#3498db' };
    if (score >= 60) return { message: 'Not Bad! 💪', color: '#f39c12' };
    if (score >= 50) return { message: 'Needs Improvement 📚', color: '#e67e22' };
    return { message: 'Keep Practicing! 🔄', color: '#e74c3c' };
  };

  const containerStyle = {
    padding: '40px 20px',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    minHeight: 'calc(100vh - 80px)'
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    marginBottom: '25px'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ ...cardStyle, textAlign: 'center', padding: '60px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h3>Loading Results...</h3>
        </div>
      </div>
    );
  }

  if (!quizResult) {
    return (
      <div style={containerStyle}>
        <div style={{ ...cardStyle, textAlign: 'center' }}>
          <h2>No Quiz Results Found</h2>
          <p style={{ color: '#7f8c8d', marginBottom: '25px' }}>
            You haven't taken the quiz for this module yet.
          </p>
          <button
            onClick={() => navigate(`/module/${moduleId}/quiz`)}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Take Quiz Now
          </button>
        </div>
      </div>
    );
  }

  const scoreMessage = getScoreMessage(quizResult.score);
  const passed = quizResult.score >= 70;

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <button 
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: 'none',
            color: '#667eea',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '20px',
            fontWeight: '500'
          }}
        >
          <FaArrowLeft /> Back
        </button>

        {/* Results Summary */}
        <div style={cardStyle}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: passed ? '#27ae60' : '#e74c3c',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
              color: 'white',
              fontSize: '30px'
            }}>
              {passed ? <FaCheck /> : <FaTimes />}
            </div>
            <h1 style={{ color: '#2c3e50', marginBottom: '10px' }}>
              {getModuleName(moduleId)} Results
            </h1>
            <p style={{ color: '#7f8c8d' }}>
              Quiz completed on {quizResult.timestamp?.toDate().toLocaleDateString()}
            </p>
          </div>

          {/* Score Card */}
          <div style={{
            background: passed ? '#d4edda' : '#f8d7da',
            border: `3px solid ${passed ? '#27ae60' : '#e74c3c'}`,
            padding: '25px',
            borderRadius: '12px',
            marginBottom: '25px',
            textAlign: 'center'
          }}>
            <div style={{ 
              fontSize: '3rem', 
              fontWeight: 'bold', 
              color: passed ? '#27ae60' : '#e74c3c',
              marginBottom: '10px'
            }}>
              {quizResult.score}%
            </div>
            <div style={{ 
              color: passed ? '#27ae60' : '#e74c3c', 
              fontWeight: '600',
              fontSize: '1.2rem',
              marginBottom: '15px'
            }}>
              {scoreMessage.message}
            </div>
            <div style={{ color: passed ? '#155724' : '#721c24' }}>
              {quizResult.correctAnswers} out of {quizResult.totalQuestions} correct
              {passed && (
                <span style={{ 
                  background: '#28a745',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '15px',
                  fontSize: '14px',
                  marginLeft: '10px',
                  fontWeight: '500'
                }}>
                  PASSED
                </span>
              )}
            </div>
          </div>

          {/* Stats Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
            gap: '15px',
            marginBottom: '25px'
          }}>
            <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '10px' }}>
              <FaChartLine style={{ fontSize: '24px', color: '#667eea', marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2c3e50' }}>
                {quizResult.score}%
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px' }}>Final Score</div>
            </div>
            <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '10px' }}>
              <FaCheck style={{ fontSize: '24px', color: '#27ae60', marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2c3e50' }}>
                {quizResult.correctAnswers}/{quizResult.totalQuestions}
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px' }}>Correct Answers</div>
            </div>
            <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '10px' }}>
              <FaClock style={{ fontSize: '24px', color: '#f39c12', marginBottom: '8px' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2c3e50' }}>
                {Math.floor(quizResult.timeSpent / 60)}:{(quizResult.timeSpent % 60).toString().padStart(2, '0')}
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px' }}>Time Spent</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/modules')}
              style={{
                padding: '12px 24px',
                background: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <FaArrowLeft />
              Back to Modules
            </button>

            {passed ? (
              <button
                onClick={() => navigate(`/certificate/${moduleId}`)}
                style={{
                  padding: '12px 24px',
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FaTrophy />
                View Certificate
              </button>
            ) : (
              <button
                onClick={() => navigate(`/module/${moduleId}/quiz`)}
                style={{
                  padding: '12px 24px',
                  background: 'linear-gradient(45deg, #e74c3c, #e67e22)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FaRedo />
                Retry Quiz
              </button>
            )}
          </div>
        </div>

        {/* Detailed Question Review */}
        {quizResult.answeredQuestions && quizResult.answeredQuestions.length > 0 && (
          <div style={cardStyle}>
            <h2 style={{ color: '#2c3e50', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaChartLine />
              Detailed Review
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {quizResult.answeredQuestions.map((item, index) => (
                <div key={index} style={{
                  padding: '20px',
                  background: item.isCorrect ? '#e8f5e8' : '#f8d7da',
                  borderRadius: '10px',
                  borderLeft: `4px solid ${item.isCorrect ? '#27ae60' : '#e74c3c'}`
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                    <div style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: item.isCorrect ? '#27ae60' : '#e74c3c',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      flexShrink: 0
                    }}>
                      {item.isCorrect ? <FaCheck /> : <FaTimes />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ color: '#2c3e50', marginBottom: '10px', fontSize: '1rem' }}>
                        {item.question}
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '500' }}>Your answer:</span>
                          <span style={{ 
                            color: item.isCorrect ? '#27ae60' : '#e74c3c',
                            fontWeight: '500'
                          }}>
                            {item.selectedAnswer}
                          </span>
                        </div>
                        {!item.isCorrect && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '500' }}>Correct answer:</span>
                            <span style={{ color: '#27ae60', fontWeight: '500' }}>
                              {item.correctAnswer}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance Insights */}
        <div style={cardStyle}>
          <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>Performance Insights</h2>
          
          <div style={{ display: 'grid', gap: '15px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span style={{ color: '#7f8c8d' }}>Accuracy Rate</span>
                <span style={{ fontWeight: '500', color: '#2c3e50' }}>{quizResult.score}%</span>
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                background: '#e0e0e0',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${quizResult.score}%`,
                  height: '100%',
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  borderRadius: '4px'
                }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span style={{ color: '#7f8c8d' }}>Completion Time</span>
                <span style={{ fontWeight: '500', color: '#2c3e50' }}>
                  {Math.floor(quizResult.timeSpent / 60)}m {quizResult.timeSpent % 60}s
                </span>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span style={{ color: '#7f8c8d' }}>Questions Attempted</span>
                <span style={{ fontWeight: '500', color: '#2c3e50' }}>
                  {quizResult.totalQuestions} / {quizResult.totalQuestions}
                </span>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div style={{ 
            marginTop: '25px',
            padding: '20px',
            background: '#e3f2fd',
            borderRadius: '10px',
            borderLeft: '4px solid #2196f3'
          }}>
            <h4 style={{ color: '#1976d2', marginBottom: '10px' }}>Recommendations</h4>
            {passed ? (
              <p style={{ color: '#2c3e50', margin: 0, lineHeight: '1.5' }}>
                Great work! You've demonstrated solid understanding of {getModuleName(moduleId).toLowerCase()}. 
                Consider moving on to the next module to continue building your cybersecurity knowledge.
              </p>
            ) : (
              <p style={{ color: '#2c3e50', margin: 0, lineHeight: '1.5' }}>
                Review the learning materials for {getModuleName(moduleId).toLowerCase()} and focus on the areas where you had difficulty. 
                Practice makes perfect - consider retaking the quiz after additional study.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;