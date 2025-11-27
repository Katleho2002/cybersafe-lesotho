/* eslint-disable no-unused-vars */
// Import necessary React and Firebase modules
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, updateDoc, getDoc, collection, addDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import {
  FaArrowLeft,
  FaDownload,
  FaBook,
  FaCheck,
  FaClock,
  FaFilePdf,
  FaExternalLinkAlt,
  FaChevronLeft,
  FaChevronRight,
  FaFlag,
  FaGamepad,
  FaMusic,
  FaTiktok,
  FaInstagram,
  FaWhatsapp,
  FaSnapchat,
  FaLaugh,
  FaStar,
  FaRocket,
  FaHeart,
  FaGrinStars,
  FaMagic,
  FaPalette,
  FaMobile,
  FaShieldAlt
} from 'react-icons/fa';

// Main LearningMaterial component
const LearningMaterial = ({ user }) => {
  // Get moduleId from URL parameters
  const { moduleId } = useParams();
  // Navigation hook for redirecting
  const navigate = useNavigate();
  // State to track current section
  const [currentSection, setCurrentSection] = useState(0);
  // State to track completed sections
  const [completedSections, setCompletedSections] = useState([]);
  // State to store user progress data
  const [userProgress, setUserProgress] = useState(null);
  // State for quiz answers
  const [quizAnswers, setQuizAnswers] = useState({});
  // State for scenario answers
  const [scenarioAnswers, setScenarioAnswers] = useState({});
  // State for practical exercise
  const [practicalExercise, setPracticalExercise] = useState({});
  // State for loading
  const [loading, setLoading] = useState(false);
  
  // Comprehensive cybersecurity learning materials for all 6 modules - FULLY TRANSFORMED TO TEEN STYLE
  const moduleContent = {
    // MODULE 1: Introduction to Cybersecurity
    1: {
      title: "🛡️ Digital Safety 101 - Protect Your Online World!",
      description: "Level up your digital safety skills and become a cyber superhero! 🦸‍♂️",
      totalSections: 7,
      sections: [
        {
          id: 1,
          title: "What's This Cyber Stuff Anyway? 🤔",
          type: "text",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Welcome to Digital Safety! 🌟</h2>
              <p>Hey there! Ready to become a digital ninja? Cybersecurity is like having superpowers to protect your online life from the bad guys! 🦸‍♀️</p>
             
              <div class="info-box">
                <h3>🎯 Why This Matters FOR YOU</h3>
                <p>As a student in Lesotho, your digital life is EVERYTHING! We're talking about protecting:</p>
                <ul>
                  <li>💬 Your TikTok, Instagram, WhatsApp stories and DMs</li>
                  <li>🎮 Your gaming accounts and progress</li>
                  <li>📸 Your photos and private memories</li>
                  <li>📚 School projects and assignments</li>
                  <li>🎵 Your Spotify playlists and music taste</li>
                </ul>
              </div>

              <h3>Cyber Vocab You Gotta Know! 📚</h3>
              <div class="terms-grid">
                <div class="term-card">
                  <h4>🦠 Malware - The Digital Germs</h4>
                  <p>Like getting sick, but for your phone! Viruses, worms - icky stuff that messes with your devices.</p>
                </div>
                <div class="term-card">
                  <h4>🎣 Phishing - Fake Friend Requests</h4>
                  <p>When scammers pretend to be your fave apps to steal your login deets. SO ANNOYING! 😤</p>
                </div>
                <div class="term-card">
                  <h4>🔐 Encryption - Secret Codes</h4>
                  <p>Turning your messages into secret spy codes so only your real friends can read them! 🕵️‍♀️</p>
                </div>
                <div class="term-card">
                  <h4>🛡️ Firewall - Digital Bodyguard</h4>
                  <p>Like a bouncer for your phone, keeping the sketchy stuff out of your digital party! 🎉</p>
                </div>
              </div>

              <h3>Real Life Story: Thabo's Close Call 📱</h3>
              <div class="case-study">
                <p><strong>What happened:</strong> Thabo got a WhatsApp saying "YOU WON A FREE IPHONE 15! 🎁 Click here to claim!"</p>
                <p><strong>The TRUTH:</strong> Total scam! The link was fake and wanted to steal his info.</p>
                <p><strong>Why Thabo was SMART:</strong></p>
                <ul>
                  <li>🤔 He never entered any competition</li>
                  <li>🔍 The message had weird spelling mistakes</li>
                  <li>🚩 The website looked sketchy AF</li>
                  <li>📵 It asked for WAY too much personal info</li>
                </ul>
                <p><strong>Thabo's WIN:</strong> He deleted that sketchy message and told his ICT teacher! 🏆</p>
              </div>

              <h3>Daily Digital Life Hacks 💫</h3>
              <div class="daily-tips">
                <div class="tip">
                  <h4>📚 School Work Protection</h4>
                  <p>ALWAYS save your assignments in 3 places: phone, USB, cloud. Don't let one device failure ruin your weekend! 😅</p>
                </div>
                <div class="tip">
                  <h4>💬 Social Media Smarts</h4>
                  <p>Think: "Would I want my future boss/crush/parents to see this?" Once it's online, it's basically forever! ⏳</p>
                </div>
                <div class="tip">
                  <h4>📱 Phone Security</h4>
                  <p>Use cool patterns or face ID! Enable "find my phone" - lifesaver when you lose it between couch cushions! 🛋️</p>
                </div>
              </div>

              <div class="fun-fact">
                <h4>🎉 DID YOU KNOW?</h4>
                <p>Over 60% of teenagers have received suspicious messages! You're NOT alone in this digital adventure! 🌈</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Digital Safety Cheat Sheet.pdf',
              content: 'Ultimate guide to staying safe online with memes and pro tips!',
              downloadUrl: '#'
            },
            {
              type: 'link',
              name: 'Cool Safety Memes & Tips 📱',
              content: 'Awesome memes and reels about digital safety',
              url: 'https://www.example.com'
            }
          ]
        },
        {
          id: 2,
          title: "Spot the Digital Bad Guys 👀",
          type: "text",
          duration: "10 min",
          content: `
            <div class="learning-content">
              <h2>Meet the Digital Troublemakers! 🎭</h2>
             
              <div class="info-box">
                <h3>🚨 Watch Out For These!</h3>
                <p>Digital bad guys are everywhere, but you can spot them if you know what to look for! Let's play detective! 🕵️‍♂️</p>
              </div>

              <h3>Digital Germs & Viruses 🦠</h3>
              <div class="threat-category">
                <h4>🦠 Viruses - The Digital Flu</h4>
                <p><strong>How they spread:</strong> Through sus downloads, email attachments, or infected USB drives</p>
                <p><strong>Real example:</strong> That "FREE FORTNITE SKINS" download that actually gives your phone a virus</p>
                <p><strong>Protection:</strong> Use antivirus apps and don't click random downloads!</p>
              </div>

              <div class="threat-category">
                <h4>🐴 Trojan Horses - Sneaky Fakes</h4>
                <p><strong>What they are:</strong> Apps that look cool but are actually malware in disguise</p>
                <p><strong>Real example:</strong> A "homework helper" app that secretly steals your passwords</p>
                <p><strong>Protection:</strong> Only download from official app stores!</p>
              </div>

              <h3>Social Media Scams 🎣</h3>
              <div class="threat-category">
                <h4>📱 Fake Giveaways</h4>
                <p><strong>How it works:</strong> "WIN A FREE PS5!" posts that want your personal info</p>
                <p><strong>Lesotho example:</strong> Those "free smartphone" Facebook posts from random pages</p>
                <p><strong>Red flags:</strong> Too good to be true, urgent language, weird links</p>
              </div>

              <h3>WiFi Wooms 😱</h3>
              <div class="threat-category">
                <h4>📡 Public WiFi Risks</h4>
                <p><strong>The danger:</strong> Hackers can snoop on your data at cafes or malls</p>
                <p><strong>Risk:</strong> They can see your passwords, DMs, everything! 😳</p>
                <p><strong>Protection:</strong> Use mobile data for important stuff, avoid public WiFi for banking</p>
              </div>

              <h3>Game Time: Spot the Scam! 🎮</h3>
              <div class="exercise">
                <h4>Can You Find the Fakes? 🔍</h4>
               
                <div class="scenario">
                  <p><strong>Scenario 1:</strong> You get an email from "Vodacom Lesotho" saying your account will be SUSPENDED unless you click a link NOW! The email has spelling mistakes.</p>
                  <p><strong>Is this sus? 🤔</strong> ✅ YES - This is phishing!</p>
                  <p><strong>Why:</strong> Real companies don't threaten you, and spelling mistakes = BIG red flag! 🚩</p>
                </div>

                <div class="scenario">
                  <p><strong>Scenario 2:</strong> Your BFF sends a WhatsApp with a "hilarious meme" link but the message seems... off.</p>
                  <p><strong>Is this sus? 🤔</strong> ✅ YES - Their account might be hacked!</p>
                  <p><strong>Why:</strong> Hackers love taking over accounts to send malware to friends</p>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 PRO TIP:</h4>
                <p>If something feels weird or too good to be true, it probably is! Trust your gut feeling! 🙏</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Scam Spotter Guide.pdf',
              content: 'Learn to spot scams with fun examples and memes!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 3,
          title: "Your Digital Superpowers! 💪",
          type: "text",
          duration: "9 min",
          content: `
            <div class="learning-content">
              <h2>Unlock Your Digital Superpowers! 🦸‍♀️</h2>
              <p>Time to level up! These three superpowers will make you UNSTOPPABLE online! 🚀</p>
             
              <div class="principle-grid">
                <div class="principle-card">
                  <div class="principle-icon">🤫</div>
                  <h3>Secret Keeper Mode</h3>
                  <p>Keep your private stuff PRIVATE! Like having a diary with a super lock! 🔒</p>
                  <h4>How to use it IRL:</h4>
                  <ul>
                    <li>🔐 Never share passwords with friends (even BFFs!)</li>
                    <li>🤐 Use private messages for sensitive chats</li>
                    <li>👀 Be aware of who's looking at your screen</li>
                    <li>📁 Lock important files with passwords</li>
                  </ul>
                  <div class="lesotho-example">
                    <h5>🇱🇸 Real Lesotho Life:</h5>
                    <p>When using school computers, ALWAYS log out completely! Don't let the next person see your stuff! 🎒</p>
                  </div>
                </div>
                
                <div class="principle-card">
                  <div class="principle-icon">✅</div>
                  <h3>Truth Detector</h3>
                  <p>Make sure your info stays REAL and doesn't get messed with! Like having a lie detector for your files! 🎯</p>
                  <h4>How to use it IRL:</h4>
                  <ul>
                    <li>📝 Check that assignments haven't been edited</li>
                    <li>🔍 Verify info before sharing or using it</li>
                    <li>✍️ Use digital signatures for important stuff</li>
                    <li>💾 Keep backup copies of original files</li>
                  </ul>
                  <div class="lesotho-example">
                    <h5>🇱🇸 Real Lesotho Life:</h5>
                    <p>When researching for projects, use legit sources like government sites (.gov.ls) instead of random blogs! 📚</p>
                  </div>
                </div>
                
                <div class="principle-card">
                  <div class="principle-icon">⚡</div>
                  <h3>Always Available Mode</h3>
                  <p>Make sure your stuff is there when you NEED it! No more "my phone died" excuses! 🔋</p>
                  <h4>How to use it IRL:</h4>
                  <ul>
                    <li>🔌 Keep devices charged and updated</li>
                    <li>💾 Backup important files regularly</li>
                    <li>🔑 Have multiple ways to access accounts</li>
                    <li>📱 Report tech issues quickly</li>
                  </ul>
                  <div class="lesotho-example">
                    <h5>🇱🇸 Real Lesotho Life:</h5>
                    <p>Save school work on both your phone AND a USB drive. If one fails, you're still covered! 🎒</p>
                  </div>
                </div>
              </div>

              <h3>Your Security Superhero Checklist! 🦸‍♂️</h3>
              <div class="checklist">
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">⭐</span>
                  <span><strong>Is this app/website safe?</strong> Look for security vibes and reviews</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">⭐</span>
                  <span><strong>Should I share this?</strong> Think: who might see this later?</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">⭐</span>
                  <span><strong>Does this message look sus?</strong> Check sender and content carefully</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">⭐</span>
                  <span><strong>Is my device protected?</strong> Keep antivirus and updates fresh</span>
                </div>
              </div>

              <div class="achievement-unlocked">
                <h4>🏆 LEVEL UP UNLOCKED!</h4>
                <p>You now have the digital superpowers to protect your online world! Go be awesome! 🌟</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Superhero Security Checklist.pdf',
              content: 'Daily checklist for your digital superpowers!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 4,
          title: "Your Digital Footprint 👣",
          type: "text",
          duration: "7 min",
          content: `
            <div class="learning-content">
              <h2>Your Digital Footprint - It's EVERYWHERE! 🌐</h2>
              <p>Everything you do online leaves a trail - like digital breadcrumbs! Let's make sure yours tells an awesome story! 📖</p>
             
              <div class="warning-box">
                <h3>⚠️ SERIOUS TALK ALERT! 🚨</h3>
                <p>What you post today can affect your FUTURE! Universities and employers totally check your digital vibe! 🎓</p>
                <ul>
                  <li>🏫 <strong>University Applications:</strong> They might stalk your social media</li>
                  <li>💼 <strong>Job Opportunities:</strong> Employers Google candidates</li>
                  <li>🎓 <strong>Scholarships:</strong> Selection committees check your online presence</li>
                  <li>👨‍👩‍👧‍👦 <strong>Family Reputation:</strong> Your fam sees what you post!</li>
                </ul>
              </div>

              <h3>Two Types of Digital Footprints</h3>
              <div class="footprint-types">
                <div class="footprint-type">
                  <h4>🎯 Active Footprint - Stuff YOU Post</h4>
                  <p>Things you intentionally share online:</p>
                  <ul>
                    <li>📱 TikTok, Instagram, Facebook posts</li>
                    <li>💌 Personal messages and emails</li>
                    <li>📝 Online forms and registrations</li>
                    <li>💬 YouTube comments and reviews</li>
                    <li>📸 Photos and videos you share</li>
                  </ul>
                </div>
                <div class="footprint-type">
                  <h4>📊 Passive Footprint - Secret Tracking</h4>
                  <p>Stuff collected without you knowing:</p>
                  <ul>
                    <li>🌐 Websites you visit</li>
                    <li>🔍 Your Google searches</li>
                    <li>📍 Your location data</li>
                    <li>🛒 Your online shopping habits</li>
                    <li>📱 How you use apps</li>
                  </ul>
                </div>
              </div>

              <h3>Privacy Protection Hacks 🛡️</h3>
              <div class="tips-grid">
                <div class="tip-card">
                  <h4>🔧 Update Privacy Settings</h4>
                  <p>Check your social media privacy settings every 3 months! Make profiles private AF! 🔒</p>
                </div>
                <div class="tip-card">
                  <h4>🚫 Think Before Posting</h4>
                  <p>Ask: "Would I be cool with my teachers/parents/future boss seeing this?" If not, DON'T POST! 🤔</p>
                </div>
                <div class="tip-card">
                  <h4>🛡️ Use Strong Passwords</h4>
                  <p>Different passwords for different accounts! Mix it up with letters, numbers, symbols! 🔐</p>
                </div>
                <div class="tip-card">
                  <h4>📍 Limit Location Sharing</h4>
                  <p>Only turn on location when you NEED it! Don't let apps track your every move! 🗺️</p>
                </div>
              </div>

              <h3>Digital Spring Cleaning Challenge! 🧹</h3>
              <div class="exercise">
                <h4>Let's Clean Up Your Digital Room! 🏠</h4>
                <p><strong>Step 1:</strong> Google yourself - see what comes up! 🔍</p>
                <p><strong>Step 2:</strong> Delete old posts that don't represent you anymore 🗑️</p>
                <p><strong>Step 3:</strong> Untag yourself from awkward photos 🙈</p>
                <p><strong>Step 4:</strong> Update privacy settings on all accounts ⚙️</p>
                <p><strong>Step 5:</strong> Delete old accounts you never use anymore 🎯</p>
              </div>

              <div class="fun-fact">
                <h4>🎊 FUN FACT:</h4>
                <p>70% of college admissions officers say they've found something online that affected a student's application! Make sure yours tells an AWESOME story! 📚</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Digital Footprint Cleanup Guide.pdf',
              content: 'Step-by-step guide to cleaning up your online presence!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 5,
          title: "Safe Browsing Adventures 🌐",
          type: "text",
          duration: "6 min",
          content: `
            <div class="learning-content">
              <h2>Safe Internet Surfing! 🏄‍♂️</h2>
             
              <div class="info-box">
                <h3>🌐 Why Safe Browsing is LIT 🔥</h3>
                <p>Every time you browse, you could run into sketchy websites or dangerous downloads. Let's learn to spot the fakes! 🎯</p>
              </div>

              <h3>Website Safety Vibes ✅</h3>
              <div class="safety-indicators">
                <div class="indicator">
                  <h4>🔒 HTTPS - The Security Badge</h4>
                  <p><strong>Look for:</strong> "https://" at the start of web addresses</p>
                  <p><strong>What it means:</strong> Your connection is encrypted and safe</p>
                  <p><strong>Warning:</strong> Never enter info on "http://" sites! 🚫</p>
                </div>
                <div class="indicator">
                  <h4>🏢 Padlock Icon - The Trust Symbol</h4>
                  <p><strong>Look for:</strong> A padlock symbol in the address bar</p>
                  <p><strong>What it means:</strong> Website has legit security certificates</p>
                  <p><strong>Pro tip:</strong> Click the padlock to check certificate details! 🔍</p>
                </div>
              </div>

              <h3>Sketchy Website Red Flags 🚩</h3>
              <div class="red-flags">
                <div class="flag">
                  <h4>🚩 Too Many Pop-ups</h4>
                  <p>Websites with endless pop-ups = usually contain malware! 🙅‍♂️</p>
                </div>
                <div class="flag">
                  <h4>🚩 Urgent Security Warnings</h4>
                  <p>Fake virus alerts trying to scare you into downloading bad stuff! 😱</p>
                </div>
                <div class="flag">
                  <h4>🚩 Unrealistic Offers</h4>
                  <p>"Free" expensive stuff or "get rich quick" schemes = usually scams! 💰</p>
                </div>
                <div class="flag">
                  <h4>🚩 Bad Design & Spelling</h4>
                  <p>Legit companies invest in professional websites! If it looks sus, it probably is! 🎨</p>
                </div>
              </div>

              <h3>Safe Download Rules 📥</h3>
              <div class="download-safety">
                <div class="practice">
                  <h4>✅ Download from Official Sources</h4>
                  <p>Only get apps from official app stores or company websites! 🏪</p>
                </div>
                <div class="practice">
                  <h4>✅ Read Permissions Carefully</h4>
                  <p>Check what info apps want to access before installing! 📋</p>
                </div>
                <div class="practice">
                  <h4>✅ Use Antivirus Software</h4>
                  <p>Scan all downloads with updated antivirus protection! 🛡️</p>
                </div>
                <div class="practice">
                  <h4>✅ Keep Everything Updated</h4>
                  <p>Regular updates fix security holes in your browser and apps! 🔄</p>
                </div>
              </div>

              <h3>Browser Security Settings 🔧</h3>
              <div class="browser-settings">
                <h4>🎮 Essential Security Configurations</h4>
                <ul>
                  <li>🚫 <strong>Enable Pop-up Blocker:</strong> Stop annoying pop-ups</li>
                  <li>🕵️‍♂️ <strong>Use Private Browsing:</strong> Doesn't save history or cookies</li>
                  <li>🧹 <strong>Clear Cookies Regularly:</strong> Remove tracking data</li>
                  <li>📵 <strong>Use Ad Blockers:</strong> Reduce exposure to sketchy ads</li>
                </ul>
              </div>

              <div class="pro-tip">
                <h4>💡 BROWSE LIKE A PRO:</h4>
                <p>If a website feels sketchy, it probably is! Trust your instincts and bounce! 🏃‍♂️</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Safe Browsing Checklist.pdf',
              content: 'Quick guide to safe internet adventures!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 6,
          title: "Real School Cyber Attack Story 🏫",
          type: "text",
          duration: "7 min",
          content: `
            <div class="learning-content">
              <h2>School Cyber Attack - True Story! 📚</h2>
             
              <div class="case-study-main">
                <h3>📚 The Drama: Makoanyane High School Cyber Attack</h3>
                <p>In March 2023, a high school in Maseru got HACKED! Here's what went down:</p>
                <ul>
                  <li>🔒 <strong>Locked Out:</strong> All school computers got encrypted with ransomware</li>
                  <li>📊 <strong>Lost Data:</strong> Student records and grades became inaccessible</li>
                  <li>📧 <strong>Email Down:</strong> School email system disabled for 5 days</li>
                  <li>💻 <strong>Learning Stopped:</strong> Online classes and resources unavailable</li>
                  <li>💰 <strong>Ransom Demand:</strong> Hackers wanted M50,000 to restore access</li>
                  <li>⏰ <strong>Recovery Time:</strong> Full recovery took 2 WHOLE weeks! 😱</li>
                </ul>

                <h3>🔍 Attack Timeline: How It Went Down</h3>
                <div class="timeline">
                  <div class="timeline-event">
                    <h5>Day 1: The Trap</h5>
                    <p>A teacher got a phishing email pretending to be from the Ministry of Education with an "urgent policy document" link.</p>
                  </div>
                  <div class="timeline-event">
                    <h5>Day 1-2: Silent Spread</h5>
                    <p>The malware spread through the school network without anyone noticing! 👻</p>
                  </div>
                  <div class="timeline-event">
                    <h5>Day 3: BOOM! Activation</h5>
                    <p>Ransomware activated, encrypting everything and showing the ransom note! 💥</p>
                  </div>
                </div>

                <h3>💡 Lessons Learned - Don't Make These Mistakes!</h3>
                <div class="lessons">
                  <div class="lesson">
                    <h4>📧 Email Verification is KEY</h4>
                    <p>ALWAYS verify suspicious emails by contacting the sender through different methods!</p>
                  </div>
                  <div class="lesson">
                    <h4>💾 Regular Backups Save Everything</h4>
                    <p>The school's recent backup allowed recovery without paying the ransom! 🏆</p>
                  </div>
                  <div class="lesson">
                    <h4>🎓 Education is Everything</h4>
                    <p>Regular cybersecurity training could have prevented this whole mess! 📚</p>
                  </div>
                </div>

                <h3>🛡️ Protection Strategies for Schools</h3>
                <div class="prevention-strategies">
                  <div class="strategy">
                    <h4>Multi-layered Security Approach</h4>
                    <ul>
                      <li>🛡️ Install antivirus on all devices</li>
                      <li>📧 Implement email filtering</li>
                      <li>🔥 Use firewalls to control traffic</li>
                      <li>🔄 Regularly update all software</li>
                    </ul>
                  </div>
                  <div class="strategy">
                    <h4>User Education and Awareness</h4>
                    <ul>
                      <li>👨‍🏫 Train staff and students</li>
                      <li>🚨 Establish clear reporting procedures</li>
                      <li>🎯 Conduct regular security sessions</li>
                      <li>🤝 Create a culture of cybersecurity</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div class="moral-of-story">
                <h4>📖 THE MORAL OF THE STORY:</h4>
                <p>One click can cause chaos! Always be careful and verify before you trust! 🙏</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Case Study Analysis Report.pdf',
              content: 'Full story of the school cyber attack with prevention tips!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 7,
          title: "Cyber Knowledge Quiz! 🧠",
          type: "quiz",
          duration: "12 min",
          content: `
            <div class="learning-content">
              <h2>Cyber Safety Quiz - Test Your Skills! 🎯</h2>
             
              <div class="info-box">
                <h3>🧠 Show What You Know!</h3>
                <p>This quiz will test your digital safety knowledge. Take your time and think like a cyber superhero! 🦸‍♀️</p>
              </div>

              <h3>Multiple Choice Questions</h3>
              <div class="quiz-questions">
                <div class="question">
                  <h4>1. What's the main goal of cybersecurity? 🎯</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q1" value="speed" />
                      To make computers run faster ⚡
                    </label>
                    <label>
                      <input type="radio" name="q1" value="protection" />
                      To protect systems and data from digital attacks 🛡️
                    </label>
                    <label>
                      <input type="radio" name="q1" value="entertainment" />
                      To provide security games 🎮
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>2. Which of these is malware? 🦠</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q2" value="firewall" />
                      Firewall software 🔥
                    </label>
                    <label>
                      <input type="radio" name="q2" value="antivirus" />
                      Antivirus program 🛡️
                    </label>
                    <label>
                      <input type="radio" name="q2" value="virus" />
                      Computer virus that damages files 💀
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>3. What should you do with sus emails asking for personal info? 📧</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q3" value="reply" />
                      Reply immediately with the info ⏰
                    </label>
                    <label>
                      <input type="radio" name="q3" value="delete" />
                      Delete it and report as phishing 🗑️
                    </label>
                    <label>
                      <input type="radio" name="q3" value="forward" />
                      Forward it to all friends 📤
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>4. Why does your digital footprint matter? 👣</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q4" value="irrelevant" />
                      It doesn't affect students' futures 🙅‍♂️
                    </label>
                    <label>
                      <input type="radio" name="q4" value="important" />
                      It can affect university and job opportunities 🎓
                    </label>
                    <label>
                      <input type="radio" name="q4" value="temporary" />
                      It only lasts a few days 📅
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>5. What does the padlock icon in your browser mean? 🔒</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q5" value="paid" />
                      The website requires payment 💰
                    </label>
                    <label>
                      <input type="radio" name="q5" value="secure" />
                      The connection is secure and encrypted ✅
                    </label>
                    <label>
                      <input type="radio" name="q5" value="popular" />
                      The website is very popular 🌟
                    </label>
                  </div>
                </div>
              </div>

              <h3>Scenario Analysis</h3>
              <div class="scenario-questions">
                <div class="scenario-question">
                  <h4>Scenario: Sus Social Media Message 📱</h4>
                  <p>You get a WhatsApp from an unknown number saying you won a free smartphone. The message has a link to "claim your prize" by entering personal details.</p>
                  <p><strong>What should you do and why? 🤔</strong></p>
                  <textarea
                    placeholder="Type your answer here... ✍️"
                    rows="4"
                    style="width: 100%; padding: 12px; border: 2px solid #ff6b6b; border-radius: 10px; font-family: inherit; resize: vertical; background: #fff9f9;"
                  ></textarea>
                </div>
              </div>

              <h3>Your Cyber Safety Action Plan! 🚀</h3>
              <div class="practical-exercise">
                <h4>Create Your Digital Protection Strategy</h4>
                <p>Based on what you've learned, list three things you'll do to improve your cyber safety:</p>
               
                <div class="plan-section">
                  <textarea
                    placeholder="1. First action... 🌟\n2. Second action... 🎯\n3. Third action... 💪"
                    rows="4"
                    style="width: 100%; padding: 12px; border: 2px solid #4ecdc4; border-radius: 10px; font-family: inherit; resize: vertical; background: #f0fffe;"
                  ></textarea>
                </div>
              </div>

              <div class="quiz-submission">
                <button
                  onClick={submitQuizAnswers}
                  disabled={loading}
                  style="padding: 15px 30px; background: linear-gradient(45deg, #ff6b6b, #ff8e8e); color: white; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);"
                >
                  {loading ? 'Submitting... ⏳' : 'Submit Quiz Answers! 🎯'}
                </button>
                {loading && (
                  <p style="color: #7f8c8d; font-size: 14px; margin-top: 10px;">
                    Saving your awesome progress... ✨
                  </p>
                )}
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Quiz Answers & Explanations.pdf',
              content: 'Detailed explanations with fun memes and tips!',
              downloadUrl: '#'
            }
          ]
        }
      ]
    },
    // MODULE 2: Password Security & Management
    2: {
      title: "🔐 Password Power-Up!",
      description: "Become a password master and protect your accounts like a pro! 💪",
      totalSections: 4,
      sections: [
        {
          id: 1,
          title: "Create UNBREAKABLE Passwords! 🚀",
          type: "text",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Password Power - Level Up! 💥</h2>
             
              <div class="info-box">
                <h3>🎯 Why Your Passwords Matter SO MUCH</h3>
                <p>Weak passwords are the #1 reason accounts get hacked! Protect your:</p>
                <ul>
                  <li>📸 Instagram, TikTok, Snapchat accounts</li>
                  <li>🎮 Fortnite, Minecraft, gaming profiles</li>
                  <li>💬 WhatsApp chats and group chats</li>
                  <li>📚 School portals and assignments</li>
                </ul>
              </div>

              <h3>Password Showdown: Good vs Bad 🥊</h3>
              <div class="password-rules">
                <div class="rule">
                  <h4>✅ DO THIS - Password Superpowers</h4>
                  <ul>
                    <li>📏 Make it LONG (12+ characters)</li>
                    <li>🎨 Mix uppercase and lowercase letters</li>
                    <li>🔢 Add numbers randomly</li>
                    <li>✨ Use special symbols like ! @ # $</li>
                    <li>🧠 Create memorable phrases</li>
                  </ul>
                </div>
                <div class="rule">
                  <h4>❌ AVOID THIS - Password FAILS</h4>
                  <ul>
                    <li>😴 "password123" (so basic!)</li>
                    <li>📅 Your birthday or pet's name</li>
                    <li>🔤 "qwerty" or "123456"</li>
                    <li>👤 Single common words</li>
                    <li>📏 Anything under 8 characters</li>
                  </ul>
                </div>
              </div>

              <h3>Cool Password Creation Tricks 🎩</h3>
             
              <div class="technique">
                <h4>Method 1: The Song Lyric Method 🎵</h4>
                <p>Turn your favorite song lyrics into a super password!</p>
                <div class="example">
                  <p><strong>Step 1:</strong> Pick a lyric: <em>"I'm never gonna dance again, guilty feet have got no rhythm"</em></p>
                  <p><strong>Step 2:</strong> Take first letters: <code>Ingda,gfhgnr</code></p>
                  <p><strong>Step 3:</strong> Add symbols: <code>Ingd@,gfhgnr2024!</code></p>
                  <p><strong>Final Password:</strong> <code>Ingd@,gfhgnr2024!</code> (17 characters, UNBREAKABLE!)</p>
                </div>
              </div>

              <div class="technique">
                <h4>Method 2: The Emoji Story Method 😂</h4>
                <p>Create a password from your favorite emoji story!</p>
                <div class="example">
                  <p><strong>Story:</strong> "Pizza 🍕 + Gaming 🎮 + Weekend 📅 = Perfect! ✨"</p>
                  <p><strong>Password:</strong> <code>Pizza+Gaming+Weekend=Perfect!2024</code></p>
                  <p><strong>Why it rocks:</strong> Easy to remember, impossible to guess! 🏆</p>
                </div>
              </div>

              <h3>Password Strength Olympics 🏅</h3>
              <div class="password-examples">
                <div class="password-example weak">
                  <h4>❌ Weak AF Password</h4>
                  <p><code>password123</code></p>
                  <p><strong>Time to crack:</strong> < 1 second ⚡</p>
                  <p><strong>Rating:</strong> 1/10 - Basic! 😴</p>
                </div>
                <div class="password-example medium">
                  <h4>⚠️ Medium Password</h4>
                  <p><code>P@ssw0rd</code></p>
                  <p><strong>Time to crack:</strong> 2 hours ⏰</p>
                  <p><strong>Rating:</strong> 5/10 - Could be better! 🤷‍♂️</p>
                </div>
                <div class="password-example strong">
                  <h4>✅ BEAST MODE Password</h4>
                  <p><code>ILovePizza&GamingOnWeekends!🎮</code></p>
                  <p><strong>Time to crack:</strong> 500+ years 🗿</p>
                  <p><strong>Rating:</strong> 10/10 - LEGENDARY! 🏆</p>
                </div>
              </div>

              <h3>Your Turn! Create Your Super Password 🎯</h3>
              <div class="exercise">
                <h4>Password Creation Challenge! 🚀</h4>
                <p><strong>Step 1:</strong> Pick your favorite hobby or interest</p>
                <p><strong>Step 2:</strong> Make a fun sentence about it</p>
                <p><strong>Step 3:</strong> Turn it into an unbreakable password!</p>
                <p><strong>Example:</strong> "I love dancing to amapiano with friends"</p>
                <p><strong>Becomes:</strong> <code>ILd2@wF_2024!💃</code></p>
              </div>

              <div class="achievement">
                <h4>🎖️ ACHIEVEMENT UNLOCKED!</h4>
                <p>You're now a Password Pro! Ready to level up even more? 🚀</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Password Power-Up Guide.pdf',
              content: 'Ultimate guide to creating passwords that even hackers can\'t crack!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 2,
          title: "Password Managers - Your Digital Vault! 🗄️",
          type: "text",
          duration: "7 min",
          content: `
            <div class="learning-content">
              <h2>Meet Your New BFF: Password Managers! 🤝</h2>
              <p>Password managers are like having a super-secure digital vault for ALL your passwords! Only ONE master password to remember! 🎯</p>
             
              <div class="info-box">
                <h3>🔐 Why Every Student Needs This</h3>
                <p>As a student, you have SO many accounts! A password manager helps you:</p>
                <ul>
                  <li>🧠 Remember ONE master password instead of dozens</li>
                  <li>🎲 Generate super strong, unique passwords automatically</li>
                  <li>⚡ Auto-fill login forms (so convenient!)</li>
                  <li>📱 Sync across all your devices</li>
                  <li>🤝 Safely share passwords with family when needed</li>
                </ul>
              </div>

              <h3>Cool Password Manager Options 🎮</h3>
              <div class="password-managers">
                <div class="manager">
                  <h4>Bitwarden (FREE! 🎉)</h4>
                  <p><strong>Best for:</strong> Students on a budget</p>
                  <p><strong>Key Features:</strong> Completely free, open-source, works everywhere</p>
                  <p><strong>Security:</strong> End-to-end encryption, super private</p>
                </div>
                <div class="manager">
                  <h4>LastPass (Freemium)</h4>
                  <p><strong>Best for:</strong> Easy-to-use interface</p>
                  <p><strong>Key Features:</strong> Free basic version, password sharing</p>
                  <p><strong>Limitation:</strong> Free version limited to one device type</p>
                </div>
              </div>

              <h3>Setting Up Your Password Vault 🏰</h3>
              <div class="setup-guide">
                <div class="setup-step">
                  <h4>Step 1: Choose & Install</h4>
                  <p>Download Bitwarden (it's FREE!) from your app store 📱</p>
                </div>
                <div class="setup-step">
                  <h4>Step 2: Create Your Account</h4>
                  <p>Sign up with your email and create a BEAST master password 🔐</p>
                </div>
                <div class="setup-step">
                  <h4>Step 3: Install Browser Extension</h4>
                  <p>Add Bitwarden to Chrome, Firefox, or your favorite browser 🌐</p>
                </div>
                <div class="setup-step">
                  <h4>Step 4: Import Existing Passwords</h4>
                  <p>Bring in passwords from your browser (super easy!) 📥</p>
                </div>
                <div class="setup-step">
                  <h4>Step 5: Start Using!</h4>
                  <p>Let Bitwarden generate and save new passwords automatically! 🚀</p>
                </div>
              </div>

              <h3>Creating Your SUPER Master Password 🦸‍♂️</h3>
              <div class="master-password">
                <h4>Your Master Password Must Be:</h4>
                <ul>
                  <li>📏 <strong>Long and Memorable:</strong> At least 16 characters using a fun phrase</li>
                  <li>🎯 <strong>Unique:</strong> Never used anywhere else ever!</li>
                  <li>🎨 <strong>Complex:</strong> Mix letters, numbers, and symbols</li>
                  <li>🤫 <strong>Unrecoverable:</strong> Don't use personal info</li>
                </ul>
                <div class="example">
                  <p><strong>Awesome Example:</strong> "CorrectHorseBatteryStaple2024!" (28 characters)</p>
                  <p><strong>Why it works:</strong> Easy to remember, impossible to guess or crack! 🔥</p>
                </div>
              </div>

              <h3>Pro Security Tips 🔒</h3>
              <div class="security-tips">
                <div class="tip">
                  <h4>🔒 Enable Two-Factor Authentication</h4>
                  <p>Add an extra layer of security to your password manager account!</p>
                </div>
                <div class="tip">
                  <h4>📱 Use Biometric Unlock</h4>
                  <p>Enable fingerprint or face recognition for quick, secure access!</p>
                </div>
                <div class="tip">
                  <h4>🔄 Regular Backups</h4>
                  <p>Export and securely backup your password vault sometimes!</p>
                </div>
              </div>

              <div class="fun-fact">
                <h4>🎊 DID YOU KNOW?</h4>
                <p>People who use password managers are 80% less likely to get hacked! That's HUGE! 📈</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Password Manager Setup Guide.pdf',
              content: 'Step-by-step guide to setting up your password vault!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 3,
          title: "Two-Factor Awesomeness! 🔒",
          type: "text",
          duration: "6 min",
          content: `
            <div class="learning-content">
              <h2>Double Protection = Double Awesome! 🌟</h2>
              <p>Two-factor authentication (2FA) adds an extra security layer beyond just your password. Hackers HATE this! 😈</p>
             
              <div class="info-box">
                <h3>🔒 Why 2FA is a GAME CHANGER</h3>
                <p>Even with strong passwords, your accounts can get hacked. 2FA protects you by requiring:</p>
                <ul>
                  <li>🧠 <strong>Something You Know:</strong> Your password</li>
                  <li>📱 <strong>Something You Have:</strong> Your phone or security key</li>
                  <li>👆 <strong>Something You Are:</strong> Your fingerprint or face (biometrics)</li>
                </ul>
                <p>This means even if someone steals your password, they CAN'T access your account without the second factor! 🎯</p>
              </div>

              <h3>Types of 2FA - Choose Your Weapon! 🛡️</h3>
              <div class="2fa-types">
                <div class="2fa-type">
                  <h4>📱 SMS/Text Message Codes</h4>
                  <p><strong>How it works:</strong> You receive a code via text message</p>
                  <p><strong>Security Level:</strong> ⭐⭐☆☆☆ (Basic protection)</p>
                  <p><strong>Best for:</strong> Accounts that don't support better methods</p>
                </div>
                <div class="2fa-type">
                  <h4>📲 Authenticator Apps (RECOMMENDED! 🏆)</h4>
                  <p><strong>How it works:</strong> App generates time-based codes</p>
                  <p><strong>Security Level:</strong> ⭐⭐⭐⭐☆ (Awesome protection)</p>
                  <p><strong>Best for:</strong> Most important accounts (email, social media)</p>
                  <p><strong>Examples:</strong> Google Authenticator, Authy</p>
                </div>
                <div class="2fa-type">
                  <h4>👆 Biometric Authentication</h4>
                  <p><strong>How it works:</strong> Fingerprint, face recognition</p>
                  <p><strong>Security Level:</strong> ⭐⭐⭐⭐☆ (Super cool protection)</p>
                  <p><strong>Best for:</strong> Mobile devices and laptops</p>
                </div>
              </div>

              <h3>Setting Up 2FA - Easy Peasy! 🎯</h3>
              <div class="setup-steps">
                <div class="step">
                  <h4>Step 1: Choose Your Method</h4>
                  <p>Start with an authenticator app like Google Authenticator 📱</p>
                </div>
                <div class="step">
                  <h4>Step 2: Install the App</h4>
                  <p>Download from your device's official app store 🏪</p>
                </div>
                <div class="step">
                  <h4>Step 3: Enable 2FA on Accounts</h4>
                  <p>Go to security settings of your important accounts ⚙️</p>
                </div>
                <div class="step">
                  <h4>Step 4: Scan QR Code</h4>
                  <p>Use your authenticator app to scan the QR code 📷</p>
                </div>
                <div class="step">
                  <h4>Step 5: Save Backup Codes</h4>
                  <p>ALWAYS download and securely store backup codes! 🔐</p>
                </div>
              </div>

              <h3>Priority Accounts for 2FA 🚨</h3>
              <div class="priority-accounts">
                <div class="account-priority high">
                  <h4>🚨 HIGH PRIORITY (Enable NOW!)</h4>
                  <ul>
                    <li>📧 Email Accounts (Gmail, Outlook - recovery for everything!)</li>
                    <li>🗄️ Password Manager (LastPass, Bitwarden)</li>
                    <li>📱 Social Media (Facebook, Instagram, TikTok)</li>
                    <li>🏫 School Accounts (Learning portals, student emails)</li>
                  </ul>
                </div>
                <div class="account-priority medium">
                  <h4>⚠️ MEDIUM PRIORITY (Enable Soon)</h4>
                  <ul>
                    <li>☁️ Cloud Storage (Google Drive, Dropbox)</li>
                    <li>🎵 Streaming Services (Netflix, Spotify)</li>
                    <li>🛒 Shopping Sites (Amazon, takealot)</li>
                    <li>🎮 Gaming Platforms (Steam, PlayStation)</li>
                  </ul>
                </div>
              </div>

              <h3>Backup & Recovery - Don't Get Locked Out! 🔑</h3>
              <div class="backup-plan">
                <h4>Essential Backup Strategies</h4>
                <div class="backup-method">
                  <h5>📄 Backup Codes</h5>
                  <p>Print or save digital copies of backup codes in a safe place. Never store in email without encryption!</p>
                </div>
                <div class="backup-method">
                  <h5>📱 Multiple Devices</h5>
                  <p>Set up your authenticator app on multiple devices (phone + tablet) or use cloud-synced authenticators like Authy</p>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 PRO TIP:</h4>
                <p>Enable 2FA on at least your email and social media TODAY! It takes 2 minutes and makes you SO much safer! ⏰</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: '2FA Setup Checklist.pdf',
              content: 'Quick guide to setting up two-factor authentication everywhere!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 4,
          title: "Password Security Quiz! 🎯",
          type: "quiz",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Password Power Quiz - Test Your Skills! 🧠</h2>
             
              <div class="info-box">
                <h3>🎯 Show Off Your Password Knowledge!</h3>
                <p>This quiz will test everything you've learned about creating and managing super-secure passwords! 🚀</p>
              </div>

              <h3>Multiple Choice Questions</h3>
              <div class="quiz-questions">
                <div class="question">
                  <h4>1. What's the minimum recommended length for a strong password? 📏</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q1" value="8" />
                      8 characters
                    </label>
                    <label>
                      <input type="radio" name="q1" value="12" />
                      12 characters 🎯
                    </label>
                    <label>
                      <input type="radio" name="q1" value="6" />
                      6 characters
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>2. Which is the BEST password creation method? 🏆</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q2" value="personal" />
                      Using personal info like pet names 🐶
                    </label>
                    <label>
                      <input type="radio" name="q2" value="common" />
                      Using common words with numbers
                    </label>
                    <label>
                      <input type="radio" name="q2" value="passphrase" />
                      Using a memorable passphrase with variations 🎵
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>3. What's the main advantage of using a password manager? 🗄️</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q3" value="remember" />
                      You only need to remember one master password 🧠
                    </label>
                    <label>
                      <input type="radio" name="q3" value="free" />
                      They are always free to use
                    </label>
                    <label>
                      <input type="radio" name="q3" value="no" />
                      You don't need any passwords at all
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>4. Why is two-factor authentication (2FA) important? 🔒</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q4" value="faster" />
                      It makes logging in faster ⚡
                    </label>
                    <label>
                      <input type="radio" name="q4" value="extra" />
                      It adds an extra layer of security beyond passwords 🛡️
                    </label>
                    <label>
                      <input type="radio" name="q4" value="replace" />
                      It replaces the need for passwords completely
                    </label>
                  </div>
                </div>
              </div>

              <h3>Your Password Action Plan! 🚀</h3>
              <div class="practical-exercise">
                <h4>Create Your Personal Password Strategy</h4>
                <p>Based on what you've learned, outline your password security plan:</p>
               
                <div class="plan-section">
                  <textarea
                    placeholder="My Password Security Plan: ✨\n1. I will use a password manager: [Yes/No] 🤔\n2. I will enable 2FA on these accounts: [List 3 important accounts] 📱\n3. My master password will be: [Describe your approach] 🎯\n4. I will review my passwords every: [Time period] ⏰"
                    rows="6"
                    style="width: 100%; padding: 12px; border: 2px solid #ffd93d; border-radius: 10px; font-family: inherit; resize: vertical; background: #fffceb;"
                  ></textarea>
                </div>
              </div>

              <div class="quiz-submission">
                <button
                  onClick={submitQuizAnswers}
                  disabled={loading}
                  style="padding: 15px 30px; background: linear-gradient(45deg, #6c5ce7, #a29bfe); color: white; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(108, 92, 231, 0.4);"
                >
                  {loading ? 'Submitting... ⏳' : 'Submit Quiz Answers! 🎯'}
                </button>
                {loading && (
                  <p style="color: #7f8c8d; font-size: 14px; margin-top: 10px;">
                    Saving your password mastery... 🔐
                  </p>
                )}
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Password Security Pro Guide.pdf',
              content: 'Advanced tips and tricks for password mastery!',
              downloadUrl: '#'
            }
          ]
        }
      ]
    },
    // MODULE 3: Social Engineering & Phishing
    3: {
      title: "🎣 Spot the Scammers!",
      description: "Learn to recognize and avoid online tricksters and fake messages! 🕵️‍♀️",
      totalSections: 5,
      sections: [
        {
          id: 1,
          title: "Understanding Social Engineering 🎭",
          type: "text",
          duration: "9 min",
          content: `
            <div class="learning-content">
              <h2>Meet the Digital Tricksters! 🎭</h2>
              <p>Social engineering is when bad guys try to trick you into doing things or sharing info. It's all about psychology, not tech! 🧠</p>
             
              <div class="info-box">
                <h3>🎯 Why Students Are Prime Targets</h3>
                <p>Scammers LOVE targeting students because we often:</p>
                <ul>
                  <li>👨‍🏫 Trust teachers and authority figures</li>
                  <li>📱 Use social media ALL the time</li>
                  <li>🤝 Want to help friends in need</li>
                  <li>🎁 Look for opportunities and free stuff</li>
                  <li>💻 Are tech-savvy but might not know security tricks</li>
                </ul>
              </div>

              <h3>Common Trickster Techniques 🎩</h3>
              <div class="techniques-grid">
                <div class="technique">
                  <h4>🎣 Phishing - Mass Fake Messages</h4>
                  <p><strong>What it is:</strong> Mass emails pretending to be from legit companies</p>
                  <p><strong>Goal:</strong> Steal your login credentials or personal info</p>
                  <p><strong>Example:</strong> "Your account will be suspended" emails</p>
                </div>
                <div class="technique">
                  <h4>🎯 Spear Phishing - Personal Fake Messages</h4>
                  <p><strong>What it is:</strong> Targeted emails using your personal info</p>
                  <p><strong>Goal:</strong> Gain access to your specific accounts</p>
                  <p><strong>Example:</strong> Email pretending to be from your school principal</p>
                </div>
                <div class="technique">
                  <h4>📞 Vishing - Voice Scams</h4>
                  <p><strong>What it is:</strong> Phone calls pretending to be from trusted organizations</p>
                  <p><strong>Goal:</strong> Extract information or money over the phone</p>
                  <p><strong>Example:</strong> "Tech support" calls about computer viruses</p>
                </div>
                <div class="technique">
                  <h4>💬 Smishing - SMS Scams</h4>
                  <p><strong>What it is:</strong> Text messages with malicious links or requests</p>
                  <p><strong>Goal:</strong> Install malware or steal information</p>
                  <p><strong>Example:</strong> "You've won a prize" text messages</p>
                </div>
              </div>

              <h3>The Psychology Behind the Tricks 🧠</h3>
              <div class="psychology">
                <div class="principle">
                  <h4>🤝 Authority</h4>
                  <p>People tend to obey authority figures. Scammers pretend to be police, teachers, or company officials.</p>
                </div>
                <div class="principle">
                  <h4>⏰ Urgency</h4>
                  <p>Creating time pressure prevents careful thinking. "Act now or your account will be closed!"</p>
                </div>
                <div class="principle">
                  <h4>❤️ Social Proof</h4>
                  <p>People follow what others are doing. "Thousands of students have already claimed this offer!"</p>
                </div>
              </div>

              <h3>Real Student Scenarios in Lesotho 🇱🇸</h3>
              <div class="scenarios">
                <div class="scenario">
                  <h4>📚 Scholarship Scam</h4>
                  <p><strong>The Setup:</strong> Email from "Ministry of Education" offering a scholarship</p>
                  <p><strong>The Hook:</strong> Requires "processing fee" of M500 via EcoCash</p>
                  <p><strong>The Truth:</strong> No scholarship exists, money is stolen</p>
                  <p><strong>Red Flags:</strong> Unsolicited offer, pressure to pay quickly, generic email</p>
                </div>
                <div class="scenario">
                  <h4>📱 Fake Job Offer</h4>
                  <p><strong>The Setup:</strong> WhatsApp message about "easy online work"</p>
                  <p><strong>The Hook:</strong> Requires personal information and "training fee"</p>
                  <p><strong>The Truth:</strong> Identity theft and financial loss</p>
                  <p><strong>Red Flags:</strong> Too good to be true, upfront payments required</p>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 REMEMBER THIS:</h4>
                <p>If something feels weird or too good to be true, it probably is! Always verify before you trust! 🔍</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Scam Spotter Guide.pdf',
              content: 'Learn to recognize and avoid all types of online scams!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 2,
          title: "Phishing Detection Masterclass 🎯",
          type: "text",
          duration: "10 min",
          content: `
            <div class="learning-content">
              <h2>Become a Phishing Detective! 🕵️‍♀️</h2>
              <p>Time to train your eyes to spot fake messages from REAL ones! Let's play "Spot the Scam"! 🔍</p>
             
              <div class="info-box">
                <h3>🎯 Why Phishing Works (And How to Beat It!)</h3>
                <p>Phishing works because it plays on our emotions and habits. But YOU can beat it by knowing the signs!</p>
              </div>

              <h3>Email Red Flags - The Ultimate Checklist 🚩</h3>
              <div class="red-flags-grid">
                <div class="red-flag">
                  <h4>📧 Suspicious Sender Address</h4>
                  <p><strong>Look for:</strong> Misspelled company names, weird domains</p>
                  <p><strong>Example:</strong> "support@amaz0n.com" instead of "amazon.com"</p>
                  <p><strong>Protection:</strong> Always check the ACTUAL email address, not just display name!</p>
                </div>
                <div class="red-flag">
                  <h4>⏰ Urgent Language & Threats</h4>
                  <p><strong>Look for:</strong> "ACT NOW", "IMMEDIATE ACTION REQUIRED", threats of account closure</p>
                  <p><strong>Example:</strong> "Your account will be suspended in 24 hours!"</p>
                  <p><strong>Protection:</strong> Legit companies don't threaten you! Take a breath and verify.</p>
                </div>
                <div class="red-flag">
                  <h4>🔗 Suspicious Links</h4>
                  <p><strong>Look for:</strong> Hover over links to see real URLs, check for HTTPS</p>
                  <p><strong>Example:</strong> Link says "Click here for security update" but goes to sketchy site</p>
                  <p><strong>Protection:</strong> NEVER click links in sus emails! Go directly to the website.</p>
                </div>
                <div class="red-flag">
                  <h4>📝 Poor Grammar & Spelling</h4>
                  <p><strong>Look for:</strong> Weird capitalization, spelling mistakes, awkward phrasing</p>
                  <p><strong>Example:</strong> "Dear costumer, youre account need verification"</p>
                  <p><strong>Protection:</strong> Big companies have professional writers and editors!</p>
                </div>
              </div>

              <h3>Real vs Fake: Email Showdown! 🥊</h3>
              <div class="email-examples">
                <div class="email-example phishing">
                  <h4>❌ FAKE EMAIL (Phishing Attempt)</h4>
                  <div class="email-content">
                    <p><strong>From:</strong> Vodacom Security <security@vodacom-support.net></p>
                    <p><strong>Subject:</strong> URGENT: Your Account Will Be Suspended!</p>
                    <p>Dear Customer,</p>
                    <p>We detected suspicious activity on your account. You must verify your information IMMEDIATELY or your account will be suspended within 2 hours.</p>
                    <p><strong>👉 Click here to verify: http://vodacom-verify.secure-login.com</strong></p>
                    <p>Ignore this message at your own risk!</p>
                    <p>Vodacom Security Team</p>
                  </div>
                  <div class="analysis">
                    <h5>🚩 RED FLAGS:</h5>
                    <ul>
                      <li>Urgent/threatening language</li>
                      <li>Suspicious sender domain</li>
                      <li>HTTP link (not secure)</li>
                      <li>Generic greeting "Dear Customer"</li>
                      <li>No specific account details</li>
                    </ul>
                  </div>
                </div>

                <div class="email-example legitimate">
                  <h4>✅ REAL EMAIL (Legitimate)</h4>
                  <div class="email-content">
                    <p><strong>From:</strong> Vodacom Lesotho <noreply@vodacom.co.ls></p>
                    <p><strong>Subject:</strong> Monthly Statement Available</p>
                    <p>Hello [Your Name],</p>
                    <p>Your monthly statement for August 2024 is now available in your Vodacom account.</p>
                    <p>To view your statement, please log in to your account at: https://www.vodacom.co.ls/my-account</p>
                    <p>If you have any questions, please contact our customer service.</p>
                    <p>Best regards,<br>Vodacom Lesotho Team</p>
                  </div>
                  <div class="analysis">
                    <h5>✅ LEGIT SIGNS:</h5>
                    <ul>
                      <li>Professional tone, no urgency</li>
                      <li>Official company domain</li>
                      <li>HTTPS secure link</li>
                      <li>Personalized greeting</li>
                      <li>Clear, specific information</li>
                    </ul>
                  </div>
                </div>
              </div>

              <h3>Advanced Phishing Techniques 🎭</h3>
              <div class="advanced-techniques">
                <div class="technique">
                  <h4>🎯 Spear Phishing - Personalized Attacks</h4>
                  <p><strong>What it is:</strong> Highly targeted emails using your personal information</p>
                  <p><strong>Example:</strong> Email pretending to be from your principal mentioning your recent project</p>
                  <p><strong>Protection:</strong> Verify through other channels (call, visit in person)</p>
                </div>
                <div class="technique">
                  <h4>👥 CEO Fraud - Impersonating Authority</h4>
                  <p><strong>What it is:</strong> Emails pretending to be from school principals or company CEOs</p>
                  <p><strong>Example:</strong> "Urgent: I need you to buy gift cards for staff appreciation"</p>
                  <p><strong>Protection:</strong> Authority figures don't ask for money via email unexpectedly!</p>
                </div>
                <div class="technique">
                  <h4>💬 Social Media Phishing</h4>
                  <p><strong>What it is:</strong> Fake login pages for social media via DMs or comments</p>
                  <p><strong>Example:</strong> "Someone posted embarrassing photos of you - click to see"</p>
                  <p><strong>Protection:</strong> Never log in through links in messages!</p>
                </div>
              </div>

              <h3>Your Anti-Phishing Action Plan! 🛡️</h3>
              <div class="action-plan">
                <h4>When You Get a Sus Email:</h4>
                <div class="verification-steps">
                  <div class="step">
                    <h5>1. 🛑 STOP & THINK</h5>
                    <p>Don't click anything! Take a breath and assess the situation.</p>
                  </div>
                  <div class="step">
                    <h5>2. 🔍 CHECK THE DETAILS</h5>
                    <p>Examine sender address, links, grammar, and tone carefully.</p>
                  </div>
                  <div class="step">
                    <h5>3. 🏢 VERIFY INDEPENDENTLY</h5>
                    <p>Contact the organization directly using official contact info.</p>
                  </div>
                  <div class="step">
                    <h5>4. 🗑️ DELETE & REPORT</h5>
                    <p>If it's fake, delete it and report as phishing if possible.</p>
                  </div>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 GOLDEN RULE:</h4>
                <p>When in doubt, throw it out! Better to delete a legit email than fall for a scam! 🎯</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Phishing Detection Checklist.pdf',
              content: 'Quick reference guide to spot phishing attempts!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 3,
          title: "Social Media Safety Tricks 📱",
          type: "text",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Social Media Safety - Keep Your Profiles Secure! 🔒</h2>
              <p>Your social media is your digital home - let's make sure only the right people can visit! 🏠</p>
             
              <div class="info-box">
                <h3>🎯 Why Social Media Security Matters</h3>
                <p>Hackers LOVE social media because it's where we share personal info, photos, and connect with friends. Protect your:</p>
                <ul>
                  <li>📸 Private photos and memories</li>
                  <li>💬 Personal conversations and DMs</li>
                  <li>👥 Friend lists and connections</li>
                  <li>📍 Location data and check-ins</li>
                  <li>🎂 Personal info (birthday, school, etc.)</li>
                </ul>
              </div>

              <h3>Platform-Specific Security Settings 🛡️</h3>
              <div class="platform-tips">
                <div class="platform">
                  <h4>📘 Facebook Security</h4>
                  <ul>
                    <li>🔒 Set profile to "Friends" only</li>
                    <li>👀 Review tags before they appear</li>
                    <li>📍 Turn off location services</li>
                    <li>🔔 Enable login alerts</li>
                    <li>🚫 Limit past post visibility</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>📷 Instagram Protection</h4>
                  <ul>
                    <li>🔐 Make account private</li>
                    <li>👥 Approve followers manually</li>
                    <li>💬 Restrict DM requests</li>
                    <li>📍 Remove photo location data</li>
                    <li>🚫 Block suspicious accounts</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>💬 WhatsApp Safety</h4>
                  <ul>
                    <li>🔒 Enable two-step verification</li>
                    <li>👀 Last seen & profile photo privacy</li>
                    <li>📵 Block spam numbers immediately</li>
                    <li>🔐 Use fingerprint lock</li>
                    <li>🚫 Report suspicious messages</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>🎵 TikTok Security</h4>
                  <ul>
                    <li>🔐 Private account setting</li>
                    <li>👥 Filter comments and messages</li>
                    <li>📵 Block duet/stitch from strangers</li>
                    <li>📍 Disable precise location</li>
                    <li>🚫 Report inappropriate content</li>
                  </ul>
                </div>
              </div>

              <h3>Common Social Media Scams 🎣</h3>
              <div class="scams">
                <div class="scam">
                  <h4>🤥 Fake Profile Scams</h4>
                  <p><strong>How it works:</strong> Someone creates a fake profile of someone you know</p>
                  <p><strong>Goal:</strong> Gain your trust to get money or personal info</p>
                  <p><strong>Protection:</strong> Always verify through other channels before trusting</p>
                </div>
                <div class="scam">
                  <h4>🎁 "Free Stuff" Giveaways</h4>
                  <p><strong>How it works:</strong> Fake contests offering expensive prizes</p>
                  <p><strong>Goal:</strong> Get your personal information or payment details</p>
                  <p><strong>Protection:</strong> If it seems too good to be true, it probably is!</p>
                </div>
                <div class="scam">
                  <h4>💌 Romance Scams</h4>
                  <p><strong>How it works:</strong> Fake romantic interests building relationships online</p>
                  <p><strong>Goal:</strong> Eventually ask for money or compromising information</p>
                  <p><strong>Protection:</strong> Be wary of people you've never met in person</p>
                </div>
                <div class="scam">
                  <h4>📱 Quizzes & Personality Tests</h4>
                  <p><strong>How it works:</strong> Fun-looking quizzes that ask personal questions</p>
                  <p><strong>Goal:</strong> Collect security question answers and personal data</p>
                  <p><strong>Protection:</strong> Never share personal info in online quizzes</p>
                </div>
              </div>

              <h3>Smart Posting Guidelines 📝</h3>
              <div class="content-guidelines">
                <div class="guideline">
                  <h4>🤔 Think Before You Post</h4>
                  <p>Ask yourself: Would I want my future employer/teacher/parents to see this?</p>
                </div>
                <div class="guideline">
                  <h4>📍 Location Sharing Smarts</h4>
                  <p>Never post your real-time location. Wait until you've left to share photos.</p>
                </div>
                <div class="guideline">
                  <h4>🎂 Personal Info Protection</h4>
                  <p>Avoid sharing full birthdate, address, school schedule, or vacation plans.</p>
                </div>
                <div class="guideline">
                  <h4>📸 Photo Privacy</h4>
                  <p>Be careful with photos that show your home, car license plates, or valuables.</p>
                </div>
              </div>

              <h3>Friend Request Safety Rules 👥</h3>
              <div class="safety-rules">
                <div class="rule">
                  <h4>✅ Only Accept People You Know</h4>
                  <p>If you don't recognize them personally, don't accept the request!</p>
                </div>
                <div class="rule">
                  <h4>🔍 Check Mutual Friends</h4>
                  <p>Real friends usually have multiple mutual connections with you.</p>
                </div>
                <div class="rule">
                  <h4>📅 Look at Account Age</h4>
                  <p>Brand new accounts with few friends are often fake.</p>
                </div>
                <div class="rule">
                  <h4>🚫 When in Doubt, Block & Report</h4>
                  <p>Trust your instincts - if something feels off, block and report the account.</p>
                </div>
              </div>

              <div class="achievement">
                <h4>🏆 SOCIAL MEDIA NINJA ACHIEVED!</h4>
                <p>You now have the skills to protect your social media presence like a pro! 🎯</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Social Media Security Guide.pdf',
              content: 'Complete guide to securing all your social media accounts!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 4,
          title: "Real-World Scam Scenarios 🎭",
          type: "text",
          duration: "9 min",
          content: `
            <div class="learning-content">
              <h2>Real Scam Stories - Learn From Others' Experiences! 📖</h2>
              <p>Let's look at real scams that targeted Lesotho students and learn how to avoid them! 🇱🇸</p>
             
              <div class="info-box">
                <h3>🎯 True Stories from Lesotho Schools</h3>
                <p>These are REAL incidents that happened to students just like you. Learn their lessons so you don't make the same mistakes!</p>
              </div>

              <h3>Case Study 1: The "Scholarship" Scam 🎓</h3>
              <div class="case-study">
                <h4>📚 What Happened:</h4>
                <p>Maria, a Form C student, received an email claiming she won a "Ministry of Education Scholarship" worth M50,000. The email looked official with government logos.</p>
               
                <h4>🎣 The Hook:</h4>
                <ul>
                  <li>✅ "Congratulations! You've been selected for a full scholarship!"</li>
                  <li>⏰ "Limited time offer - confirm within 24 hours"</li>
                  <li>💰 "Small processing fee of M500 required via EcoCash"</li>
                  <li>🔒 "Secure verification needed - provide ID copy and bank details"</li>
                </ul>

                <h4>🚩 Red Flags Maria Missed:</h4>
                <ul>
                  <li>📧 Email from "ministryofeducation@yahoo.com" (not official .gov.ls)</li>
                  <li>🤔 Maria never applied for any scholarship</li>
                  <li>💸 Upfront payment request</li>
                  <li>📝 Poor grammar and spelling mistakes</li>
                  <li>⏰ Extreme time pressure</li>
                </ul>

                <h4>💡 The Happy Ending:</h4>
                <p>Maria showed the email to her ICT teacher who confirmed it was a scam. They reported it to the real Ministry of Education.</p>

                <h4>🎯 Lesson Learned:</h4>
                <p>Real scholarships don't ask for upfront payments! Always verify through official channels.</p>
              </div>

              <h3>Case Study 2: The "Online Job" Trap 💼</h3>
              <div class="case-study">
                <h4>📱 What Happened:</h4>
                <p>Thabo saw a WhatsApp message: "Earn M2000/week working from home! No experience needed!"</p>
               
                <h4>🎣 The Hook:</h4>
                <ul>
                  <li>💵 "Easy money for students"</li>
                  <li>🏠 "Work from your phone"</li>
                  <li>🎁 "Sign-up bonus available"</li>
                  <li>📞 "Quick registration via this link"</li>
                </ul>

                <h4>🚩 Red Flags Thabo Spotted:</h4>
                <ul>
                  <li>💰 Too good to be true earnings</li>
                  <li>🔗 Suspicious shortened URL</li>
                  <li>📝 Asked for ID photos and bank details</li>
                  <li>⏰ "Limited spots available" pressure</li>
                  <li>👥 Unknown company with no online presence</li>
                </ul>

                <h4>💡 Smart Response:</h4>
                <p>Thabo researched the company name and found scam reports online. He blocked the number and reported it.</p>

                <h4>🎯 Lesson Learned:</h4>
                <p>Real jobs don't come through random WhatsApp messages! Research companies before sharing info.</p>
              </div>

              <h3>Case Study 3: The "Account Verification" Scam 🔐</h3>
              <div class="case-study">
                <h4>📧 What Happened:</h4>
                <p>Lerato received a text: "Vodacom: Your account needs verification. Click link to avoid service interruption."</p>
               
                <h4>🎣 The Hook:</h4>
                <ul>
                  <li>⚠️ "Urgent: Service will be suspended"</li>
                  <li>🔗 "Verify now to maintain service"</li>
                  <li>📱 "Click here: vodacom-verify.co.ls"</li>
                  <li>🔒 "Secure verification process"</li>
                </ul>

                <h4>🚩 Red Flags Lerato Noticed:</h4>
                <ul>
                  <li>🌐 Fake domain (vodacom-verify.co.ls instead of vodacom.co.ls)</li>
                  <li>⏰ Unnecessary urgency</li>
                  <li>📧 Came from random phone number, not official Vodacom shortcode</li>
                  <li>🔗 Link went to fake login page</li>
                </ul>

                <h4>💡 Correct Action:</h4>
                <p>Lerato called Vodacom's official customer service who confirmed it was a scam. She deleted the message.</p>

                <h4>🎯 Lesson Learned:</h4>
                <p>Companies don't suspend services without proper notice. Always contact them directly.</p>
              </div>

              <h3>Your Scam Response Toolkit 🛠️</h3>
              <div class="response-options">
                <div class="option correct">
                  <h4>✅ DO THIS - Smart Responses</h4>
                  <ul>
                    <li>🛑 <strong>Stop and Think:</strong> Don't act immediately</li>
                    <li>🔍 <strong>Verify Independently:</strong> Contact the real organization</li>
                    <li>📱 <strong>Use Official Channels:</strong> Call known numbers, visit real websites</li>
                    <li>🚫 <strong>Don't Click Links:</strong> Type URLs manually</li>
                    <li>📞 <strong>Ask for Help:</strong> Consult teachers, parents, or IT support</li>
                  </ul>
                </div>
                <div class="option incorrect">
                  <h4>❌ DON'T DO THIS - Common Mistakes</h4>
                  <ul>
                    <li>⚡ Acting immediately due to urgency</li>
                    <li>🔗 Clicking links in suspicious messages</li>
                    <li>💳 Providing payment information</li>
                    <li>📸 Sending photos of IDs or documents</li>
                    <li>🔓 Sharing passwords or verification codes</li>
                  </ul>
                </div>
              </div>

              <h3>Scam Spotting Practice 🎯</h3>
              <div class="exercise">
                <h4>Test Your Scam Detection Skills!</h4>
                <p><strong>Scenario:</strong> You get an Instagram DM from a "modeling agency" saying you've been "discovered" and they want to sign you. They ask for:</p>
                <ul>
                  <li>📸 Professional photos (which they'll take for a fee)</li>
                  <li>💵 M1000 "registration fee"</li>
                  <li>🆔 Copy of your ID for "contract purposes"</li>
                  <li>⏰ Immediate decision - "other girls are waiting"</li>
                </ul>
                <p><strong>Is this legit? What would you do? 🤔</strong></p>
                <div class="learning-points">
                  <h5>💡 ANSWER: This is a SCAM! 🚨</h5>
                  <p><strong>Red Flags:</strong> Upfront fees, urgency, request for ID, too-good-to-be-true opportunity</p>
                  <p><strong>Smart Response:</strong> Block, report, and delete! Real agencies don't operate this way.</p>
                </div>
              </div>

              <div class="moral-of-story">
                <h4>📖 THE BOTTOM LINE:</h4>
                <p>Scammers are getting smarter, but YOU can get even smarter! Always verify, never trust unsolicited offers! 🎯</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Real Scam Examples Guide.pdf',
              content: 'Collection of real scam attempts with analysis!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 5,
          title: "Social Engineering Quiz! 🧠",
          type: "quiz",
          duration: "10 min",
          content: `
            <div class="learning-content">
              <h2>Scam Spotting Quiz - Test Your Skills! 🎯</h2>
             
              <div class="info-box">
                <h3>🧠 Show Off Your Scam Detection Knowledge!</h3>
                <p>This quiz will test everything you've learned about spotting and avoiding social engineering attacks! 🚀</p>
              </div>

              <h3>Multiple Choice Questions</h3>
              <div class="quiz-questions">
                <div class="question">
                  <h4>1. What is social engineering? 🎭</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q1" value="hacking" />
                      Breaking into computer systems with code 🖥️
                    </label>
                    <label>
                      <input type="radio" name="q1" value="psychological" />
                      Using psychology to trick people into revealing information 🧠
                    </label>
                    <label>
                      <input type="radio" name="q1" value="physical" />
                      Physically stealing computers and devices 💻
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>2. Which of these is a red flag in a suspicious email? 🚩</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q2" value="professional" />
                      Professional logo and branding 🎨
                    </label>
                    <label>
                      <input type="radio" name="q2" value="urgent" />
                      Urgent language demanding immediate action ⏰
                    </label>
                    <label>
                      <input type="radio" name="q2" value="friendly" />
                      Friendly greeting with your name 👋
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>3. You receive a phone call from "Microsoft Support" saying your computer has a virus. What should you do? 📞</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q3" value="follow" />
                      Follow their instructions to fix the computer 🛠️
                    </label>
                    <label>
                      <input type="radio" name="q3" value="giveinfo" />
                      Give them remote access to check your computer 🔓
                    </label>
                    <label>
                      <input type="radio" name="q3" value="hangup" />
                      Hang up and contact Microsoft directly yourself 📱
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>4. What's the safest approach to social media privacy? 🔒</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q4" value="public" />
                      Keep everything public to make new friends 🌐
                    </label>
                    <label>
                      <input type="radio" name="q4" value="privacy" />
                      Use strict privacy settings and be careful what you share 🛡️
                    </label>
                    <label>
                      <input type="radio" name="q4" value="location" />
                      Share your real-time location with all followers 📍
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>5. A friend messages you urgently asking for money via WhatsApp. What should you do? 💬</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q5" value="send" />
                      Send the money immediately to help your friend 💸
                    </label>
                    <label>
                      <input type="radio" name="q5" value="ignore" />
                      Ignore the message completely 🙈
                    </label>
                    <label>
                      <input type="radio" name="q5" value="contact" />
                      Contact your friend through another method to verify 📞
                    </label>
                  </div>
                </div>
              </div>

              <h3>Scenario Analysis</h3>
              <div class="scenario-questions">
                <div class="scenario-question">
                  <h4>Scenario: The "Free Smartphone" Text 📱</h4>
                  <p>You receive a text: "CONGRATULATIONS! You won a FREE iPhone 15! Click here to claim: bit.ly/free-iphone-offer"</p>
                  <p><strong>What are the red flags and what should you do? 🤔</strong></p>
                  <textarea
                    placeholder="Type your analysis here... ✍️"
                    rows="4"
                    style="width: 100%; padding: 12px; border: 2px solid #ff6b6b; border-radius: 10px; font-family: inherit; resize: vertical; background: #fff9f9;"
                  ></textarea>
                </div>
              </div>

              <h3>Your Personal Scam Defense Plan! 🛡️</h3>
              <div class="practical-exercise">
                <h4>Create Your Anti-Scam Strategy</h4>
                <p>Based on what you've learned, outline your personal approach to avoiding scams:</p>
               
                <div class="plan-section">
                  <textarea
                    placeholder="My Scam Defense Plan: 🎯\n1. I will always verify suspicious messages by: [Your method] 🔍\n2. My rule for social media privacy is: [Your rule] 🔒\n3. When I get urgent requests for money/info, I will: [Your action] ⏰\n4. I will help protect my friends by: [Your plan] 👥"
                    rows="6"
                    style="width: 100%; padding: 12px; border: 2px solid #6c5ce7; border-radius: 10px; font-family: inherit; resize: vertical; background: #f0f4ff;"
                  ></textarea>
                </div>
              </div>

              <div class="quiz-submission">
                <button
                  onClick={submitQuizAnswers}
                  disabled={loading}
                  style="padding: 15px 30px; background: linear-gradient(45deg, #fd79a8, #fdcb6e); color: white; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(253, 121, 168, 0.4);"
                >
                  {loading ? 'Submitting... ⏳' : 'Submit Quiz Answers! 🎯'}
                </button>
                {loading && (
                  <p style="color: #7f8c8d; font-size: 14px; margin-top: 10px;">
                    Saving your scam-spotting skills... 🕵️‍♀️
                  </p>
                )}
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Social Engineering Defense Guide.pdf',
              content: 'Complete guide to protecting yourself from all types of scams!',
              downloadUrl: '#'
            }
          ]
        }
      ]
    },
    // MODULE 4: Mobile Security
    4: {
      title: "📱 Mobile Security Mastery",
      description: "Protect your smartphone and mobile life from digital threats! 🛡️",
      totalSections: 5,
      sections: [
        {
          id: 1,
          title: "Smartphone Security Basics 📲",
          type: "text",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Your Phone = Your Digital Life! Protect It! 🌟</h2>
              <p>Your smartphone contains your entire world - let's make sure it stays safe and secure! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 Why Phone Security is CRITICAL</h3>
                <p>Think about what's on your phone right now:</p>
                <ul>
                  <li>💬 All your WhatsApp, Instagram, TikTok messages</li>
                  <li>📸 Personal photos and videos</li>
                  <li>🏦 Mobile banking and EcoCash apps</li>
                  <li>📧 Email accounts (recovery for everything!)</li>
                  <li>🎮 Games with purchased items</li>
                  <li>📚 School notes and assignments</li>
                  <li>📍 Your location history</li>
                </ul>
              </div>

              <h3>Essential Phone Security Settings ⚙️</h3>
              <div class="security-settings">
                <div class="setting">
                  <h4>🔒 Screen Lock - Your First Defense</h4>
                  <p><strong>Why:</strong> Prevents unauthorized access if you lose your phone</p>
                  <p><strong>Best Options:</strong></p>
                  <ul>
                    <li>👆 Fingerprint scanner (fast and secure)</li>
                    <li>😊 Face recognition (convenient)</li>
                    <li>🔢 Strong PIN (6+ digits)</li>
                    <li>🎨 Pattern lock (make it complex!)</li>
                  </ul>
                  <p><strong>❌ Avoid:</strong> Simple patterns, 1234, birthday dates</p>
                </div>
                <div class="setting">
                  <h4>📲 App Permissions - Control Your Data</h4>
                  <p><strong>Why:</strong> Apps shouldn't access everything on your phone!</p>
                  <p><strong>Check These Permissions:</strong></p>
                  <ul>
                    <li>📍 Location (only when using app)</li>
                    <li>📞 Contacts (does this game need your contacts?)</li>
                    <li>🎤 Microphone (be careful with this!)</li>
                    <li>📷 Camera (only when necessary)</li>
                    <li>💾 Storage (limit access to personal files)</li>
                  </ul>
                </div>
                <div class="setting">
                  <h4>🔄 Updates - Security Patches</h4>
                  <p><strong>Why:</strong> Updates fix security holes that hackers exploit</p>
                  <p><strong>Update Regularly:</strong></p>
                  <ul>
                    <li>📱 Operating system (Android/iOS)</li>
                    <li>🎮 All your apps</li>
                    <li>🛡️ Security apps and antivirus</li>
                  </ul>
                  <p><strong>💡 Tip:</strong> Enable auto-updates for convenience!</p>
                </div>
              </div>

              <h3>Mobile Threat Landscape 🦠</h3>
              <div class="threats">
                <div class="threat">
                  <h4>📥 Malicious Apps</h4>
                  <p><strong>What:</strong> Apps that look legitimate but contain malware</p>
                  <p><strong>Example:</strong> "Free game cheat" apps that steal your data</p>
                  <p><strong>Protection:</strong> Only download from official app stores</p>
                </div>
                <div class="threat">
                  <h4>📡 Fake WiFi Networks</h4>
                  <p><strong>What:</strong> Hackers create fake "Free WiFi" to intercept your data</p>
                  <p><strong>Example:</strong> "Maseru Mall Free WiFi" set up by criminals</p>
                  <p><strong>Protection:</strong> Avoid public WiFi for sensitive activities</p>
                </div>
                <div class="threat">
                  <h4>💬 Smishing (SMS Phishing)</h4>
                  <p><strong>What:</strong> Fake text messages with malicious links</p>
                  <p><strong>Example:</strong> "Your delivery is ready - track package here"</p>
                  <p><strong>Protection:</strong> Never click links in suspicious texts</p>
                </div>
                <div class="threat">
                  <h4>🔋 Juice Jacking</h4>
                  <p><strong>What:</strong> Malicious public charging stations</p>
                  <p><strong>Example:</strong> USB ports that install malware while charging</p>
                  <p><strong>Protection:</strong> Use wall outlets or bring your own charger</p>
                </div>
              </div>

              <h3>Your Mobile Security Checklist ✅</h3>
              <div class="checklist">
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">📱</span>
                  <span><strong>Screen lock enabled</strong> (fingerprint/PIN/pattern)</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔄</span>
                  <span><strong>Regular updates</strong> installed for OS and apps</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">📲</span>
                  <span><strong>App permissions reviewed</strong> and restricted</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🛡️</span>
                  <span><strong>Find My Device</strong> feature activated</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔐</span>
                  <span><strong>Two-factor authentication</strong> enabled on important apps</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">💾</span>
                  <span><strong>Regular backups</strong> of important data</span>
                </div>
              </div>

              <h3>What to Do If Your Phone is Lost/Stolen 🆘</h3>
              <div class="emergency-plan">
                <h4>🚨 Immediate Action Steps:</h4>
                <div class="steps">
                  <div class="step">
                    <h5>1. 📞 Remotely Lock Your Phone</h5>
                    <p>Use "Find My Device" (Android) or "Find My" (iPhone) to lock it immediately</p>
                  </div>
                  <div class="step">
                    <h5>2. 🏦 Contact Your Bank</h5>
                    <p>Freeze mobile banking and EcoCash if you had them installed</p>
                  </div>
                  <div class="step">
                    <h5>3. 📧 Change Passwords</h5>
                    <p>Update passwords for email, social media, and important accounts</p>
                  </div>
                  <div class="step">
                    <h5>4. 📱 Contact Your Provider</h5>
                    <p>Call Vodacom/Econet to block the SIM card</p>
                  </div>
                  <div class="step">
                    <h5>5. 👮 Report to Police</h5>
                    <p>File a report for insurance and tracking purposes</p>
                  </div>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 MOBILE SECURITY PRO TIP:</h4>
                <p>Set up emergency contacts on your lock screen! This helps good samaritans return your phone if found! 📞</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Mobile Security Checklist.pdf',
              content: 'Complete guide to securing your smartphone!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 2,
          title: "App Security & Permissions 🔐",
          type: "text",
          duration: "7 min",
          content: `
            <div class="learning-content">
              <h2>App Safety - Not All Apps Are Your Friends! 🤔</h2>
              <p>Learn to spot sketchy apps and control what they can access on your phone! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 Why App Security Matters</h3>
                <p>Every app you install could potentially:</p>
                <ul>
                  <li>📍 Track your location 24/7</li>
                  <li>📞 Access your contacts and call history</li>
                  <li>📷 Use your camera and microphone</li>
                  <li>💬 Read your messages and emails</li>
                  <li>🛒 See your shopping and browsing habits</li>
                  <li>💳 Access your financial information</li>
                </ul>
              </div>

              <h3>Safe App Download Practices 📥</h3>
              <div class="download-practices">
                <div class="practice">
                  <h4>✅ Official App Stores Only</h4>
                  <p><strong>Use:</strong> Google Play Store (Android) or App Store (iPhone)</p>
                  <p><strong>Avoid:</strong> Third-party app stores, APK downloads from websites</p>
                  <p><strong>Why:</strong> Official stores scan apps for malware before listing</p>
                </div>
                <div class="practice">
                  <h4>✅ Check App Reviews & Ratings</h4>
                  <p><strong>Look for:</strong> Many reviews (1000+), high ratings (4+ stars)</p>
                  <p><strong>Read:</strong> Recent reviews mentioning security or performance issues</p>
                  <p><strong>Avoid:</strong> Apps with few reviews or many 1-star ratings</p>
                </div>
                <div class="practice">
                  <h4>✅ Research the Developer</h4>
                  <p><strong>Check:</strong> Developer name and other apps they've created</p>
                  <p><strong>Look for:</strong> Established companies with good reputation</p>
                  <p><strong>Avoid:</strong> Unknown developers with suspicious app names</p>
                </div>
                <div class="practice">
                  <h4>✅ Check Download Numbers</h4>
                  <p><strong>Good sign:</strong> 1 million+ downloads for popular apps</p>
                  <p><strong>Warning:</strong> Brand new apps with very few downloads</p>
                  <p><strong>Note:</strong> Legit new apps from known companies are okay</p>
                </div>
              </div>

              <h3>Permission Management Masterclass 🎯</h3>
              <div class="permission-guide">
                <h4>Understanding Common Permissions</h4>
               
                <div class="permission-category">
                  <h5>📍 Location Access</h5>
                  <p><strong>When needed:</strong> Maps, food delivery, ride-sharing apps</p>
                  <p><strong>When suspicious:</strong> Calculator, flashlight, note-taking apps</p>
                  <p><strong>Best setting:</strong> "Only while using the app" or "Ask every time"</p>
                </div>

                <div class="permission-category">
                  <h5>📞 Contacts Access</h5>
                  <p><strong>When needed:</strong> Messaging apps, social media</p>
                  <p><strong>When suspicious:</strong> Games, utility apps, wallpaper apps</p>
                  <p><strong>Ask yourself:</strong> Why does this game need my contacts?</p>
                </div>

                <div class="permission-category">
                  <h5>📷 Camera & Microphone</h5>
                  <p><strong>When needed:</strong> Video calls, photo editing, social media</p>
                  <p><strong>When suspicious:</strong> Most games, productivity apps</p>
                  <p><strong>Security tip:</strong> Cover your camera when not in use</p>
                </div>

                <div class="permission-category">
                  <h5>💾 Storage Access</h5>
                  <p><strong>When needed:</strong> File managers, photo apps, document editors</p>
                  <p><strong>When suspicious:</strong> Simple games, calculator apps</p>
                  <p><strong>Limit:</strong> Only grant access to specific folders if possible</p>
                </div>
              </div>

              <h3>Red Flags in App Behavior 🚩</h3>
              <div class="red-flags">
                <div class="flag">
                  <h4>🔋 Excessive Battery Drain</h4>
                  <p>If an app uses too much battery, it might be running background tasks it shouldn't</p>
                </div>
                <div class="flag">
                  <h4>📡 High Data Usage</h4>
                  <p>Apps sending large amounts of data could be uploading your personal information</p>
                </div>
                <div class="flag">
                  <h4>📢 Too Many Ads</h4>
                  <p>Excessive ads, especially pop-ups, can indicate malicious ad networks</p>
                </div>
                <div class="flag">
                  <h4>🚀 Performance Issues</h4>
                  <p>If your phone slows down after installing an app, it might be mining cryptocurrency</p>
                </div>
                <div class="flag">
                  <h4>🔔 Strange Notifications</h4>
                  <p>Unexpected notifications about "security alerts" or "prizes" are usually scams</p>
                </div>
              </div>

              <h3>App Security Settings by Platform 🔧</h3>
              <div class="platform-settings">
                <div class="platform">
                  <h4>🤖 Android Security</h4>
                  <ul>
                    <li>⚙️ <strong>Settings > Apps > [App Name] > Permissions</strong></li>
                    <li>🛡️ <strong>Play Protect:</strong> Settings > Security > Play Protect</li>
                    <li>🔍 <strong>Unknown Sources:</strong> Don't allow app installs from unknown sources</li>
                    <li>📊 <strong>Data Usage:</strong> Monitor which apps use most data</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>🍎 iOS Security</h4>
                  <ul>
                    <li>⚙️ <strong>Settings > Privacy & Security > [Permission Type]</strong></li>
                    <li>📱 <strong>App Tracking Transparency:</strong> Control which apps can track you</li>
                    <li>🛡️ <strong>App Store Privacy Labels:</strong> Check before downloading</li>
                    <li>🔒 <strong>Lockdown Mode:</strong> Extreme protection (Settings > Privacy & Security)</li>
                  </ul>
                </div>
              </div>

              <h3>Regular App Maintenance 🧹</h3>
              <div class="maintenance">
                <div class="task">
                  <h4>🔄 Update Apps Regularly</h4>
                  <p>Security patches fix vulnerabilities. Enable auto-updates when possible.</p>
                </div>
                <div class="task">
                  <h4>🗑️ Delete Unused Apps</h4>
                  <p>Every app is a potential security risk. Remove apps you no longer use.</p>
                </div>
                <div class="task">
                  <h4>📊 Review Permissions Periodically</h4>
                  <p>Check app permissions every few months and revoke unnecessary access.</p>
                </div>
                <div class="task">
                  <h4>🔍 Monitor App Behavior</h4>
                  <p>Watch for unusual battery drain, data usage, or performance issues.</p>
                </div>
              </div>

              <div class="fun-fact">
                <h4>🎊 DID YOU KNOW?</h4>
                <p>The average smartphone user has 80 apps installed but only uses about 9 daily! Clean up your unused apps for better security! 📱</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'App Security Guide.pdf',
              content: 'Complete guide to safe app usage and permission management!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 3,
          title: "Public WiFi Dangers & VPNs 📡",
          type: "text",
          duration: "6 min",
          content: `
            <div class="learning-content">
              <h2>Public WiFi - Convenient but DANGEROUS! ⚠️</h2>
              <p>Learn why free WiFi can cost you your privacy and how to stay safe! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 The Hidden Dangers of Public WiFi</h3>
                <p>That "Free WiFi" at the mall, cafe, or school might be watching everything you do:</p>
                <ul>
                  <li>🔍 <strong>Data Snooping:</strong> Hackers can see your passwords, messages, everything!</li>
                  <li>🎣 <strong>Fake Networks:</strong> "Starbucks FREE WiFi" might be set up by criminals</li>
                  <li>🦠 <strong>Malware Distribution:</strong> Infected networks can install malware on your device</li>
                  <li>👥 <strong>Man-in-the-Middle Attacks:</strong> Hackers intercept your communications</li>
                  <li>📸 <strong>Session Hijacking:</strong> They can take over your logged-in accounts</li>
                </ul>
              </div>

              <h3>Public WiFi Risks in Lesotho 🇱🇸</h3>
              <div class="local-risks">
                <div class="risk">
                  <h4>🏬 Shopping Malls & Cafes</h4>
                  <p><strong>Places:</strong> Maseru Mall, Pioneer Mall, cafes with free WiFi</p>
                  <p><strong>Risk:</strong> Fake networks with similar names to legitimate ones</p>
                  <p><strong>Example:</strong> "Pioneer Mall WiFi" vs "Pioneer Mall Free WiFi"</p>
                </div>
                <div class="risk">
                  <h4>🏫 Schools & Universities</h4>
                  <p><strong>Places:</strong> Campus WiFi networks</p>
                  <p><strong>Risk:</strong> Other students might set up rogue access points</p>
                  <p><strong>Protection:</strong> Use official school networks only</p>
                </div>
                <div class="risk">
                  <h4>🚌 Public Transport Hubs</h4>
                  <p><strong>Places:</strong> Bus stations, taxi ranks</p>
                  <p><strong>Risk:</strong> Completely unsecured networks with no protection</p>
                  <p><strong>Warning:</strong> Avoid these networks completely!</p>
                </div>
              </div>

              <h3>Safe Public WiFi Practices ✅</h3>
              <div class="safe-practices">
                <div class="practice">
                  <h4>🔒 Use Mobile Data for Sensitive Tasks</h4>
                  <p><strong>When on public WiFi, avoid:</strong></p>
                  <ul>
                    <li>🏦 Online banking and EcoCash</li>
                    <li>🛒 Shopping with credit cards</li>
                    <li>📧 Accessing important email</li>
                    <li>🔐 Logging into sensitive accounts</li>
                  </ul>
                  <p><strong>Better:</strong> Use your mobile data for these activities</p>
                </div>
                <div class="practice">
                  <h4>🌐 Verify Network Names</h4>
                  <p><strong>Always confirm:</strong> Ask staff for the exact WiFi network name</p>
                  <p><strong>Look for:</strong> Official signage with network details</p>
                  <p><strong>Avoid:</strong> Networks with "FREE" in the name</p>
                </div>
                <div class="practice">
                  <h4>🚫 Forget Networks After Use</h4>
                  <p><strong>Prevent auto-connect:</strong> Tell your device to forget public networks</p>
                  <p><strong>Why:</strong> Stops your phone from automatically connecting to fake versions later</p>
                  <p><strong>How:</strong> WiFi settings > tap network > "Forget"</p>
                </div>
                <div class="practice">
                  <h4>📵 Turn Off WiFi When Not Using</h4>
                  <p><strong>Prevent tracking:</strong> Your phone broadcasts looking for known networks</p>
                  <p><strong>Stop auto-connect:</strong> Hackers can't trick your phone if WiFi is off</p>
                  <p><strong>Bonus:</strong> Saves battery life! 🔋</p>
                </div>
              </div>

              <h3>VPNs - Your WiFi Bodyguard! 🛡️</h3>
              <div class="vpn-guide">
                <h4>What is a VPN and Why You Need One</h4>
                <p><strong>VPN (Virtual Private Network)</strong> creates an encrypted tunnel for your internet traffic, making it unreadable to hackers on public WiFi.</p>
               
                <div class="vpn-benefits">
                  <div class="benefit">
                    <h5>🔒 Encryption</h5>
                    <p>Scrambles your data so hackers can't read it</p>
                  </div>
                  <div class="benefit">
                    <h5>🌍 Privacy</h5>
                    <p>Hides your online activities from the network owner</p>
                  </div>
                  <div class="benefit">
                    <h5>📡 Security</h5>
                    <p>Protects against man-in-the-middle attacks</p>
                  </div>
                  <div class="benefit">
                    <h5>🚀 Access</h5>
                    <p>Can access content that might be restricted on certain networks</p>
                  </div>
                </div>
              </div>

              <h3>Free vs Paid VPNs 💰</h3>
              <div class="vpn-comparison">
                <div class="vpn-type">
                  <h4>❌ Free VPNs (Be Careful!)</h4>
                  <p><strong>Pros:</strong> No cost, easy to use</p>
                  <p><strong>Cons:</strong></p>
                  <ul>
                    <li>📊 Often sell your data to make money</li>
                    <li>🐌 Slow speeds and data limits</li>
                    <li>🛡️ Weak security and encryption</li>
                    <li>📱 May contain malware</li>
                  </ul>
                  <p><strong>Recommendation:</strong> Avoid most free VPNs</p>
                </div>
                <div class="vpn-type">
                  <h4>✅ Paid VPNs (Recommended)</h4>
                  <p><strong>Pros:</strong></p>
                  <ul>
                    <li>🔒 Strong encryption and security</li>
                    <li>🚀 Fast speeds, no data limits</li>
                    <li>📊 No-log policies (they don't track you)</li>
                    <li>🎯 Reliable connections</li>
                  </ul>
                  <p><strong>Cost:</strong> Usually $3-10 per month</p>
                  <p><strong>Good Options:</strong> NordVPN, ExpressVPN, ProtonVPN</p>
                </div>
              </div>

              <h3>How to Use a VPN Properly 📱</h3>
              <div class="vpn-usage">
                <div class="step">
                  <h4>1. Choose a Reputable VPN</h4>
                  <p>Research and select a trusted paid VPN service</p>
                </div>
                <div class="step">
                  <h4>2. Install the App</h4>
                  <p>Download from official app stores only</p>
                </div>
                <div class="step">
                  <h4>3. Connect Before Using Public WiFi</h4>
                  <p>Always turn on VPN BEFORE connecting to public networks</p>
                </div>
                <div class="step">
                  <h4>4. Use Kill Switch Feature</h4>
                  <p>Enable "kill switch" to block internet if VPN disconnects</p>
                </div>
                <div class="step">
                  <h4>5. Disconnect When Done</h4>
                  <p>Turn off VPN when back on trusted networks (home/school)</p>
                </div>
              </div>

              <h3>When You MUST Use Public WiFi 🆘</h3>
              <div class="emergency-tips">
                <h4>If you have no choice but to use public WiFi:</h4>
                <div class="tips">
                  <div class="tip">
                    <h5>🔒 Use HTTPS Websites</h5>
                    <p>Look for 🔒 in address bar - indicates encrypted connection</p>
                  </div>
                  <div class="tip">
                    <h5>📧 Avoid Email & Social Media</h5>
                    <p>Wait until you have secure connection for sensitive accounts</p>
                  </div>
                  <div class="tip">
                    <h5>🏦 Never Do Banking</h5>
                    <p>Mobile banking apps are safer than websites, but still risky</p>
                  </div>
                  <div class="tip">
                    <h5>🔓 Log Out After Use</h5>
                    <p>Always log out of accounts when finished</p>
                  </div>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 PUBLIC WiFi GOLDEN RULE:</h4>
                <p>Treat all public WiFi as potentially hostile! Assume someone is watching and act accordingly! 👀</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Public WiFi Safety Guide.pdf',
              content: 'Complete guide to staying safe on public networks!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 4,
          title: "Mobile Payment Security 💳",
          type: "text",
          duration: "7 min",
          content: `
            <div class="learning-content">
              <h2>Mobile Money Safety - Protect Your Cash! 💰</h2>
              <p>EcoCash, MPesa, and mobile banking are convenient but need proper security! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 Why Mobile Payment Security is VITAL</h3>
                <p>In Lesotho, mobile money is EVERYTHING! Protect your:</p>
                <ul>
                  <li>💵 Hard-earned money in your EcoCash account</li>
                  <li>🏦 Bank accounts linked to mobile apps</li>
                  <li>🔐 Personal identification information</li>
                  <li>📱 Access to your financial life</li>
                  <li>👥 Family members who might be affected</li>
                </ul>
              </div>

              <h3>Common Mobile Payment Scams in Lesotho 🎣</h3>
              <div class="scams">
                <div class="scam">
                  <h4>📞 Fake Customer Service Calls</h4>
                  <p><strong>How it works:</strong> Scammers pretend to be from EcoCash/Vodacom</p>
                  <p><strong>Tactic:</strong> "Your account has issues, we need your PIN to fix it"</p>
                  <p><strong>Truth:</strong> NEVER give your PIN to anyone, ever!</p>
                </div>
                <div class="scam">
                  <h4>💬 Phishing Messages</h4>
                  <p><strong>How it works:</strong> Fake texts about "suspicious activity" on your account</p>
                  <p><strong>Tactic:</strong> "Click here to verify your account" with fake link</p>
                  <p><strong>Protection:</strong> EcoCash never sends verification links via SMS</p>
                </div>
                <div class="scam">
                  <h4>🎁 Fake Giveaways</h4>
                  <p><strong>How it works:</strong> "You won M5000! Send M50 to claim your prize"</p>
                  <p><strong>Tactic:</strong> Small payment to "process" large fake winnings</p>
                  <p><strong>Reality:</strong> Legitimate prizes don't require upfront payments</p>
                </div>
                <div class="scam">
                  <h4>👥 "Help Me" Scams</h4>
                  <p><strong>How it works:</strong> Strangers asking to "borrow" airtime or money</p>
                  <p><strong>Tactic:</strong> Emotional stories to trick you into sending money</p>
                  <p><strong>Rule:</strong> Never send money to people you don't know personally</p>
                </div>
              </div>

              <h3>EcoCash Security Best Practices ✅</h3>
              <div class="ecocash-security">
                <div class="practice">
                  <h4>🔒 PIN Protection</h4>
                  <ul>
                    <li>🚫 <strong>Never share</strong> your EcoCash PIN with anyone</li>
                    <li>🔢 <strong>Use a strong PIN</strong> that's not your birthday or simple sequence</li>
                    <li>📵 <strong>Don't write it down</strong> where others can see it</li>
                    <li>👀 <strong>Cover the keypad</strong> when entering your PIN in public</li>
                    <li>🔄 <strong>Change regularly</strong> every 3-6 months</li>
                  </ul>
                </div>
                <div class="practice">
                  <h4>📱 App Security</h4>
                  <ul>
                    <li>🔐 <strong>Use app lock</strong> or fingerprint to protect the EcoCash app</li>
                    <li>📲 <strong>Official app only</strong> - download from Google Play Store</li>
                    <li>🔄 <strong>Keep updated</strong> with the latest version</li>
                    <li>🚫 <strong>Log out</strong> after each session</li>
                    <li>📧 <strong>Secure your email</strong> used for account recovery</li>
                  </ul>
                </div>
                <div class="practice">
                  <h4>💸 Transaction Safety</h4>
                  <ul>
                    <li>👁️ <strong>Verify recipient</strong> before sending money</li>
                    <li>📊 <strong>Check transactions</strong> regularly for suspicious activity</li>
                    <li>📞 <strong>Save correct numbers</strong> for frequent recipients</li>
                    <li>⏰ <strong>Set limits</strong> on transaction amounts if possible</li>
                    <li>📋 <strong>Keep records</strong> of important transactions</li>
                  </ul>
                </div>
              </div>

              <h3>Mobile Banking Security 🏦</h3>
              <div class="banking-security">
                <div class="security-measure">
                  <h4>🔐 Two-Factor Authentication</h4>
                  <p><strong>Enable:</strong> SMS codes, authenticator apps, or biometric verification</p>
                  <p><strong>Why:</strong> Adds extra layer beyond just password</p>
                  <p><strong>Example:</strong> Standard Bank, Nedbank apps support 2FA</p>
                </div>
                <div class="security-measure">
                  <h4>📱 Secure Device Practices</h4>
                  <p><strong>Use:</strong> Phone lock (fingerprint/face ID/PIN)</p>
                  <p><strong>Avoid:</strong> Banking on public WiFi networks</p>
                  <p><strong>Install:</strong> Official banking apps only from app stores</p>
                </div>
                <div class="security-measure">
                  <h4>👀 Transaction Monitoring</h4>
                  <p><strong>Enable:</strong> Push notifications for all transactions</p>
                  <p><strong>Review:</strong> Statements regularly for unauthorized activity</p>
                  <p><strong>Report:</strong> Suspicious transactions immediately</p>
                </div>
              </div>

              <h3>USSD vs App Security 📞</h3>
              <div class="payment-methods">
                <div class="method">
                  <h4>📞 USSD (*144#) - Basic but Widely Available</h4>
                  <p><strong>Security Features:</strong></p>
                  <ul>
                    <li>✅ Works on all phones (even non-smartphones)</li>
                    <li✅ No app to install or update</li>
                    <li>❌ Session timeout (auto-logout)</li>
                  </ul>
                  <p><strong>Security Risks:</strong></p>
                  <ul>
                    <li>❌ PIN entered via keypad (shoulder surfing risk)</li>
                    <li>❌ No biometric authentication</li>
                    <li>❌ Limited transaction monitoring</li>
                  </ul>
                </div>
                <div class="method">
                  <h4>📱 Mobile App - More Secure Option</h4>
                  <p><strong>Security Features:</strong></p>
                  <ul>
                    <li>✅ Biometric login (fingerprint/face ID)</li>
                    <li>✅ Encrypted data transmission</li>
                    <li>✅ Transaction history and monitoring</li>
                    <li>✅ Push notifications for activity</li>
                  </ul>
                  <p><strong>Recommendation:</strong> Use the app whenever possible for better security</p>
                </div>
              </div>

              <h3>What to Do If You're Scammed 🆘</h3>
              <div class="emergency-response">
                <h4>🚨 Immediate Action Steps:</h4>
                <div class="steps">
                  <div class="step">
                    <h5>1. 📱 Contact Provider Immediately</h5>
                    <p>Call EcoCash (22322) or your bank's fraud department RIGHT AWAY</p>
                  </div>
                  <div class="step">
                    <h5>2. 🔒 Freeze Your Account</h5>
                    <p>Ask them to temporarily block your account to prevent further losses</p>
                  </div>
                  <div class="step">
                    <h5>3. 🔄 Change PIN/Password</h5>
                    <p>Update your security credentials once account is secured</p>
                  </div>
                  <div class="step">
                    <h5>4. 📝 Report to Police</h5>
                    <p>File a report at your local police station for official record</p>
                  </div>
                  <div class="step">
                    <h5>5. 👥 Warn Others</h5>
                    <p>Share your experience to help friends and family avoid similar scams</p>
                  </div>
                </div>
              </div>

              <h3>Mobile Payment Security Checklist ✅</h3>
              <div class="checklist">
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔒</span>
                  <span><strong>Strong unique PIN</strong> that's not shared with anyone</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">📱</span>
                  <span><strong>Official apps only</strong> from app stores</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">👀</span>
                  <span><strong>Regular monitoring</strong> of transaction history</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">📞</span>
                  <span><strong>Immediate reporting</strong> of suspicious activity</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🚫</span>
                  <span><strong>No public WiFi</strong> for financial transactions</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔔</span>
                  <span><strong>Transaction alerts</strong> enabled for all activity</span>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 MOBILE MONEY GOLDEN RULE:</h4>
                <p>Your PIN is like the key to your house - never give it to anyone, for any reason! 🗝️</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Mobile Payment Security Guide.pdf',
              content: 'Complete guide to securing EcoCash and mobile banking!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 5,
          title: "Mobile Security Quiz! 📲",
          type: "quiz",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Mobile Security Quiz - Test Your Phone Safety Skills! 🎯</h2>
             
              <div class="info-box">
                <h3>🧠 Show Off Your Mobile Security Knowledge!</h3>
                <p>This quiz will test everything you've learned about protecting your smartphone and mobile payments! 🚀</p>
              </div>

              <h3>Multiple Choice Questions</h3>
              <div class="quiz-questions">
                <div class="question">
                  <h4>1. What's the most secure screen lock method? 🔒</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q1" value="simple" />
                      Simple 4-digit PIN (1234) 🔢
                    </label>
                    <label>
                      <input type="radio" name="q1" value="strong" />
                      Fingerprint or face recognition 👆
                    </label>
                    <label>
                      <input type="radio" name="q1" value="none" />
                      No lock (for convenience) 🚫
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>2. How often should you update your apps? 🔄</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q2" value="never" />
                      Never - if it works, don't fix it 🛑
                    </label>
                    <label>
                      <input type="radio" name="q2" value="monthly" />
                      Regularly, as updates become available 📅
                    </label>
                    <label>
                      <input type="radio" name="q2" value="yearly" />
                      Once a year is enough 🎉
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>3. What's the safest way to use public WiFi? 📡</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q3" value="direct" />
                      Connect directly for best speed ⚡
                    </label>
                    <label>
                      <input type="radio" name="q3" value="vpn" />
                      Use a VPN to encrypt your connection 🛡️
                    </label>
                    <label>
                      <input type="radio" name="q3" value="avoid" />
                      Avoid public WiFi completely 🚫
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>4. When should you share your EcoCash PIN? 📱</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q4" value="friends" />
                      With close friends who need help 👥
                    </label>
                    <label>
                      <input type="radio" name="q4" value="privacy" />
                      With Vodacom customer service agents 📞
                    </label>
                    <label>
                      <input type="radio" name="q4" value="secure" />
                      NEVER share your PIN with anyone 🚫
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>5. What should you do if you lose your phone? 📵</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q5" value="wait" />
                      Wait and hope someone returns it ⏰
                    </label>
                    <label>
                      <input type="radio" name="q5" value="remote" />
                      Use "Find My Device" to remotely lock it 🔍
                    </label>
                    <label>
                      <input type="radio" name="q5" value="buy" />
                      Immediately buy a new phone 🛒
                    </label>
                  </div>
                </div>
              </div>

              <h3>Scenario Analysis</h3>
              <div class="scenario-questions">
                <div class="scenario-question">
                  <h4>Scenario: The "Free WiFi" Trap 🎣</h4>
                  <p>You're at a cafe and see two WiFi networks: "Cafe Free WiFi" and "Cafe Guest Network." You need to check your EcoCash balance.</p>
                  <p><strong>What should you do and why? What are the risks? 🤔</strong></p>
                  <textarea
                    placeholder="Type your analysis here... ✍️"
                    rows="4"
                    style="width: 100%; padding: 12px; border: 2px solid #ff6b6b; border-radius: 10px; font-family: inherit; resize: vertical; background: #fff9f9;"
                  ></textarea>
                </div>
              </div>

              <h3>Your Mobile Security Action Plan! 🛡️</h3>
              <div class="practical-exercise">
                <h4>Create Your Personal Mobile Protection Strategy</h4>
                <p>Based on what you've learned, outline your mobile security plan:</p>
               
                <div class="plan-section">
                  <textarea
                    placeholder="My Mobile Security Plan: 📱\n1. My screen lock method will be: [Your choice] 🔒\n2. For public WiFi, I will: [Your strategy] 📡\n3. My EcoCash PIN rule is: [Your rule] 💳\n4. I will check app permissions: [How often] ⚙️\n5. My phone backup schedule: [Your plan] 💾"
                    rows="6"
                    style="width: 100%; padding: 12px; border: 2px solid #4ecdc4; border-radius: 10px; font-family: inherit; resize: vertical; background: #f0fffe;"
                  ></textarea>
                </div>
              </div>

              <div class="quiz-submission">
                <button
                  onClick={submitQuizAnswers}
                  disabled={loading}
                  style="padding: 15px 30px; background: linear-gradient(45deg, #6c5ce7, #a29bfe); color: white; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(108, 92, 231, 0.4);"
                >
                  {loading ? 'Submitting... ⏳' : 'Submit Quiz Answers! 🎯'}
                </button>
                {loading && (
                  <p style="color: #7f8c8d; font-size: 14px; margin-top: 10px;">
                    Saving your mobile security skills... 📱
                  </p>
                )}
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Mobile Security Master Guide.pdf',
              content: 'Complete mobile security reference with all tips and tricks!',
              downloadUrl: '#'
            }
          ]
        }
      ]
    },
    // MODULE 5: Network Security
    5: {
      title: "🌐 Network Safety Skills",
      description: "Learn to secure your home and school networks like a pro! 🔒",
      totalSections: 5,
      sections: [
        {
          id: 1,
          title: "Home WiFi Security 🏠",
          type: "text",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Secure Your Home WiFi - Protect Your Digital Castle! 🏰</h2>
              <p>Your home WiFi is the gateway to all your connected devices - let's lock it down! 🔒</p>
             
              <div class="info-box">
                <h3>🎯 Why Home WiFi Security Matters</h3>
                <p>An unsecured WiFi network can lead to:</p>
                <ul>
                  <li>👀 <strong>Data Theft:</strong> Hackers can see everything you do online</li>
                  <li>💻 <strong>Device Compromise:</strong> They can access your computers, phones, tablets</li>
                  <li>🏦 <strong>Financial Loss:</strong> Banking and shopping information stolen</li>
                  <li>📡 <strong>Illegal Activities:</strong> Criminals can use YOUR network for illegal stuff</li>
                  <li>🔗 <strong>Smart Home Risks:</strong> Control of smart lights, cameras, etc.</li>
                </ul>
              </div>

              <h3>Essential WiFi Security Settings ⚙️</h3>
              <div class="wifi-settings">
                <div class="setting">
                  <h4>🔐 Change Default Admin Password</h4>
                  <p><strong>Problem:</strong> Most routers come with admin/admin or password/password</p>
                  <p><strong>Solution:</strong> Create a strong, unique admin password</p>
                  <p><strong>How:</strong> Router settings > Administration > Password</p>
                </div>
                <div class="setting">
                  <h4>📡 Change Default WiFi Name (SSID)</h4>
                  <p><strong>Problem:</strong> "Linksys" or "TP-Link" reveals your router brand</p>
                  <p><strong>Solution:</strong> Use a unique name that doesn't identify you</p>
                  <p><strong>Example:</strong> "HomeNetwork2024" instead of "SmithFamily"</p>
                </div>
                <div class="setting">
                  <h4>🔒 Use Strong Encryption</h4>
                  <p><strong>Best:</strong> WPA3 (newest and most secure)</p>
                  <p><strong>Good:</strong> WPA2 (still secure for most homes)</p>
                  <p><strong>Avoid:</strong> WEP or WPA (outdated and easily hacked)</p>
                  <p><strong>How:</strong> Wireless Settings > Security</p>
                </div>
                <div class="setting">
                  <h4>🎯 Create a Strong WiFi Password</h4>
                  <p><strong>Requirements:</strong> 12+ characters, mix of letters, numbers, symbols</p>
                  <p><strong>Example:</strong> "BlueHouse@Maseru2024!"</p>
                  <p><strong>Avoid:</strong> Simple words, birthdays, phone numbers</p>
                </div>
              </div>

              <h3>Advanced Security Features 🛡️</h3>
              <div class="advanced-features">
                <div class="feature">
                  <h4>👥 Guest Network</h4>
                  <p><strong>What:</strong> Separate WiFi for visitors</p>
                  <p><strong>Benefits:</strong></p>
                  <ul>
                    <li>🚫 Isolates guests from your main network</li>
                    <li>🔒 Different password - can change frequently</li>
                    <li>📊 Bandwidth limits to prevent abuse</li>
                    <li>⏰ Time limits for automatic disconnect</li>
                  </ul>
                  <p><strong>Setup:</strong> Wireless Settings > Guest Network</p>
                </div>
                <div class="feature">
                  <h4>📡 MAC Address Filtering</h4>
                  <p><strong>What:</strong> Only allow specific devices to connect</p>
                  <p><strong>How it works:</strong> Each device has unique MAC address</p>
                  <p><strong>Benefits:</strong> Even with password, unknown devices can't connect</p>
                  <p><strong>Setup:</strong> Wireless Settings > MAC Filtering</p>
                </div>
                <div class="feature">
                  <h4>🔄 Firmware Updates</h4>
                  <p><strong>What:</strong> Router software updates</p>
                  <p><strong>Why:</strong> Fix security vulnerabilities</p>
                  <p><strong>How:</strong> Administration > Firmware Update</p>
                  <p><strong>Frequency:</strong> Check every 3-6 months</p>
                </div>
                <div class="feature">
                  <h4>🚫 Disable WPS</h4>
                  <p><strong>What:</strong> WiFi Protected Setup (the button on router)</p>
                  <p><strong>Problem:</strong> Easily hacked by attackers</p>
                  <p><strong>Solution:</strong> Disable this feature completely</p>
                  <p><strong>Setup:</strong> Wireless Settings > WPS > Disable</p>
                </div>
              </div>

              <h3>Router Access Guide 🔧</h3>
              <div class="router-access">
                <h4>How to Access Your Router Settings</h4>
               
                <div class="access-steps">
                  <div class="step">
                    <h5>1. Find Your Router's IP Address</h5>
                    <p><strong>Common addresses:</strong> 192.168.1.1, 192.168.0.1, 192.168.8.1</p>
                    <p><strong>Check:</strong> Look on router label or manual</p>
                  </div>
                  <div class="step">
                    <h5>2. Open Web Browser</h5>
                    <p>Type the IP address in address bar (not Google search)</p>
                    <p><strong>Example:</strong> http://192.168.1.1</p>
                  </div>
                  <div class="step">
                    <h5>3. Login with Admin Credentials</h5>
                    <p><strong>Default:</strong> admin/admin or admin/password</p>
                    <p><strong>Changed:</strong> Use the custom password you created</p>
                  </div>
                  <div class="step">
                    <h5>4. Navigate Security Settings</h5>
                    <p>Look for: Wireless, Security, Administration sections</p>
                    <p>Make changes carefully and save settings</p>
                  </div>
                </div>
              </div>

              <h3>Common Router Brands in Lesotho 🇱🇸</h3>
              <div class="router-brands">
                <div class="brand">
                  <h4>📶 TP-Link</h4>
                  <p><strong>Default IP:</strong> 192.168.0.1 or 192.168.1.1</p>
                  <p><strong>Default Login:</strong> admin/admin</p>
                  <p><strong>Common in:</strong> Homes, small businesses</p>
                </div>
                <div class="brand">
                  <h4>🌐 Huawei</h4>
                  <p><strong>Default IP:</strong> 192.168.8.1 or 192.168.1.1</p>
                  <p><strong>Default Login:</strong> admin/admin or admin/(on router sticker)</p>
                  <p><strong>Common in:</strong> Vodacom/Econet provided routers</p>
                </div>
                <div class="brand">
                  <h4>📡 D-Link</h4>
                  <p><strong>Default IP:</strong> 192.168.0.1</p>
                  <p><strong>Default Login:</strong> admin/(blank password)</p>
                  <p><strong>Common in:</strong> Older home networks</p>
                </div>
              </div>

              <h3>Home Network Security Checklist ✅</h3>
              <div class="checklist">
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔐</span>
                  <span><strong>Admin password changed</strong> from default</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">📡</span>
                  <span><strong>WiFi name changed</strong> to non-identifiable name</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔒</span>
                  <span><strong>WPA2/WPA3 encryption</strong> enabled</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🎯</span>
                  <span><strong>Strong WiFi password</strong> (12+ characters)</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">👥</span>
                  <span><strong>Guest network setup</strong> for visitors</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔄</span>
                  <span><strong>Firmware updated</strong> to latest version</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🚫</span>
                  <span><strong>WPS disabled</strong> for security</span>
                </div>
              </div>

              <h3>What to Do If You Suspect WiFi Hacking 🆘</h3>
              <div class="emergency-response">
                <h4>🚨 Signs Your WiFi Might Be Compromised:</h4>
                <ul>
                  <li>🐌 <strong>Slow internet speeds</strong> when few devices are connected</li>
                  <li>💡 <strong>Router lights flashing</strong> when no one is using internet</li>
                  <li>🔌 <strong>Devices connecting/disconnecting</strong> unexpectedly</li>
                  <li>📱 <strong>Unknown devices</strong> in connected devices list</li>
                  <li>🛑 <strong>Internet drops</strong> frequently</li>
                </ul>
               
                <h4>🛡️ Immediate Response Actions:</h4>
                <div class="actions">
                  <div class="action">
                    <h5>1. Change WiFi Password</h5>
                    <p>This will disconnect all devices (including hackers)</p>
                  </div>
                  <div class="action">
                    <h5>2. Check Connected Devices</h5>
                    <p>Review list and block any unknown devices</p>
                  </div>
                  <div class="action">
                    <h5>3. Update Router Firmware</h5>
                    <p>Install latest security patches</p>
                  </div>
                  <div class="action">
                    <h5>4. Enable MAC Filtering</h5>
                    <p>Only allow your known devices to connect</p>
                  </div>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 HOME NETWORK GOLDEN RULE:</h4>
                <p>Your home WiFi should be like your home - only people you invite should get in! 🏠</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Home WiFi Security Guide.pdf',
              content: 'Step-by-step guide to securing your home network!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 2,
          title: "Safe Browsing Habits 🌐",
          type: "text",
          duration: "7 min",
          content: `
            <div class="learning-content">
              <h2>Safe Internet Surfing - Don't Get Caught in the Net! 🎣</h2>
              <p>Learn to browse the web safely and avoid digital traps! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 Why Safe Browsing Habits Matter</h3>
                <p>Every click could lead to:</p>
                <ul>
                  <li>🦠 <strong>Malware Infection:</strong> Viruses, ransomware, spyware</li>
                  <li>🎣 <strong>Phishing Attacks:</strong> Fake login pages stealing your credentials</li>
                  <li>📊 <strong>Data Tracking:</strong> Companies monitoring your every move</li>
                  <li>💸 <strong>Financial Scams:</strong> Fake shopping sites and investment schemes</li>
                  <li>🔓 <strong>Account Takeover:</strong> Hackers gaining access to your accounts</li>
                </ul>
              </div>

              <h3>Website Safety Indicators ✅</h3>
              <div class="safety-indicators">
                <div class="indicator">
                  <h4>🔒 HTTPS Encryption</h4>
                  <p><strong>Look for:</strong> "https://" and padlock icon in address bar</p>
                  <p><strong>What it means:</strong> Your connection to the website is encrypted</p>
                  <p><strong>Warning:</strong> Never enter personal info on "http://" sites</p>
                  <p><strong>Example:</strong> https://www.vodacom.co.ls (secure) vs http:// (insecure)</p>
                </div>
                <div class="indicator">
                  <h4>🏢 Valid Security Certificate</h4>
                  <p><strong>Check:</strong> Click the padlock to view certificate details</p>
                  <p><strong>Look for:</strong> Certificate issued to the correct organization</p>
                  <p><strong>Warning:</strong> "Certificate not valid" or "Not secure" messages</p>
                  <p><strong>Action:</strong> Leave immediately if you see security warnings</p>
                </div>
                <div class="indicator">
                  <h4>🔍 Domain Name Verification</h4>
                  <p><strong>Check:</strong> Exact spelling of website address</p>
                  <p><strong>Watch for:</strong> Misspelled domains (amaz0n.com vs amazon.com)</p>
                  <p><strong>Example:</strong> "faceb00k.com" is fake, "facebook.com" is real</p>
                  <p><strong>Tip:</strong> Bookmark important sites to avoid typos</p>
                </div>
              </div>

              <h3>Browser Security Features 🔧</h3>
              <div class="browser-features">
                <div class="feature">
                  <h4>🛡️ Safe Browsing Protection</h4>
                  <p><strong>What:</strong> Built-in feature that warns about dangerous sites</p>
                  <p><strong>Browsers:</strong> Chrome, Firefox, Edge, Safari all have this</p>
                  <p><strong>Ensure:</strong> This feature is enabled in settings</p>
                  <p><strong>Action:</strong> Heed the warnings - they're there for a reason!</p>
                </div>
                <div class="feature">
                  <h4>🚫 Pop-up Blocker</h4>
                  <p><strong>What:</strong> Prevents annoying and malicious pop-ups</p>
                  <p><strong>Enable:</strong> Usually on by default in modern browsers</p>
                  <p><strong>Warning:</strong> Some legitimate sites need pop-ups - allow temporarily</p>
                  <p><strong>Rule:</strong> Never trust pop-ups claiming you have viruses</p>
                </div>
                <div class="feature">
                  <h4>🍪 Cookie Management</h4>
                  <p><strong>What:</strong> Control which sites can store tracking data</p>
                  <p><strong>Settings:</strong> Block third-party cookies for better privacy</p>
                  <p><strong>Balance:</strong> Some cookies are needed for website functionality</p>
                  <p><strong>Clean:</strong> Regularly clear cookies and browsing data</p>
                </div>
                <div class="feature">
                  <h4>🔐 Password Manager</h4>
                  <p><strong>What:</strong> Built-in feature to save and generate strong passwords</p>
                  <p><strong>Use:</strong> Let your browser suggest strong, unique passwords</p>
                  <p><strong>Security:</strong> Protect with master password or device lock</p>
                  <p><strong>Alternative:</strong> Use dedicated password manager (Bitwarden)</p>
                </div>
              </div>

              <h3>Safe Search Practices 🔍</h3>
              <div class="search-practices">
                <div class="practice">
                  <h4>✅ Use Reputable Search Engines</h4>
                  <p><strong>Good:</strong> Google, Bing, DuckDuckGo</p>
                  <p><strong>Avoid:</strong> Unknown search engines with excessive ads</p>
                  <p><strong>Tip:</strong> Google has SafeSearch feature to filter explicit content</p>
                </div>
                <div class="practice">
                  <h4>🔍 Verify Search Results</h4>
                  <p><strong>Check:</strong> Multiple sources for important information</p>
                  <p><strong>Look for:</strong> Official websites, established news sources</p>
                  <p><strong>Avoid:</strong> Clicking on obvious ads in search results</p>
                  <p><strong>Example:</strong> For health info, prefer .gov or .edu sites</p>
                </div>
                <div class="practice">
                  <h4>📰 Identify Fake News</h4>
                  <p><strong>Check:</strong> Publication date - old news recirculated</p>
                  <p><strong>Verify:</strong> Author credentials and website reputation</p>
                  <p><strong>Look for:</strong> Sensational headlines with ALL CAPS</p>
                  <p><strong>Use:</strong> Fact-checking websites for suspicious stories</p>
                </div>
                <div class="practice">
                  <h4>🎯 Targeted Search Terms</h4>
                  <p><strong>Use:</strong> Specific keywords for better results</p>
                  <p><strong>Example:</strong> "Vodacom Lesotho customer service" vs "Vodacom"</p>
                  <p><strong>Add:</strong> "official website" to find legitimate sites</p>
                  <p><strong>Avoid:</strong> Clicking "download" buttons on search pages</p>
                </div>
              </div>

              <h3>Download Safety Rules 📥</h3>
              <div class="download-safety">
                <div class="rule">
                  <h4>✅ Official Sources Only</h4>
                  <p><strong>Software:</strong> Company websites or official app stores</p>
                  <p><strong>Music/Movies:</strong> Legitimate streaming services</p>
                  <p><strong>Games:</strong> Steam, Epic Games, official app stores</p>
                  <p><strong>Warning:</strong> Avoid "cracked" or "free" versions of paid software</p>
                </div>
                <div class="rule">
                  <h4>🔍 Verify Before Downloading</h4>
                  <p><strong>Check:</strong> File size matches expected size</p>
                  <p><strong>Look for:</strong> Digital signatures from developers</p>
                  <p><strong>Scan:</strong> Downloads with antivirus before opening</p>
                  <p><strong>Read:</strong> User reviews and ratings</p>
                </div>
                <div class="rule">
                  <h4>🚫 Suspicious File Types</h4>
                  <p><strong>Dangerous:</strong> .exe, .scr, .bat, .cmd (executable files)</p>
                  <p><strong>Safe:</strong> .pdf, .jpg, .mp4, .docx (usually safe)</p>
                  <p><strong>Warning:</strong> Even "safe" files can contain malware</p>
                  <p><strong>Rule:</strong> Never open unexpected email attachments</p>
                </div>
                <div class="rule">
                  <h4>📁 Download Location</h4>
                  <p><strong>Use:</strong> Specific "Downloads" folder</p>
                  <p><strong>Organize:</strong> Keep track of what you download</p>
                  <p><strong>Clean:</strong> Regularly delete unused downloads</p>
                  <p><strong>Scan:</strong> Entire downloads folder with antivirus weekly</p>
                </div>
              </div>

              <h3>Browser Extensions Safety 🧩</h3>
              <div class="extension-safety">
                <div class="tip">
                  <h4>✅ Install from Official Stores</h4>
                  <p>Chrome Web Store, Firefox Add-ons, Microsoft Edge Add-ons</p>
                </div>
                <div class="tip">
                  <h4>🔍 Check Reviews and Ratings</h4>
                  <p>Look for extensions with many users and positive reviews</p>
                </div>
                <div class="tip">
                  <h4>🔒 Review Permissions</h4>
                  <p>Does a weather extension need to "read and change all your data"?</p>
                </div>
                <div class="tip">
                  <h4>🔄 Keep Updated</h4>
                  <p>Outdated extensions can have security vulnerabilities</p>
                </div>
                <div class="tip">
                  <h4>🗑️ Remove Unused Extensions</h4>
                  <p>Every extension is a potential security risk</p>
                </div>
              </div>

              <h3>Safe Browsing Checklist ✅</h3>
              <div class="checklist">
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔒</span>
                  <span><strong>HTTPS verified</strong> before entering any information</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔍</span>
                  <span><strong>Domain spelling checked</strong> for accuracy</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">📥</span>
                  <span><strong>Downloads from official sources</strong> only</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🛡️</span>
                  <span><strong>Browser security features</strong> enabled</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🧹</span>
                  <span><strong>Cookies and cache cleared</strong> regularly</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🚫</span>
                  <span><strong>Suspicious sites closed</strong> immediately</span>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 BROWSING GOLDEN RULE:</h4>
                <p>When in doubt, click out! If a website feels wrong, trust your instincts and leave immediately! 🏃‍♂️</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Safe Browsing Guide.pdf',
              content: 'Complete guide to safe internet browsing habits!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 3,
          title: "VPNs & Online Privacy 🔒",
          type: "text",
          duration: "6 min",
          content: `
            <div class="learning-content">
              <h2>Online Privacy - Take Control of Your Digital Footprint! 🌐</h2>
              <p>Learn how to browse privately and protect your personal information from prying eyes! 🕵️‍♂️</p>
             
              <div class="info-box">
                <h3>🎯 Why Online Privacy Matters</h3>
                <p>Without privacy protection, these entities can track you:</p>
                <ul>
                  <li>📊 <strong>Advertising Companies:</strong> Building profiles to target you with ads</li>
                  <li>🌐 <strong>Internet Service Providers:</strong> Seeing all your internet activity</li>
                  <li>🕵️ <strong>Government Agencies:</strong> Potential surveillance</li>
                  <li>🎣 <strong>Hackers:</strong> On public networks</li>
                  <li>📱 <strong>Websites:</strong> Tracking your behavior across the internet</li>
                </ul>
              </div>

              <h3>What is a VPN and How It Works 🛡️</h3>
              <div class="vpn-explanation">
                <h4>🔒 VPN (Virtual Private Network)</h4>
                <p><strong>Definition:</strong> A secure tunnel between your device and the internet</p>
               
                <div class="vpn-comparison">
                  <div class="without-vpn">
                    <h5>❌ WITHOUT VPN:</h5>
                    <p>Your Device → Internet Service Provider → Website</p>
                    <p><strong>Risks:</strong> ISP sees everything, websites see your real location</p>
                  </div>
                  <div class="with-vpn">
                    <h5>✅ WITH VPN:</h5>
                    <p>Your Device → VPN Server → Website</p>
                    <p><strong>Benefits:</strong> ISP only sees encrypted data, websites see VPN location</p>
                  </div>
                </div>

                <div class="vpn-benefits">
                  <div class="benefit">
                    <h5>🔐 Encryption</h5>
                    <p>Scrambles your data so no one can read it</p>
                  </div>
                  <div class="benefit">
                    <h5>🌍 IP Masking</h5>
                    <p>Hides your real location and IP address</p>
                  </div>
                  <div class="benefit">
                    <h5>📡 Public WiFi Security</h5>
                    <p>Protects you on untrusted networks</p>
                  </div>
                  <div class="benefit">
                    <h5>🚫 Bypass Restrictions</h5>
                    <p>Access content that might be blocked</p>
                  </div>
                </div>
              </div>

              <h3>Choosing the Right VPN 🎯</h3>
              <div class="vpn-selection">
                <div class="criteria">
                  <h4>🔍 No-Log Policy</h4>
                  <p><strong>What:</strong> Provider doesn't keep records of your activity</p>
                  <p><strong>Why important:</strong> No data to hand over if requested</p>
                  <p><strong>Look for:</strong> Independent audits confirming no-log claims</p>
                </div>
                <div class="criteria">
                  <h4>🌐 Server Locations</h4>
                  <p><strong>What:</strong> Where the VPN has servers around the world</p>
                  <p><strong>Why important:</strong> More locations = better speed and options</p>
                  <p><strong>Good:</strong> Servers in South Africa for better Lesotho connections</p>
                </div>
                <div class="criteria">
                  <h4>🚀 Speed Performance</h4>
                  <p><strong>What:</strong> How much the VPN slows your connection</p>
                  <p><strong>Why important:</strong> Slow VPNs make browsing frustrating</p>
                  <p><strong>Test:</strong> Free trials to check speed before purchasing</p>
                </div>
                <div class="criteria">
                  <h4>💰 Price vs Value</h4>
                  <p><strong>What:</strong> Cost of subscription</p>
                  <p><strong>Good range:</strong> $3-10 per month for quality service</p>
                  <p><strong>Warning:</strong> Extremely cheap or free VPNs often have hidden costs</p>
                </div>
              </div>

              <h3>Recommended VPN Services 📱</h3>
              <div class="vpn-recommendations">
                <div class="vpn-service">
                  <h4>🛡️ ExpressVPN</h4>
                  <p><strong>Pros:</strong> Fast speeds, easy to use, strong security</p>
                  <p><strong>Cons:</strong> More expensive than some alternatives</p>
                  <p><strong>Price:</strong> ~$8-12 per month</p>
                  <p><strong>Best for:</strong> Speed and ease of use</p>
                </div>
                <div class="vpn-service">
                  <h4>🔒 NordVPN</h4>
                  <p><strong>Pros:</strong> Strong security features, large server network</p>
                  <p><strong>Cons:</strong> Can be complex for beginners</p>
                  <p><strong>Price:</strong> ~$3-11 per month</p>
                  <p><strong>Best for:</strong> Security-focused users</p>
                </div>
                <div class="vpn-service">
                  <h4>🎯 Surfshark</h4>
                  <p><strong>Pros:</strong> Unlimited devices, affordable</p>
                  <p><strong>Cons:</strong> Smaller company, less established</p>
                  <p><strong>Price:</strong> ~$2-13 per month</p>
                  <p><strong>Best for:</strong> Families with multiple devices</p>
                </div>
                <div class="vpn-service">
                  <h4>🔓 ProtonVPN</h4>
                  <p><strong>Pros:</strong> Strong privacy focus, free tier available</p>
                  <p><strong>Cons:</strong> Free version has limitations</p>
                  <p><strong>Price:</strong> Free, or $5-10 per month for premium</p>
                  <p><strong>Best for:</strong> Privacy-conscious users on budget</p>
                </div>
              </div>

              <h3>When to Use a VPN ⏰</h3>
              <div class="vpn-usage">
                <div class="usage-scenario">
                  <h4>✅ Public WiFi Networks</h4>
                  <p><strong>Where:</strong> Cafes, malls, airports, hotels</p>
                  <p><strong>Why:</strong> Protects from hackers on same network</p>
                  <p><strong>Priority:</strong> HIGH - always use VPN on public WiFi</p>
                </div>
                <div class="usage-scenario">
                  <h4>✅ School/Work Networks</h4>
                  <p><strong>Where:</strong> School WiFi, workplace networks</p>
                  <p><strong>Why:</strong> Prevents network monitoring</p>
                  <p><strong>Check:</strong> School/work policies about VPN usage</p>
                </div>
                <div class="usage-scenario">
                  <h4>✅ Sensitive Browsing</h4>
                  <p><strong>When:</strong> Online banking, private communications</p>
                  <p><strong>Why:</strong> Extra layer of privacy</p>
                  <p><strong>Note:</strong> Still use HTTPS websites for encryption</p>
                </div>
                <div class="usage-scenario">
                  <h4>❌ Trusted Home Networks</h4>
                  <p><strong>When:</strong> On your secured home WiFi</p>
                  <p><strong>Why not:</strong> Slows connection unnecessarily</p>
                  <p><strong>Exception:</strong> Use if you don't trust your ISP</p>
                </div>
              </div>

              <h3>VPN Setup Guide 🔧</h3>
              <div class="vpn-setup">
                <div class="setup-step">
                  <h4>1. Choose a VPN Provider</h4>
                  <p>Research and select based on your needs and budget</p>
                </div>
                <div class="setup-step">
                  <h4>2. Create Account & Subscribe</h4>
                  <p>Use email and payment method (many accept credit cards)</p>
                </div>
                <div class="setup-step">
                  <h4>3. Download App</h4>
                  <p>Get from official app stores (Google Play, App Store)</p>
                </div>
                <div class="setup-step">
                  <h4>4. Install and Login</h4>
                  <p>Use your account credentials to log into the app</p>
                </div>
                <div class="setup-step">
                  <h4>5. Connect to Server</h4>
                  <p>Choose a server location and click "Connect"</p>
                </div>
                <div class="setup-step">
                  <h4>6. Verify Connection</h4>
                  <p>Check that your IP address has changed (search "what is my ip")</p>
                </div>
              </div>

              <h3>Free VPNs - The Hidden Costs 🚫</h3>
              <div class="free-vpn-warning">
                <h4>⚠️ Why Most Free VPNs Are Dangerous</h4>
               
                <div class="risks">
                  <div class="risk">
                    <h5>📊 Data Selling</h5>
                    <p>They make money by selling your browsing data to advertisers</p>
                  </div>
                  <div class="risk">
                    <h5>🦠 Malware Distribution</h5>
                    <p>Some free VPNs contain malware or adware</p>
                  </div>
                  <div class="risk">
                    <h5>🐌 Slow Speeds</h5>
                    <p>Limited bandwidth and overcrowded servers</p>
                  </div>
                  <div class="risk">
                    <h5>📵 Data Limits</h5>
                    <p>Very small amounts of data before requiring payment</p>
                  </div>
                  <div class="risk">
                    <h5>🔓 Weak Encryption</h5>
                    <p>Poor security that gives false sense of protection</p>
                  </div>
                </div>

                <div class="safe-alternatives">
                  <h5>✅ Safe Free Options:</h5>
                  <ul>
                    <li><strong>ProtonVPN Free:</strong> Limited but secure, no data selling</li>
                    <strong>Windscribe Free:</strong> 10GB monthly limit, decent security</li>
                    <li><strong>TunnelBear Free:</strong> 500MB monthly, owned by McAfee</li>
                  </ul>
                </div>
              </div>

              <h3>Additional Privacy Tools 🛠️</h3>
              <div class="privacy-tools">
                <div class="tool">
                  <h4>🦆 DuckDuckGo Search</h4>
                  <p><strong>What:</strong> Privacy-focused search engine</p>
                  <p><strong>Benefit:</strong> Doesn't track your searches or create profiles</p>
                  <p><strong>Use:</strong> duckduckgo.com or set as default search engine</p>
                </div>
                <div class="tool">
                  <h4>🚫 Privacy Badger Extension</h4>
                  <p><strong>What:</strong> Browser extension that blocks trackers</p>
                  <p><strong>Benefit:</strong> Automatically detects and blocks hidden trackers</p>
                  <p><strong>Install:</strong> From EFF website or browser extension stores</p>
                </div>
                <div class="tool">
                  <h4>🔍 uBlock Origin</h4>
                  <p><strong>What:</strong> Efficient ad blocker</p>
                  <p><strong>Benefit:</strong> Blocks ads, trackers, and malicious scripts</p>
                  <p><strong>Note:</strong> Some sites need ads to survive - whitelist them</p>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 PRIVACY GOLDEN RULE:</h4>
                <p>If you're not paying for the product, YOU are the product! Invest in your privacy with a quality VPN! 🛡️</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'VPN & Privacy Guide.pdf',
              content: 'Complete guide to online privacy and VPN usage!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 4,
          title: "IoT Device Security 🏠",
          type: "text",
          duration: "6 min",
          content: `
            <div class="learning-content">
              <h2>Smart Home Security - Protect Your Connected Devices! 🏠</h2>
              <p>Your smart devices need protection too - learn to secure your Internet of Things! 🔒</p>
             
              <div class="info-box">
                <h3>🎯 What are IoT Devices?</h3>
                <p>IoT (Internet of Things) = Everyday objects connected to the internet</p>
                <ul>
                  <li>📹 <strong>Smart Cameras:</strong> Security cameras, baby monitors</li>
                  <li>💡 <strong>Smart Lights:</strong> Philips Hue, smart bulbs</li>
                  <li>🌡️ <strong>Smart Thermostats:</strong> Temperature control</li>
                  <li>🔊 <strong>Smart Speakers:</strong> Alexa, Google Home</li>
                  <li>📺 <strong>Smart TVs:</strong> Internet-connected televisions</li>
                  <li>🎮 <strong>Gaming Consoles:</strong> PlayStation, Xbox</li>
                  <li>🚪 <strong>Smart Locks:</strong> Door locks you control remotely</li>
                </ul>
              </div>

              <h3>IoT Security Risks ⚠️</h3>
              <div class="iot-risks">
                <div class="risk">
                  <h4>👀 Privacy Invasion</h4>
                  <p><strong>Risk:</strong> Hackers accessing cameras or microphones</p>
                  <p><strong>Example:</strong> Compromised baby monitor watching your home</p>
                  <p><strong>Protection:</strong> Change default passwords, use camera covers</p>
                </div>
                <div class="risk">
                  <h4>🏠 Home Network Access</h4>
                  <p><strong>Risk:</strong> Weak IoT devices as entry points to your network</p>
                  <p><strong>Example:</strong> Smart light bulb used to access computers</p>
                  <p><strong>Protection:</strong> Isolate IoT devices on separate network</p>
                </div>
                <div class="risk">
                  <h4>🔓 Physical Security Breach</h4>
                  <p><strong>Risk:</strong> Hackers controlling smart locks or garage doors</p>
                  <p><strong>Example:</strong> Unlocking your front door remotely</p>
                  <p><strong>Protection:</strong> Strong authentication, manual overrides</p>
                </div>
                <div class="risk">
                  <h4>📡 Botnet Participation</h4>
                  <p><strong>Risk:</strong> Your devices used in large-scale cyber attacks</p>
                  <p><strong>Example:</strong> Smart camera used to attack websites</p>
                  <p><strong>Protection:</strong> Regular updates, strong passwords</p>
                </div>
              </div>

              <h3>IoT Security Best Practices ✅</h3>
              <div class="iot-practices">
                <div class="practice">
                  <h4>🔐 Change Default Credentials</h4>
                  <p><strong>Problem:</strong> Most IoT devices come with admin/password</p>
                  <p><strong>Solution:</strong> Immediately change to strong, unique passwords</p>
                  <p><strong>Example:</strong> Smart camera with default password "1234"</p>
                  <p><strong>Action:</strong> First setup step should be password change</p>
                </div>
                <div class="practice">
                  <h4>🔄 Regular Firmware Updates</h4>
                  <p><strong>Problem:</strong> IoT devices rarely notify about updates</p>
                  <p><strong>Solution:</strong> Manually check manufacturer website monthly</p>
                  <p><strong>Why:</strong> Updates fix security vulnerabilities</p>
                  <p><strong>Tip:</strong> Enable auto-updates if available</p>
                </div>
                <div class="practice">
                  <h4>🌐 Network Segmentation</h4>
                  <p><strong>Problem:</strong> IoT devices on same network as computers</p>
                  <p><strong>Solution:</strong> Use guest network for IoT devices</p>
                  <p><strong>Benefit:</strong> Isolates breaches to IoT network only</p>
                  <p><strong>Setup:</strong> Router settings > Guest Network</p>
                </div>
                <div class="practice">
                  <h4>🚫 Disable Unnecessary Features</h4>
                  <p><strong>Problem:</strong> IoT devices with unused risky features</p>
                  <p><strong>Solution:</strong> Disable remote access if not needed</p>
                  <p><strong>Examples:</strong> UPnP, cloud services, remote management</p>
                  <p><strong>Check:</strong> Device settings for feature controls</p>
                </div>
              </div>

              <h3>Common IoT Devices in Lesotho Homes 🇱🇸</h3>
              <div class="common-iot">
                <div class="device">
                  <h4>📹 Security Cameras</h4>
                  <p><strong>Brands:</strong> Xiaomi, TP-Link, generic Chinese brands</p>
                  <p><strong>Risks:</strong> Default passwords, unencrypted feeds</p>
                  <p><strong>Security:</strong> Strong password, firmware updates, network isolation</p>
                </div>
                <div class="device">
                  <h4>🔊 Smart Speakers</h4>
                  <p><strong>Brands:</strong> Google Home, Amazon Echo (less common)</p>
                  <p><strong>Risks:</strong> Always listening, voice recording storage</p>
                  <p><strong>Security:</strong> Mute microphone when not in use, review privacy settings</p>
                </div>
                <div class="device">
                  <h4>📺 Smart TVs</h4>
                  <p><strong>Brands:</strong> Samsung, LG, Hisense, TCL</p>
                  <p><strong>Risks:</strong> Built-in cameras, microphones, data collection</p>
                  <p><strong>Security:</strong> Disable ACR (Automatic Content Recognition), cover camera</p>
                </div>
                <div class="device">
                  <h4>🎮 Gaming Consoles</h4>
                  <p><strong>Brands:</strong> PlayStation, Xbox</p>
                  <p><strong>Risks:</strong> Network access, payment information storage</p>
                  <p><strong>Security:</strong> Strong passwords, 2FA, parental controls</p>
                </div>
              </div>

              <h3>Smart Home Security Checklist ✅</h3>
              <div class="checklist">
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔐</span>
                  <span><strong>Default passwords changed</strong> on all devices</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🌐</span>
                  <span><strong>IoT devices isolated</strong> on guest network</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔄</span>
                  <span><strong>Firmware updated</strong> regularly</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🚫</span>
                  <span><strong>Unnecessary features disabled</strong> (remote access, UPnP)</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">📡</span>
                  <span><strong>Network monitoring enabled</strong> for suspicious activity</span>
                </div>
                <div class="checklist-item">
                  <span style="color: #ff6b6b; margin-right: 10px;">🔒</span>
                  <span><strong>Physical security measures</strong> (camera covers, manual locks)</span>
                </div>
              </div>

              <h3>Buying Secure IoT Devices 🛒</h3>
              <div class="iot-purchasing">
                <div class="purchase-tip">
                  <h4>🔍 Research Before Buying</h4>
                  <p>Check for known security issues and company reputation</p>
                </div>
                <div class="purchase-tip">
                  <h4>🏢 Choose Reputable Brands</h4>
                  <p>Established companies with better security support</p>
                </div>
                <div class="purchase-tip">
                  <h4>🔄 Update Support</h4>
                  <p>Ensure manufacturer provides regular security updates</p>
                </div>
                <div class="purchase-tip">
                  <h4>🔐 Security Features</h4>
                  <p>Look for devices with strong encryption and privacy controls</p>
                </div>
                <div class="purchase-tip">
                  <h4>💰 Avoid Ultra-Cheap Devices</h4>
                  <p>Extremely low prices often mean poor security</p>
                </div>
              </div>

              <h3>IoT Device Setup Guide 🔧</h3>
              <div class="iot-setup">
                <div class="setup-step">
                  <h4>1. Research Device Security</h4>
                  <p>Before purchase, check for known vulnerabilities</p>
                </div>
                <div class="setup-step">
                  <h4>2. Connect to Guest Network</h4>
                  <p>Set up on isolated network, not main home network</p>
                </div>
                <div class="setup-step">
                  <h4>3. Change Default Password</h4>
                  <p>Immediately create strong, unique password</p>
                </div>
                <div class="setup-step">
                  <h4>4. Disable Unneeded Features</h4>
                  <p>Turn off remote access, cloud services if not needed</p>
                </div>
                <div class="setup-step">
                  <h4>5. Update Firmware</h4>
                  <p>Check for and install latest updates</p>
                </div>
                <div class="setup-step">
                  <h4>6. Configure Privacy Settings</h4>
                  <p>Limit data collection and sharing</p>
                </div>
                <div class="setup-step">
                  <h4>7. Regular Maintenance</h4>
                  <p>Monthly check for updates and review settings</p>
                </div>
              </div>

              <h3>What to Do If IoT Device is Compromised 🆘</h3>
              <div class="iot-emergency">
                <h4>🚨 Signs of Compromise:</h4>
                <ul>
                  <li>💡 <strong>Lights turning on/off</strong> unexpectedly</li>
                  <li>🔊 <strong>Strange noises</strong> from speakers</li>
                  <li>🐌 <strong>Slow network performance</strong></li>
                  <li>🔧 <strong>Settings changed</strong> without your action</li>
                  <li>📹 <strong>Camera movement</strong> you didn't initiate</li>
                </ul>

                <h4>🛡️ Immediate Response:</h4>
                <div class="response-steps">
                  <div class="step">
                    <h5>1. Disconnect from Network</h5>
                    <p>Unplug device or disable WiFi connection</p>
                  </div>
                  <div class="step">
                    <h5>2. Factory Reset</h5>
                    <p>Restore device to original settings</p>
                  </div>
                  <div class="step">
                    <h5>3. Update Firmware</h5>
                    <p>Install latest version before reconnecting</p>
                  </div>
                  <div class="step">
                    <h5>4. Change All Passwords</h5>
                    <p>Device password and network passwords</p>
                  </div>
                  <div class="step">
                    <h5>5. Monitor Network</h5>
                    <p>Check for other compromised devices</p>
                  </div>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 IOT SECURITY GOLDEN RULE:</h4>
                <p>If a device doesn't need internet access, don't connect it! Sometimes simple is safer! 🏠</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'IoT Security Guide.pdf',
              content: 'Complete guide to securing smart home devices!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 5,
          title: "Network Security Quiz! 🌐",
          type: "quiz",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Network Security Quiz - Test Your Connection Safety Skills! 🎯</h2>
             
              <div class="info-box">
                <h3>🧠 Show Off Your Network Security Knowledge!</h3>
                <p>This quiz will test everything you've learned about securing networks and browsing safely! 🚀</p>
              </div>

              <h3>Multiple Choice Questions</h3>
              <div class="quiz-questions">
                <div class="question">
                  <h4>1. What's the most secure WiFi encryption method? 🔒</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q1" value="wep" />
                      WEP (old but still works) 🔓
                    </label>
                    <label>
                      <input type="radio" name="q1" value="data" />
                      WPA3 (newest and most secure) 🛡️
                    </label>
                    <label>
                      <input type="radio" name="q1" value="open" />
                      Open network (no password) 🌐
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>2. What does a VPN do for your internet connection? 🛡️</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q2" value="faster" />
                      Makes your internet faster ⚡
                    </label>
                    <label>
                      <input type="radio" name="q2" value="encrypts" />
                      Encrypts your data and hides your location 🔐
                    </label>
                    <label>
                      <input type="radio" name="q2" value="free" />
                      Gives you free access to paid websites 🆓
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>3. Why should you change default router passwords? 🏠</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q3" value="remember" />
                      So you can remember them more easily 🧠
                    </label>
                    <label>
                      <input type="radio" name="q3" value="password" />
                      Default passwords are publicly known and easily hacked 🎯
                    </label>
                    <label>
                      <input type="radio" name="q3" value="required" />
                      The router requires it during setup ⚙️
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>4. What's the safest approach to public WiFi? 📡</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q4" value="use" />
                      Use it for everything - it's free! 🆓
                    </label>
                    <label>
                      <input type="radio" name="q4" value="avoid" />
                      Avoid sensitive activities or use a VPN 🚫
                    </label>
                    <label>
                      <input type="radio" name="q4" value="banking" />
                      Perfect for online banking and shopping 💳
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>5. What should you do if you suspect your WiFi is hacked? 🆘</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q5" value="ignore" />
                      Ignore it - probably just slow internet 🐌
                    </label>
                    <label>
                      <input type="radio" name="q5" value="disconnect" />
                      Change WiFi password and check connected devices 🔄
                    </label>
                    <label>
                      <input type="radio" name="q5" value="complain" />
                      Complain to your internet provider 📞
                    </label>
                  </div>
                </div>
              </div>

              <h3>Scenario Analysis</h3>
              <div class="scenario-questions">
                <div class="scenario-question">
                  <h4>Scenario: The Smart Home Setup 🏠</h4>
                  <p>You just bought a new smart security camera and smart light bulbs. You're excited to set them up on your home network.</p>
                  <p><strong>What security measures should you take during setup? What are the potential risks? 🤔</strong></p>
                  <textarea
                    placeholder="Type your security plan here... ✍️"
                    rows="4"
                    style="width: 100%; padding: 12px; border: 2px solid #ff6b6b; border-radius: 10px; font-family: inherit; resize: vertical; background: #fff9f9;"
                  ></textarea>
                </div>
              </div>

              <h3>Your Network Security Action Plan! 🌐</h3>
              <div class="practical-exercise">
                <h4>Create Your Personal Network Protection Strategy</h4>
                <p>Based on what you've learned, outline your network security plan:</p>
               
                <div class="plan-section">
                  <textarea
                    placeholder="My Network Security Plan: 🛡️\n1. My home WiFi security settings: [Your improvements] 🏠\n2. Public WiFi usage rules: [Your guidelines] 📡\n3. IoT device security: [Your measures] 📹\n4. Browser security habits: [Your practices] 🌐\n5. VPN usage strategy: [Your plan] 🔒"
                    rows="6"
                    style="width: 100%; padding: 12px; border: 2px solid #6c5ce7; border-radius: 10px; font-family: inherit; resize: vertical; background: #f0f4ff;"
                  ></textarea>
                </div>
              </div>

              <div class="quiz-submission">
                <button
                  onClick={submitQuizAnswers}
                  disabled={loading}
                  style="padding: 15px 30px; background: linear-gradient(45deg, #00b894, #00cec9); color: white; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(0, 184, 148, 0.4);"
                >
                  {loading ? 'Submitting... ⏳' : 'Submit Quiz Answers! 🎯'}
                </button>
                {loading && (
                  <p style="color: #7f8c8d; font-size: 14px; margin-top: 10px;">
                    Saving your network security expertise... 🌐
                  </p>
                )}
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Network Security Master Guide.pdf',
              content: 'Complete network security reference with all tips!',
              downloadUrl: '#'
            }
          ]
        }
      ]
    },
    // MODULE 6: Data Protection & Privacy
    6: {
      title: "🔒 Data Protection Pro",
      description: "Learn to protect your personal information and maintain privacy! 📊",
      totalSections: 5,
      sections: [
        {
          id: 1,
          title: "Understanding Personal Data 🎯",
          type: "text",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Your Data = Your Digital You! Protect It! 👤</h2>
              <p>Learn what personal data is, why it's valuable, and how to protect it! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 What is Personal Data?</h3>
                <p>Personal data is any information that relates to an identified or identifiable person:</p>
                <ul>
                  <li>👤 <strong>Basic Info:</strong> Name, age, gender, photo</li>
                  <li>📞 <strong>Contact Details:</strong> Phone number, email, address</li>
                  <li>🆔 <strong>Identification:</strong> ID number, passport, student ID</li>
                  <li>💳 <strong>Financial:</strong> Bank details, EcoCash info, shopping habits</li>
                  <li>📱 <strong>Digital:</strong> IP address, device info, browsing history</li>
                  <li>📍 <strong>Location:</strong> Where you live, work, visit</li>
                  <li>🎭 <strong>Sensitive:</strong> Health info, religious views, political opinions</li>
                </ul>
              </div>

              <h3>Why Your Data is Valuable 💎</h3>
              <div class="data-value">
                <div class="value-category">
                  <h4>📊 For Companies - Advertising & Profiling</h4>
                  <p><strong>What they do:</strong> Build detailed profiles to target ads</p>
                  <p><strong>Example:</strong> Facebook knowing you're interested in gaming</p>
                  <p><strong>Result:</strong> You see relevant ads (can be useful or creepy)</p>
                </div>
                <div class="value-category">
                  <h4>🎣 For Scammers - Identity Theft & Fraud</h4>
                  <p><strong>What they do:</strong> Use your info to impersonate you</p>
                  <p><strong>Example:</strong> Opening bank accounts in your name</p>
                  <p><strong>Result:</strong> Financial loss and damaged credit</p>
                </div>
                <div class="value-category">
                  <h4>🕵️ For Hackers - Account Takeover</h4>
                  <p><strong>What they do:</strong> Use personal info to guess passwords</p>
                  <p><strong>Example:</strong> Using your pet's name to hack your accounts</p>
                  <p><strong>Result:</strong> Loss of social media, email, banking access</p>
                </div>
              </div>

              <h3>Data Collection Methods 📡</h3>
              <div class="data-collection">
                <div class="method">
                  <h4>📝 Direct Collection</h4>
                  <p><strong>How:</strong> You voluntarily provide information</p>
                  <p><strong>Examples:</strong></p>
                  <ul>
                    <li>Creating social media profiles</li>
                    <li>Filling out online forms</li>
                    <li>Registering for websites</li>
                    <li>Entering competitions</li>
                  </ul>
                  <p><strong>Protection:</strong> Think before you share!</p>
                </div>
                <div class="method">
                  <h4>🔍 Automatic Tracking</h4>
                  <p><strong>How:</strong> Collected without your direct input</p>
                  <p><strong>Examples:</strong></p>
                  <ul>
                    <li>Cookies tracking your browsing</li>
                    <li>App permissions accessing your data</li>
                    <li>Location services on your phone</li>
                    <li>Social media interactions</li>
                  </ul>
                  <p><strong>Protection:</strong> Review privacy settings regularly</p>
                </div>
                <div class="method">
                  <h4>🤝 Third-Party Sharing</h4>
                  <p><strong>How:</strong> Companies sharing your data with partners</p>
                  <p><strong>Examples:</strong></p>
                  <ul>
                    <li>Facebook sharing with advertisers</li>
                    <li>Apps selling data to data brokers</li>
                    <li>Website analytics services</li>
                  </ul>
                  <p><strong>Protection:</strong> Opt-out where possible</p>
                </div>
              </div>

              <h3>Data Sensitivity Levels ⚠️</h3>
              <div class="data-sensitivity">
                <div class="sensitivity-level low">
                  <h4>🟢 Low Sensitivity Data</h4>
                  <p><strong>Examples:</strong> First name, general interests, public posts</p>
                  <p><strong>Risk:</strong> Minimal direct harm if exposed</p>
                  <p><strong>Sharing:</strong> Generally safe to share selectively</p>
                </div>
                <div class="sensitivity-level medium">
                  <h4>🟡 Medium Sensitivity Data</h4>
                  <p><strong>Examples:</strong> Email, phone number, specific location</p>
                  <p><strong>Risk:</strong> Could lead to spam, targeted scams</p>
                  <p><strong>Sharing:</strong> Only with trusted entities</p>
                </div>
                <div class="sensitivity-level high">
                  <h4>🔴 High Sensitivity Data</h4>
                  <p><strong>Examples:</strong> ID numbers, financial info, passwords</p>
                  <p><strong>Risk:</strong> Identity theft, financial loss</p>
                  <p><strong>Sharing:</strong> Only when absolutely necessary</p>
                </div>
              </div>

              <h3>Common Data Mistakes Students Make ❌</h3>
              <div class="common-mistakes">
                <div class="mistake">
                  <h4>📱 Oversharing on Social Media</h4>
                  <p><strong>Problem:</strong> Posting personal details publicly</p>
                  <p><strong>Example:</strong> "Happy 16th birthday! Born 03/05/2008!"</p>
                  <p><strong>Risk:</strong> Provides answers to security questions</p>
                </div>
                <div class="mistake">
                  <h4>🎮 Using Personal Info in Gamertags</h4>
                  <p><strong>Problem:</strong> Usernames containing personal information</p>
                  <p><strong>Example:</strong> "ThaboMaseru2008" or "Lerato16"</p>
                  <p><strong>Risk:</strong> Reveals name, location, birth year</p>
                </div>
                <div class="mistake">
                  <h4>📧 Using School Email for Everything</h4>
                  <p><strong>Problem:</strong> School emails may have limited privacy</p>
                  <p><strong>Example:</strong> Signing up for gaming sites with school email</p>
                  <p><strong>Risk:</strong> School might access your accounts</p>
                </div>
                <div class="mistake">
                  <h4>📸 Posting Location-Tagged Photos</h4>
                  <p><strong>Problem:</strong> Photos revealing your routine locations</p>
                  <p><strong>Example:</strong> Gym check-in at same time daily</p>
                  <p><strong>Risk:</strong> Patterns make you predictable to stalkers</p>
                </div>
              </div>

              <h3>Data Protection Principles 🛡️</h3>
              <div class="protection-principles">
                <div class="principle">
                  <h4>🎯 Data Minimization</h4>
                  <p><strong>What:</strong> Only collect data you actually need</p>
                  <p><strong>Example:</strong> Does a game need your phone number?</p>
                  <p><strong>Practice:</strong> Question why each piece of data is needed</p>
                </div>
                <div class="principle">
                  <h4>🔒 Purpose Limitation</h4>
                  <p><strong>What:</strong> Use data only for specified purposes</p>
                  <p><strong>Example:</strong> Email for account verification, not marketing</p>
                  <p><strong>Practice:</strong> Read privacy policies before agreeing</p>
                </div>
                <div class="principle">
                  <h4>⏰ Storage Limitation</h4>
                  <p><strong>What:</strong> Don't keep data longer than necessary</p>
                  <p><strong>Example:</strong> Delete old accounts you no longer use</p>
                  <p><strong>Practice:</strong> Regular digital spring cleaning</p>
                </div>
                <div class="principle">
                  <h4>🔐 Security Safeguards</h4>
                  <p><strong>What:</strong> Protect data with appropriate security</p>
                  <p><strong>Example:</strong> Encryption, strong passwords, 2FA</p>
                  <p><strong>Practice:</strong> Implement security measures for your data</p>
                </div>
              </div>

              <h3>Your Personal Data Inventory 📋</h3>
              <div class="data-inventory">
                <h4>🔍 Take Stock of Your Digital Footprint</h4>
               
                <div class="inventory-category">
                  <h5>📱 Social Media Accounts</h5>
                  <p>List all platforms and review privacy settings</p>
                </div>
                <div class="inventory-category">
                  <h5>🛒 Online Shopping Accounts</h5>
                  <p>Where you have saved payment methods</p>
                </div>
                <div class="inventory-category">
                  <h5>🎮 Gaming & Entertainment</h5>
                  <p>Streaming services, gaming platforms</p>
                </div>
                <div class="inventory-category">
                  <h5>📧 Email Accounts</h5>
                  <p>All email addresses you actively use</p>
                </div>
                <div class="inventory-category">
                  <h5>🏦 Financial Accounts</h5>
                  <p>Banking, EcoCash, mobile money</p>
                </div>
                <div class="inventory-category">
                  <h5>📚 Educational Accounts</h5>
                  <p>School portals, learning platforms</p>
                </div>
              </div>

              <h3>Data Protection Action Plan 🎯</h3>
              <div class="action-plan">
                <div class="action">
                  <h4>1. 🔍 Audit Your Data</h4>
                  <p>Make a list of where your personal data exists online</p>
                </div>
                <div class="action">
                  <h4>2. 🛡️ Secure Existing Accounts</h4>
                  <p>Strong passwords, 2FA, privacy settings</p>
                </div>
                <div class="action">
                  <h4>3. 🗑️ Delete Unnecessary Data</h4>
                  <p>Close old accounts, remove unused apps</p>
                </div>
                <div class="action">
                  <h4>4. 🔒 Limit Future Sharing</h4>
                  <p>Be selective about what you share going forward</p>
                </div>
                <div class="action">
                  <h4>5. 📅 Regular Reviews</h4>
                  <p>Quarterly check of privacy settings and accounts</p>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 DATA PROTECTION GOLDEN RULE:</h4>
                <p>Before sharing any personal information, ask: "Do they REALLY need this, and what will they do with it?" 🤔</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Personal Data Protection Guide.pdf',
              content: 'Complete guide to understanding and protecting your personal data!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 2,
          title: "Data Backup Strategies 💾",
          type: "text",
          duration: "7 min",
          content: `
            <div class="learning-content">
              <h2>Backup Your Life - Don't Lose Your Digital Memories! 📸</h2>
              <p>Learn how to protect your important files from loss, damage, or ransomware! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 Why Backups are CRITICAL</h3>
                <p>Without backups, you could lose:</p>
                <ul>
                  <li>📚 <strong>School Work:</strong> Assignments, projects, research</li>
                  <li>📸 <strong>Photos & Videos:</strong> Family memories, important moments</li>
                  <li>💼 <strong>Important Documents:</strong> IDs, certificates, records</li>
                  <li>🎵 <strong>Music & Media:</strong> Purchased music, created content</li>
                  <li>🔐 <strong>Password Databases:</strong> Access to all your accounts</li>
                  <li>📱 <strong>Phone Data:</strong> Contacts, messages, app data</li>
                </ul>
              </div>

              <h3>Common Data Loss Scenarios 😱</h3>
              <div class="data-loss">
                <div class="scenario">
                  <h4>🦠 Ransomware Attack</h4>
                  <p><strong>What:</strong> Hackers encrypt your files and demand payment</p>
                  <p><strong>Solution:</strong> Restore from backup instead of paying</p>
                  <p><strong>Example:</strong> School projects held hostage for money</p>
                </div>
                <div class="scenario">
                  <h4>💻 Device Failure</h4>
                  <p><strong>What:</strong> Phone breaks, computer hard drive dies</p>
                  <p><strong>Solution:</strong> Restore to new device from backup</p>
                  <p><strong>Example:</strong> Phone dropped in water, all photos lost</p>
                </div>
                <div class="scenario">
                  <h4>🎣 Theft or Loss</h4>
                  <p><strong>What:</strong> Device stolen or lost</p>
                  <p><strong>Solution:</strong> Remote wipe and restore from backup</p>
                  <p><strong>Example:</strong> Phone stolen at school, all data gone</p>
                </div>
                <div class="scenario">
                  <h4>🤦‍♂️ Accidental Deletion</h4>
                  <p><strong>What:</strong> You accidentally delete important files</p>
                  <p><strong>Solution:</strong> Recover from recent backup</p>
                  <p><strong>Example:</strong> Wrong folder deleted before project due</p>
                </div>
              </div>

              <h3>The 3-2-1 Backup Rule 🎯</h3>
              <div class="backup-rule">
                <h4>🔢 What is the 3-2-1 Rule?</h4>
                <p>The gold standard for data protection:</p>
               
                <div class="rule-components">
                  <div class="component">
                    <h5>3️⃣ Three Copies</h5>
                    <p><strong>Original + 2 backups</strong></p>
                    <p>Never rely on just one copy of important data</p>
                  </div>
                  <div class="component">
                    <h5>2️⃣ Two Different Media</h5>
                    <p><strong>Different storage types</strong></p>
                    <p>Example: Hard drive + cloud storage</p>
                  </div>
                  <div class="component">
                    <h5>1️⃣ One Offsite Copy</h5>
                    <p><strong>Stored in different location</strong></p>
                    <p>Protects against fire, theft, natural disasters</p>
                  </div>
                </div>

                <div class="rule-example">
                  <h5>📚 Student Example:</h5>
                  <p><strong>Original:</strong> On your laptop</p>
                  <p><strong>Backup 1:</strong> USB flash drive in your backpack</p>
                  <p><strong>Backup 2:</strong> Google Drive cloud storage</p>
                  <p><strong>Result:</strong> Even if laptop breaks AND you lose your USB, your work is safe in the cloud! 🎉</p>
                </div>
              </div>

              <h3>Backup Storage Options 💾</h3>
              <div class="backup-options">
                <div class="option">
                  <h4>☁️ Cloud Storage</h4>
                  <p><strong>Examples:</strong> Google Drive, Microsoft OneDrive, Dropbox</p>
                  <p><strong>Pros:</strong> Access anywhere, automatic, offsite</p>
                  <p><strong>Cons:</strong> Requires internet, privacy concerns</p>
                  <p><strong>Cost:</strong> Free tiers available (15GB Google Drive)</p>
                  <p><strong>Best for:</strong> Documents, photos, school work</p>
                </div>
                <div class="option">
                  <h4>💾 External Hard Drives</h4>
                  <p><strong>Examples:</strong> USB hard drives, solid state drives</p>
                  <p><strong>Pros:</strong> Large capacity, fast, one-time cost</p>
                  <p><strong>Cons:</strong> Can fail, physical damage risk</p>
                  <p><strong>Cost:</strong> ~M500-1000 for 1TB drive</p>
                  <p><strong>Best for:</strong> Large files, system backups</p>
                </div>
                <div class="option">
                  <h4>📱 USB Flash Drives</h4>
                  <p><strong>Examples:</strong> Small USB sticks</p>
                  <p><strong>Pros:</strong> Portable, cheap, easy to use</p>
                  <p><strong>Cons:</strong> Easy to lose, limited capacity</p>
                  <p><strong>Cost:</strong> ~M100-300 for 64GB</p>
                  <p><strong>Best for:</strong> Current projects, file transfers</p>
                </div>
                <div class="option">
                  <h4>📀 Optical Media</h4>
                  <p><strong>Examples:</strong> CDs, DVDs, Blu-ray</p>
                  <p><strong>Pros:</strong> Long-term storage, damage resistant</p>
                  <p><strong>Cons:</strong> Small capacity, requires burner</p>
                  <p><strong>Cost:</strong> Very cheap per disc</p>
                  <p><strong>Best for:</strong> Archiving important documents</p>
                </div>
              </div>

              <h3>What to Backup Checklist ✅</h3>
              <div class="backup-checklist">
                <div class="category">
                  <h4>📚 School & Work</h4>
                  <ul>
                    <li>📝 Assignments and projects</li>
                    <li>📄 Research and notes</li>
                    <li>🎓 Certificates and transcripts</li>
                    <li>📊 Presentations and reports</li>
                  </ul>
                </div>
                <div class="category">
                  <h4>📸 Personal Memories</h4>
                  <ul>
                    <li>🖼️ Photos and videos</li>
                    <li>🎵 Music collections</li>
                    <li>🎬 Home videos</li>
                    <li>📖 Scanned documents</li>
                  </ul>
                </div>
                <div class="category">
                  <h4>🔐 Digital Life</h4>
                  <ul>
                    <li>🔑 Password manager database</li>
                    <li>📧 Important emails</li>
                    <li>📱 Phone contacts and messages</li>
                    <li>🎮 Game saves and progress</li>
                  </ul>
                </div>
                <div class="category">
                  <h4>💳 Important Documents</h4>
                  <ul>
                    <li>🆔 ID documents (scanned copies)</li>
                    <li>💸 Financial records</li>
                    <li>🏠 Insurance documents</li>
                    <li>📑 Legal papers</li>
                  </ul>
                </div>
              </div>

              <h3>Automated vs Manual Backups ⚡</h3>
              <div class="backup-methods">
                <div class="method">
                  <h4>🤖 Automated Backups</h4>
                  <p><strong>How it works:</strong> System automatically backs up at set intervals</p>
                  <p><strong>Examples:</strong></p>
                  <ul>
                    <li>Google Drive desktop app syncing folders</li>
                    <li>Windows File History</li>
                    <li>Time Machine (Mac)</li>
                    <li>Phone cloud backups</li>
                  </ul>
                  <p><strong>Pros:</strong> No remembering, always current</p>
                  <p><strong>Cons:</strong> Can slow system, requires setup</p>
                </div>
                <div class="method">
                  <h4>👤 Manual Backups</h4>
                  <p><strong>How it works:</strong> You manually copy files to backup location</p>
                  <p><strong>Examples:</strong></p>
                  <ul>
                    <li>Dragging files to USB drive</li>
                    <li>Uploading to cloud storage website</li>
                    <li>Burning files to CD/DVD</li>
                  </ul>
                  <p><strong>Pros:</strong> Full control, selective backup</p>
                  <p><strong>Cons:</strong> Easy to forget, time-consuming</p>
                </div>
              </div>

              <h3>Platform-Specific Backup Guides 🔧</h3>
              <div class="platform-backups">
                <div class="platform">
                  <h4>📱 Android Phone Backup</h4>
                  <ul>
                    <li>⚙️ <strong>Settings > Google > Backup</strong></li>
                    <li>📸 <strong>Google Photos:</strong> Auto-backup photos</li>
                    <li>📞 <strong>Google Contacts:</strong> Sync contacts</li>
                    <li>📋 <strong>Files by Google:</strong> Backup other files</li>
                    <li>💡 <strong>Tip:</strong> Connect to WiFi for large backups</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>📱 iPhone Backup</h4>
                  <ul>
                    <li>⚙️ <strong>Settings > [Your Name] > iCloud</strong></li>
                    <li>☁️ <strong>iCloud Backup:</strong> Automatic device backup</li>
                    <li>📸 <strong>iCloud Photos:</strong> Photo library backup</li>
                    <li>💻 <strong>iTunes/Finder:</strong> Computer backup option</li>
                    <li>💡 <strong>Tip:</strong> 5GB free iCloud, may need paid plan</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>💻 Windows Backup</h4>
                  <ul>
                    <li>⚙️ <strong>Settings > Update & Security > Backup</strong></li>
                    <li>📁 <strong>File History:</strong> Automatic file backups</li>
                    <li>🔄 <strong>OneDrive:</strong> Cloud sync important folders</li>
                    <li>💾 <strong>System Image:</strong> Complete system backup</li>
                    <li>💡 <strong>Tip:</strong> Use external drive for File History</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>💻 Mac Backup</h4>
                  <ul>
                    <li>⚙️ <strong>System Preferences > Time Machine</strong></li>
                    <li>⏰ <strong>Time Machine:</strong> Automatic hourly backups</li>
                    <li>☁️ <strong>iCloud Drive:</strong> Document sync</li>
                    <li>🔄 <strong>Carbon Copy Cloner:</strong> Advanced backups</li>
                    <li>💡 <strong>Tip:</strong> Time Machine requires external drive</li>
                  </ul>
                </div>
              </div>

              <h3>Backup Schedule Recommendations 📅</h3>
              <div class="backup-schedule">
                <div class="frequency">
                  <h4>🔄 Continuous/Real-time</h4>
                  <p><strong>What:</strong> Instant backup as files change</p>
                  <p><strong>Examples:</strong> Google Drive, Dropbox, iCloud Drive</p>
                  <p><strong>Best for:</strong> Current projects, important documents</p>
                </div>
                <div class="frequency">
                  <h4>📅 Daily</h4>
                  <p><strong>What:</strong> Backup once per day</p>
                  <p><strong>Examples:</strong> Phone cloud backups, Time Machine</p>
                  <p><strong>Best for:</strong> Phones, frequently used computers</p>
                </div>
                <div class="frequency">
                  <h4>🗓️ Weekly</h4>
                  <p><strong>What:</strong> Backup once per week</p>
                  <p><strong>Examples:</strong> Manual USB drive backups</p>
                  <p><strong>Best for:</strong> Less critical data, archive purposes</p>
                </div>
                <div class="frequency">
                  <h4>📆 Monthly</h4>
                  <p><strong>What:</strong> Backup once per month</p>
                  <p><strong>Examples:</strong> System image backups, offsite storage</p>
                  <p><strong>Best for:</strong> Complete system snapshots</p>
                </div>
              </div>

              <h3>Testing Your Backups 🧪</h3>
              <div class="backup-testing">
                <h4>🚨 IMPORTANT: A backup isn't a backup until you've tested it!</h4>
               
                <div class="testing-steps">
                  <div class="step">
                    <h5>1. Regular Test Restores</h5>
                    <p>Periodically restore a file to ensure backup works</p>
                  </div>
                  <div class="step">
                    <h5>2. Verify File Integrity</h5>
                    <p>Check that restored files open correctly</p>
                  </div>
                  <div class="step">
                    <h5>3. Test Different Scenarios</h5>
                    <p>Practice restoring after simulated data loss</p>
                  </div>
                  <div class="step">
                    <h5>4. Update Recovery Plan</h5>
                    <p>Adjust based on what you learn from testing</p>
                  </div>
                </div>

                <div class="testing-example">
                  <h5>📚 Student Test Scenario:</h5>
                  <p><strong>Simulate:</strong> Laptop hard drive failure</p>
                  <p><strong>Action:</strong> Restore important project from backup</p>
                  <p><strong>Time:</strong> How long does it take? Are files complete?</p>
                  <p><strong>Learning:</strong> Adjust backup strategy based on results</p>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 BACKUP GOLDEN RULE:</h4>
                <p>It's not IF your data will be lost, but WHEN. Be prepared with proper backups! 🛡️</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Data Backup Strategy Guide.pdf',
              content: 'Complete guide to creating and maintaining effective backups!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 3,
          title: "Secure File Sharing 📤",
          type: "text",
          duration: "6 min",
          content: `
            <div class="learning-content">
              <h2>Share Files Safely - Don't Leak Your Data! 🔒</h2>
              <p>Learn how to share files securely with classmates, teachers, and friends! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 Why Secure File Sharing Matters</h3>
                <p>Insecure sharing can lead to:</p>
                <ul>
                  <li>👀 <strong>Unauthorized Access:</strong> Strangers seeing your files</li>
                  <li>📊 <strong>Data Leaks:</strong> Personal information exposed</li>
                  <li>🎓 <strong>Academic Integrity:</strong> Projects stolen or copied</li>
                  <li>🔐 <strong>Account Compromise:</strong> Malware spreading through files</li>
                  <li>📝 <strong>Work Loss:</strong> Files modified or deleted by others</li>
                </ul>
              </div>

              <h3>File Sharing Methods - Safe vs Risky 🎯</h3>
              <div class="sharing-methods">
                <div class="method safe">
                  <h4>✅ Secure Methods</h4>
                  <div class="method-details">
                    <div class="detail">
                      <h5>☁️ Encrypted Cloud Storage</h5>
                      <p><strong>Examples:</strong> Google Drive, Microsoft OneDrive, Dropbox</p>
                      <p><strong>Security:</strong> Password protection, expiration dates</p>
                      <p><strong>Best for:</strong> School projects, document collaboration</p>
                    </div>
                    <div class="detail">
                      <h5>🔐 Secure File Transfer Services</h5>
                      <p><strong>Examples:</strong> WeTransfer, SendGB, Firefox Send</p>
                      <p><strong>Security:</strong> Encryption, download limits</p>
                      <p><strong>Best for:</strong> Large files, one-time transfers</p>
                    </div>
                    <div class="detail">
                      <h5>📧 Encrypted Email</h5>
                      <p><strong>Examples:</strong> ProtonMail, Tutanota</p>
                      <p><strong>Security:</strong> End-to-end encryption</p>
                      <p><strong>Best for:</strong> Sensitive documents</p>
                    </div>
                  </div>
                </div>
                <div class="method risky">
                  <h4>❌ Risky Methods</h4>
                  <div class="method-details">
                    <div class="detail">
                      <h5>📧 Regular Email Attachments</h5>
                      <p><strong>Risks:</strong> No encryption, size limits, easy to forward</p>
                      <p><strong>Alternative:</strong> Use cloud storage links instead</p>
                    </div>
                    <div class="detail">
                      <h5>💬 Social Media DMs</h5>
                      <p><strong>Risks:</strong> Platform scans files, privacy concerns</p>
                      <p><strong>Alternative:</strong> Use dedicated file sharing services</p>
                    </div>
                    <div class="detail">
                      <h5>📱 Bluetooth File Transfer</h5>
                      <p><strong>Risks:</strong> Range limitations, pairing security issues</p>
                      <p><strong>Alternative:</strong> Use WiFi Direct or cloud services</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3>Google Drive Security Features 🔒</h3>
              <div class="drive-security">
                <h4>🎯 Making Google Drive Sharing Secure</h4>
               
                <div class="security-features">
                  <div class="feature">
                    <h5>👥 Share with Specific People</h5>
                    <p><strong>Instead of:</strong> "Anyone with the link"</p>
                    <p><strong>Use:</strong> Specific email addresses only</p>
                    <p><strong>Benefit:</strong> Only intended recipients can access</p>
                  </div>
                  <div class="feature">
                    <h5>⏰ Set Expiration Dates</h5>
                    <p><strong>What:</strong> Links stop working after set date</p>
                    <p><strong>Use:</strong> For temporary project collaborations</p>
                    <p><strong>Benefit:</strong> Automatic cleanup, reduces long-term risk</p>
                  </div>
                  <div class="feature">
                    <h5>🚫 Disable Download/Print/Copy</h5>
                    <p><strong>What:</strong> View-only access with restrictions</p>
                    <p><strong>Use:</strong> When you want to show but not share files</p>
                    <p><strong>Benefit:</strong> Protects your intellectual property</p>
                  </div>
                  <div class="feature">
                    <h5>🔐 Password Protection</h5>
                    <p><strong>What:</strong> Require password to access shared files</p>
                    <p><strong>Use:</strong> For highly sensitive documents</p>
                    <p><strong>Note:</strong> May require Google Workspace account</p>
                  </div>
                </div>
              </div>

              <h3>File Sharing Best Practices ✅</h3>
              <div class="sharing-practices">
                <div class="practice">
                  <h4>🔍 Verify Recipients</h4>
                  <p><strong>Always double-check:</strong> Email addresses and permissions</p>
                  <p><strong>Mistake example:</strong> Sharing with wrong "thabo@gmail.com"</p>
                  <p><strong>Protection:</strong> Use school emails when possible</p>
                </div>
                <div class="practice">
                  <h4>📁 Organize Shared Folders</h4>
                  <p><strong>Create separate folders</strong> for different projects/people</p>
                  <p><strong>Benefit:</strong> Clear organization, easier permission management</p>
                  <p><strong>Example:</strong> "Math Project - Group A" folder</p>
                </div>
                <div class="practice">
                  <h4>🔄 Regular Permission Reviews</h4>
                  <p><strong>Monthly check:</strong> Who has access to your shared files</p>
                  <p><strong>Action:</strong> Remove access for completed projects</p>
                  <p><strong>Tool:</strong> Google Drive "Shared with me" section</p>
                </div>
                <div class="practice">
                  <h4>📊 Monitor File Activity</h4>
                  <p><strong>Check:</strong> Who viewed or modified your files</p>
                  <p><strong>How:</strong> File version history, activity dashboard</p>
                  <p><strong>Benefit:</strong> Early detection of unauthorized access</p>
                </div>
              </div>

              <h3>Secure File Transfer Services 🚀</h3>
              <div class="transfer-services">
                <div class="service">
                  <h4>📤 WeTransfer</h4>
                  <p><strong>Free limit:</strong> 2GB per transfer</p>
                  <p><strong>Security:</strong> Files deleted after 7 days (free)</p>
                  <p><strong>Best for:</strong> Large files, quick transfers</p>
                  <p><strong>Tip:</strong> Use password protection for sensitive files</p>
                </div>
                <div class="service">
                  <h4>🔒 SendGB</h4>
                  <p><strong>Free limit:</strong> 5GB per transfer</p>
                  <p><strong>Security:</strong> Password protection, download limits</p>
                  <p><strong>Best for:</strong> Large files with security requirements</p>
                  <p><strong>Tip:</strong> Set download limit to 1 for single-use transfers</p>
                </div>
                <div class="service">
                  <h4>🦊 Firefox Send</h4>
                  <p><strong>Note:</strong> Service discontinued but alternatives exist</p>
                  <p><strong>Concept:</strong> End-to-end encrypted file transfer</p>
                  <p><strong>Alternatives:</strong> OnionShare, Magic Wormhole</p>
                  <p><strong>Best for:</strong> Highly sensitive documents</p>
                </div>
                <div class="service">
                  <h4>📧 ProtonMail Attachment</h4>
                  <p><strong>Feature:</strong> Encrypted email attachments</p>
                  <p><strong>Security:</strong> End-to-end encryption</p>
                  <p><strong>Limitation:</strong> Recipient needs ProtonMail account</p>
                  <p><strong>Best for:</strong> Secure document exchange</p>
                </div>
              </div>

              <h3>File Type Security Considerations 📄</h3>
              <div class="file-types">
                <div class="file-type safe">
                  <h4>✅ Generally Safe File Types</h4>
                  <ul>
                    <li>📄 .pdf (Portable Document Format)</li>
                    <li>🖼️ .jpg, .png (Image files)</li>
                    <li>🎵 .mp3, .mp4 (Media files)</li>
                    <li>📝 .txt (Plain text)</li>
                    <li>🔢 .csv (Data files)</li>
                  </ul>
                  <p><strong>Note:</strong> Still scan for malware before opening</p>
                </div>
                <div class="file-type risky">
                  <h4>⚠️ Potentially Risky File Types</h4>
                  <ul>
                    <li>⚙️ .exe (Executable programs)</li>
                    <li>📜 .js, .vbs (Script files)</li>
                    <li>💼 .docm (Macro-enabled documents)</li>
                    <li>📂 .zip, .rar (Compressed archives)</li>
                    <li>🔗 .lnk (Shortcut files)</li>
                  </ul>
                  <p><strong>Warning:</strong> Scan with antivirus before opening</p>
                </div>
              </div>

              <h3>School Project Sharing Guidelines 🎓</h3>
              <div class="school-sharing">
                <div class="guideline">
                  <h4>👥 Group Project Security</h4>
                  <ul>
                    <li>📁 <strong>Create shared folder</strong> with specific permissions</li>
                    <li>👀 <strong>View-only for non-editors</strong> if appropriate</li>
                    <li>📝 <strong>Use version history</strong> to track changes</li>
                    <li>🔔 <strong>Set up notifications</strong> for important changes</li>
                    <li>🗑️ <strong>Clean up after project completion</strong></li>
                  </ul>
                </div>
                <div class="guideline">
                  <h4>📤 Submitting to Teachers</h4>
                  <ul>
                    <li>📧 <strong>Use school email systems</strong> when possible</li>
                    <li>🔗 <strong>Share via learning management system</strong> (LMS)</li>
                    <li>📄 <strong>Convert to PDF</strong> to prevent modification</li>
                    <li>🔄 <strong>Keep backup copies</strong> until graded</li>
                    <li>📅 <strong>Submit before deadlines</strong> to avoid technical issues</li>
                  </ul>
                </div>
              </div>

              <h3>Mobile File Sharing Security 📱</h3>
              <div class="mobile-sharing">
                <div class="mobile-tip">
                  <h4>🔒 Secure Mobile Transfers</h4>
                  <ul>
                    <li>☁️ <strong>Use cloud apps</strong> instead of Bluetooth</li>
                    <li>📲 <strong>Official apps only</strong> from app stores</li>
                    <li>🔐 <strong>Enable app security features</strong> (PIN, fingerprint)</li>
                    <li>📡 <strong>Avoid public WiFi</strong> for file transfers</li>
                    <li>🔄 <strong>Keep apps updated</strong> for security patches</li>
                  </ul>
                </div>
                <div class="mobile-tip">
                  <h4>🚫 Risky Mobile Practices</h4>
                  <ul>
                    <li>📶 <strong>Open Bluetooth in public</strong> (discoverable mode)</li>
                    <li>🔗 <strong>Accept files from unknown devices</strong></li>
                    <li>📥 <strong>Install third-party file sharing apps</strong> from websites</li>
                    <li>🌐 <strong>Use unsecured file transfer websites</strong></li>
                  </ul>
                </div>
              </div>

              <h3>Emergency Response - Accidental Sharing 🆘</h3>
              <div class="emergency-response">
                <h4>🚨 If You Accidentally Share Sensitive Information:</h4>
               
                <div class="response-steps">
                  <div class="step">
                    <h5>1. IMMEDIATELY Revoke Access</h5>
                    <p>Remove sharing permissions or delete the file</p>
                  </div>
                  <div class="step">
                    <h5>2. Change Passwords</h5>
                    <p>If account credentials were shared</p>
                  </div>
                  <div class="step">
                    <h5>3. Notify Recipients</h5>
                    <p>Ask them to delete the file if possible</p>
                  </div>
                  <div class="step">
                    <h5>4. Monitor for Misuse</h5>
                    <p>Watch for suspicious activity related to the information</p>
                  </div>
                  <div class="step">
                    <h5>5. Learn and Improve</h5>
                    <p>Update your sharing practices to prevent recurrence</p>
                  </div>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 FILE SHARING GOLDEN RULE:</h4>
                <p>Only share what's necessary, with only who needs it, for only as long as needed! 🎯</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Secure File Sharing Guide.pdf',
              content: 'Complete guide to safe and secure file sharing practices!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 4,
          title: "Privacy Laws & Rights ⚖️",
          type: "text",
          duration: "7 min",
          content: `
            <div class="learning-content">
              <h2>Know Your Digital Rights! ⚖️</h2>
              <p>Understand privacy laws and your rights to control your personal information! 🛡️</p>
             
              <div class="info-box">
                <h3>🎯 Why Privacy Laws Matter for Students</h3>
                <p>Privacy laws give you:</p>
                <ul>
                  <li>🔍 <strong>Right to Know:</strong> What data companies collect about you</li>
                  <li>🚫 <strong>Right to Delete:</strong> Request removal of your data</li>
                  <li>📊 <strong>Right to Access:</strong> Get copies of your data</li>
                  <li>🛑 <strong>Right to Opt-Out:</strong> Say no to data collection</li>
                  <li>📝 <strong>Right to Correct:</strong> Fix inaccurate information</li>
                </ul>
              </div>

              <h3>Major Privacy Laws Worldwide 🌍</h3>
              <div class="privacy-laws">
                <div class="law">
                  <h4>🇪🇺 GDPR - General Data Protection Regulation</h4>
                  <p><strong>Where:</strong> European Union (affects global companies)</p>
                  <p><strong>Key Rights:</strong></p>
                  <ul>
                    <li>📧 Right to be forgotten (data deletion)</li>
                    <li>🔍 Right to access your data</li>
                    <li>📊 Right to data portability</li>
                    <li>👶 Special protection for children under 16</li>
                  </ul>
                  <p><strong>Impact:</strong> Many global companies follow GDPR worldwide</p>
                </div>
                <div class="law">
                  <h4>🇺🇸 CCPA - California Consumer Privacy Act</h4>
                  <p><strong>Where:</strong> California, USA (affects many US companies)</p>
                  <p><strong>Key Rights:</strong></p>
                  <ul>
                    <li>🚫 Right to opt-out of data selling</li>
                    <li>🔍 Right to know what data is collected</li>
                    <li>🗑️ Right to delete personal information</li>
                    <li>📊 Right to data portability</li>
                  </ul>
                  <p><strong>Impact:</strong> Many US companies extend these rights nationally</p>
                </div>
                <div class="law">
                  <h4>🇿🇦 POPIA - Protection of Personal Information Act</h4>
                  <p><strong>Where:</strong> South Africa (relevant for Lesotho due to proximity)</p>
                  <p><strong>Key Rights:</strong></p>
                  <ul>
                    <li>🔍 Right to access your personal data</li>
                    <li>📝 Right to correct inaccurate data</li>
                    <li>🚫 Right to object to processing</li>
                    <li>📊 Right to complain to regulator</li>
                  </ul>
                  <p><strong>Relevance:</strong> Many services used in Lesotho are South African</p>
                </div>
              </div>

              <h3>Key Privacy Rights Explained 🔍</h3>
              <div class="privacy-rights">
                <div class="right">
                  <h4>📧 Right to Be Forgotten</h4>
                  <p><strong>What it means:</strong> You can request companies delete your personal data</p>
                  <p><strong>How to use it:</strong> Contact company privacy officer or use online forms</p>
                  <p><strong>Limitations:</strong> Companies can keep data for legal requirements</p>
                  <p><strong>Example:</strong> Request social media platform delete your old account</p>
                </div>
                <div class="right">
                  <h4>🔍 Right to Access</h4>
                  <p><strong>What it means:</strong> You can ask what data a company has about you</p>
                  <p><strong>How to use it:</strong> Submit "data subject access request" (DSAR)</p>
                  <p><strong>What you get:</strong> Copy of all your personal data they hold</p>
                  <p><strong>Example:</strong> Request your data from Google or Facebook</p>
                </div>
                <div class="right">
                  <h4>🚫 Right to Opt-Out</h4>
                  <p><strong>What it means:</strong> You can say no to data collection and selling</p>
                  <p><strong>How to use it:</strong> Look for "Do Not Sell My Personal Information" links</p>
                  <p><strong>Where:</strong> Usually in website footers or privacy settings</p>
                  <p><strong>Example:</strong> Opt-out of data selling on shopping websites</p>
                </div>
                <div class="right">
                  <h4>📊 Right to Data Portability</h4>
                  <p><strong>What it means:</strong> You can get your data in a usable format</p>
                  <p><strong>How to use it:</strong> Request data export from services</p>
                  <p><strong>Benefit:</strong> Move your data between services easily</p>
                  <p><strong>Example:</strong> Export your photos from one cloud to another</p>
                </div>
              </div>

              <h3>How to Exercise Your Rights 🛠️</h3>
              <div class="exercising-rights">
                <div class="method">
                  <h4>📝 Data Access Requests</h4>
                  <p><strong>Step 1:</strong> Find company's privacy contact information</p>
                  <p><strong>Step 2:</strong> Send formal request (email or online form)</p>
                  <p><strong>Step 3:</strong> Provide identification to verify your identity</p>
                  <p><strong>Step 4:</strong> Receive data within legal timeframe (usually 30 days)</p>
                </div>
                <div class="method">
                  <h4>🗑️ Data Deletion Requests</h4>
                  <p><strong>Step 1:</strong> Check if company has simple deletion tool</p>
                  <p><strong>Step 2:</strong> Use account settings to delete if possible</p>
                  <p><strong>Step 3:</strong> Submit formal request if simple method unavailable</p>
                  <p><strong>Step 4:</strong> Follow up if not completed in timely manner</p>
                </div>
                <div class="method">
                  <h4>🚫 Opt-Out Requests</h4>
                  <p><strong>Step 1:</strong> Look for "Privacy" or "Do Not Sell" links</p>
                  <p><strong>Step 2:</strong> Use browser privacy settings and extensions</p>
                  <p><strong>Step 3:</strong> Submit opt-out requests for data brokers</p>
                  <p><strong>Step 4:</strong> Use global privacy controls in browsers</p>
                </div>
              </div>

              <h3>Privacy Settings for Major Platforms ⚙️</h3>
              <div class="platform-privacy">
                <div class="platform">
                  <h4>📘 Facebook Privacy</h4>
                  <ul>
                    <li>⚙️ <strong>Settings & Privacy > Privacy Shortcuts</strong></li>
                    <li>🔍 <strong>Access Your Information:</strong> View and download your data</li>
                    <li>👥 <strong>Privacy Checkup:</strong> Review who can see your content</li>
                    <li>🚫 <strong>Ad Preferences:</strong> Control how ads target you</li>
                    <li>🗑️ <strong>Deactivation/Deletion:</strong> Options to remove account</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>📷 Instagram Privacy</h4>
                  <ul>
                    <li>⚙️ <strong>Settings > Security and Privacy</strong></li>
                    <li>🔍 <strong>Download Data:</strong> Get copy of your information</li>
                    <li>👀 <strong>Activity Privacy:</strong> Control what others see</li>
                    <li>📱 <strong>App Permissions:</strong> Manage connected apps</li>
                    <li>🚫 <strong>Ad Topics:</strong> Control advertising preferences</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>🔍 Google Privacy</h4>
                  <ul>
                    <li>🌐 <strong>myaccount.google.com</strong></li>
                    <li>📊 <strong>Google Dashboard:</strong> Overview of all your data</li>
                    <li>🗺️ <strong>Location History:</strong> Control location tracking</li>
                    <li>🎯 <strong>Ad Settings:</strong> Manage personalized ads</li>
                    <li>📥 <strong>Google Takeout:</strong> Download all your data</li>
                  </ul>
                </div>
                <div class="platform">
                  <h4>📱 Apple Privacy</h4>
                  <ul>
                    <li>⚙️ <strong>Settings > Privacy & Security</strong></li>
                    <li>📊 <strong>App Tracking Transparency:</strong> Control app tracking</li>
                    <li>📍 <strong>Location Services:</strong> Manage location access</li>
                    <li>📸 <strong>Camera & Microphone:</strong> Control app access</li>
                    <li>🍎 <strong>Apple ID Privacy:</strong> Data and privacy settings</li>
                  </ul>
                </div>
              </div>

              <h3>Children's Online Privacy 👶</h3>
              <div class="children-privacy">
                <h4>🎯 Special Protections for Minors</h4>
               
                <div class="protections">
                  <div class="protection">
                    <h5>🇺🇸 COPPA - Children's Online Privacy Protection Act</h5>
                    <p><strong>What:</strong> US law protecting children under 13</p>
                    <p><strong>Requirements:</strong> Parental consent for data collection</p>
                    <p><strong>Impact:</strong> Many services restrict under-13 usage</p>
                  </div>
                  <div class="protection">
                    <h5>🇪🇺 GDPR Age Requirements</h5>
                    <p><strong>What:</strong> EU law with special child protections</p>
                    <p><strong>Age:</strong> Parental consent needed under age 16 (varies by country)</p>
                    <p><strong>Practice:</strong> Many services use age 13 as global standard</p>
                  </div>
                </div>

                <div class="student-rights">
                  <h5>🎓 Student-Specific Privacy Rights</h5>
                  <ul>
                    <li>🏫 <strong>School Privacy Policies:</strong> Your school must have one</li>
                    <li>📚 <strong>Educational Records:</strong> Special protection for student data</li>
                    <li>💻 <strong>School-Issued Devices:</strong> Limited monitoring rights</li>
                    <li>📱 <strong>Personal Devices:</strong> Different rules may apply</li>
                  </ul>
                </div>
              </div>

              <h3>Data Breach Response Rights 🆘</h3>
              <div class="breach-rights">
                <h4>🚨 If a Company Loses Your Data:</h4>
               
                <div class="breach-steps">
                  <div class="step">
                    <h5>1. Right to Be Notified</h5>
                    <p>Companies must tell you if your data is compromised</p>
                  </div>
                  <div class="step">
                    <h5>2. Right to Protection</h5>
                    <p>Companies should offer credit monitoring or protection services</p>
                  </div>
                  <div class="step">
                    <h5>3. Right to Compensation</h5>
                    <p>In some cases, you may be entitled to compensation</p>
                  </div>
                  <div class="step">
                    <h5>4. Right to Legal Action</h5>
                    <p>You can join class-action lawsuits for major breaches</p>
                  </div>
                </div>

                <div class="breach-example">
                  <h5>📧 Real Example: Email Data Breach</h5>
                  <p><strong>Situation:</strong> Company you signed up with gets hacked</p>
                  <p><strong>Your Rights:</strong> They must notify you and may offer protection services</p>
                  <p><strong>Action:</strong> Change passwords, monitor accounts, use offered protection</p>
                </div>
              </div>

              <h3>Privacy Advocacy & Resources 📚</h3>
              <div class="privacy-resources">
                <div class="resource">
                  <h4>🛡️ Electronic Frontier Foundation (EFF)</h4>
                  <p><strong>What:</strong> Non-profit defending digital privacy</p>
                  <p><strong>Resources:</strong> Privacy guides, security tools, advocacy</p>
                  <p><strong>Website:</strong> eff.org</p>
                </div>
                <div class="resource">
                  <h4>🔍 Privacy Rights Clearinghouse</h4>
                  <p><strong>What:</strong> Consumer privacy protection organization</p>
                  <p><strong>Resources:</strong> Fact sheets, complaint assistance</p>
                  <p><strong>Website:</strong> privacyrights.org</p>
                </div>
                <div class="resource">
                  <h4>🇪🇺 European Data Protection Board</h4>
                  <p><strong>What:</strong> EU privacy authority</p>
                  <p><strong>Resources:</strong> GDPR guidance, complaint procedures</p>
                  <p><strong>Website:</strong> edpb.europa.eu</p>
                </div>
                <div class="resource">
                  <h4>🇿🇦 Information Regulator South Africa</h4>
                  <p><strong>What:</strong> POPIA enforcement body</p>
                  <p><strong>Resources:</strong> POPIA guidance, complaint forms</p>
                  <p><strong>Website:</strong> inforegulator.org.za</p>
                </div>
              </div>

              <h3>Your Privacy Action Plan 🎯</h3>
              <div class="privacy-action-plan">
                <div class="action">
                  <h4>1. 🔍 Audit Your Data</h4>
                  <p>Use privacy tools to see what companies know about you</p>
                </div>
                <div class="action">
                  <h4>2. ⚙️ Optimize Settings</h4>
                  <p>Configure privacy settings on all your accounts</p>
                </div>
                <div class="action">
                  <h4>3. 🚫 Exercise Opt-Out Rights</h4>
                  <p>Use "Do Not Sell" options and privacy controls</p>
                </div>
                <div class="action">
                  <h4>4. 📝 Make Requests</h4>
                  <p>Request data access and deletion where appropriate</p>
                </div>
                <div class="action">
                  <h4>5. 📚 Stay Informed</h4>
                  <p>Keep up with new privacy laws and rights</p>
                </div>
              </div>

              <div class="pro-tip">
                <h4>💡 PRIVACY RIGHTS GOLDEN RULE:</h4>
                <p>Your personal data belongs to YOU, not companies! Use your rights to take control! 🛡️</p>
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Privacy Rights Guide.pdf',
              content: 'Complete guide to understanding and exercising your privacy rights!',
              downloadUrl: '#'
            }
          ]
        },
        {
          id: 5,
          title: "Data Protection Quiz! 📊",
          type: "quiz",
          duration: "8 min",
          content: `
            <div class="learning-content">
              <h2>Data Protection Quiz - Test Your Privacy Knowledge! 🎯</h2>
             
              <div class="info-box">
                <h3>🧠 Show Off Your Data Protection Skills!</h3>
                <p>This quiz will test everything you've learned about protecting your personal information and privacy! 🚀</p>
              </div>

              <h3>Multiple Choice Questions</h3>
              <div class="quiz-questions">
                <div class="question">
                  <h4>1. What is the main purpose of data protection? 🛡️</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q1" value="collect" />
                      To help companies collect more data 📊
                    </label>
                    <label>
                      <input type="radio" name="q1" value="protect" />
                      To protect individuals' personal information 🔒
                    </label>
                    <label>
                      <input type="radio" name="q1" value="share" />
                      To make data sharing easier 🔗
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>2. What does the "3-2-1 backup rule" mean? 💾</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q2" value="numbers" />
                      3 days, 2 weeks, 1 month backup schedule 📅
                    </label>
                    <label>
                      <input type="radio" name="q2" value="restricted" />
                      3 copies, 2 different media, 1 offsite location 🎯
                    </label>
                    <label>
                      <input type="radio" name="q2" value="simple" />
                      Backup 3 times, check 2 times, store 1 copy ✅
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>3. When sharing files securely, what should you do? 📤</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q3" value="public" />
                      Share with "anyone with the link" for convenience 🌐
                    </label>
                    <label>
                      <input type="radio" name="q3" value="correct" />
                      Share with specific people and set expiration dates 👥
                    </label>
                    <label>
                      <input type="radio" name="q3" value="email" />
                      Email attachments to everyone involved 📧
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>4. What is the "right to be forgotten"? 🗑️</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q4" value="memory" />
                      The right to make people forget embarrassing moments 😳
                    </label>
                    <label>
                      <input type="radio" name="q4" value="secure" />
                      The right to request deletion of your personal data 🔒
                    </label>
                    <label>
                      <input type="radio" name="q4" value="social" />
                      The right to delete social media posts 📱
                    </label>
                  </div>
                </div>

                <div class="question">
                  <h4>5. Why are privacy laws important for students? 🎓</h4>
                  <div class="options">
                    <label>
                      <input type="radio" name="q5" value="restrict" />
                      They restrict what students can do online 🚫
                    </label>
                    <label>
                      <input type="radio" name="q5" value="privacy" />
                      They give students control over their personal data 🔐
                    </label>
                    <label>
                      <input type="radio" name="q5" value="complicated" />
                      They make using the internet more complicated ⚙️
                    </label>
                  </div>
                </div>
              </div>

              <h3>Scenario Analysis</h3>
              <div class="scenario-questions">
                <div class="scenario-question">
                  <h4>Scenario: The Group Project Dilemma 📚</h4>
                  <p>Your teacher assigns a group project and you need to share research documents with 4 classmates. The documents contain personal information about survey participants.</p>
                  <p><strong>How would you securely share these files? What privacy considerations are important? 🤔</strong></p>
                  <textarea
                    placeholder="Type your secure sharing plan here... ✍️"
                    rows="4"
                    style="width: 100%; padding: 12px; border: 2px solid #ff6b6b; border-radius: 10px; font-family: inherit; resize: vertical; background: #fff9f9;"
                  ></textarea>
                </div>
              </div>

              <h3>Your Data Protection Action Plan! 🔒</h3>
              <div class="practical-exercise">
                <h4>Create Your Personal Data Protection Strategy</h4>
                <p>Based on what you've learned, outline your data protection plan:</p>
               
                <div class="plan-section">
                  <textarea
                    placeholder="My Data Protection Plan: 🛡️\n1. My backup strategy: [3-2-1 rule implementation] 💾\n2. Secure file sharing rules: [Your guidelines] 📤\n3. Privacy rights I will exercise: [Specific actions] ⚖️\n4. Data minimization practices: [Your approach] 📊\n5. Regular privacy reviews: [Your schedule] 📅"
                    rows="6"
                    style="width: 100%; padding: 12px; border: 2px solid #6c5ce7; border-radius: 10px; font-family: inherit; resize: vertical; background: #f0f4ff;"
                  ></textarea>
                </div>
              </div>

              <div class="quiz-submission">
                <button
                  onClick={submitQuizAnswers}
                  disabled={loading}
                  style="padding: 15px 30px; background: linear-gradient(45deg, #a29bfe, #6c5ce7); color: white; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(108, 92, 231, 0.4);"
                >
                  {loading ? 'Submitting... ⏳' : 'Submit Quiz Answers! 🎯'}
                </button>
                {loading && (
                  <p style="color: #7f8c8d; font-size: 14px; margin-top: 10px;">
                    Saving your data protection expertise... 🔒
                  </p>
                )}
              </div>
            </div>
          `,
          resources: [
            {
              type: 'pdf',
              name: 'Data Protection Master Guide.pdf',
              content: 'Complete data protection reference with all privacy tips!',
              downloadUrl: '#'
            }
          ]
        }
      ]
    }
  };

  // Get current module data
  const currentModule = moduleContent[moduleId];
  const currentSectionData = currentModule?.sections[currentSection];

  // Fetch user progress
  useEffect(() => {
    const fetchUserProgress = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUserProgress(data);
            const completed = data.completedSections?.[moduleId] || [];
            setCompletedSections(completed);
          
            if (data.quizAnswers?.[moduleId]) {
              setQuizAnswers(data.quizAnswers[moduleId]);
            }
            if (data.scenarioAnswers?.[moduleId]) {
              setScenarioAnswers(data.scenarioAnswers[moduleId]);
            }
            if (data.practicalExercise?.[moduleId]) {
              setPracticalExercise(data.practicalExercise[moduleId]);
            }
          }
        } catch (error) {
          console.error('Error fetching user progress:', error);
        }
      }
    };
    fetchUserProgress();
  }, [user, moduleId]);

  // Mark section as complete
  const markSectionComplete = async (sectionId) => {
    if (!user || completedSections.includes(sectionId)) return;
    try {
      setLoading(true);
      const userRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userRef);
      const newCompletedSections = [...completedSections, sectionId];
      const isModuleCompleted = newCompletedSections.length === currentModule.totalSections;
    
      const updateData = {
        [`completedSections.${moduleId}`]: newCompletedSections,
        [`moduleProgress.${moduleId}`]: {
          completed: newCompletedSections.length,
          total: currentModule.totalSections,
          percentage: Math.round((newCompletedSections.length / currentModule.totalSections) * 100),
          isCompleted: isModuleCompleted,
          lastUpdated: new Date()
        },
        lastActivity: new Date(),
        updatedAt: new Date()
      };

      if (userDoc.exists()) {
        await updateDoc(userRef, updateData);
      } else {
        await setDoc(userRef, {
          ...updateData,
          createdAt: new Date(),
          email: user.email,
          displayName: user.displayName || 'Student',
          moduleProgress: {
            1: { completed: 0, total: 7, percentage: 0, isCompleted: false },
            2: { completed: 0, total: 4, percentage: 0, isCompleted: false },
            3: { completed: 0, total: 5, percentage: 0, isCompleted: false },
            4: { completed: 0, total: 5, percentage: 0, isCompleted: false },
            5: { completed: 0, total: 5, percentage: 0, isCompleted: false },
            6: { completed: 0, total: 5, percentage: 0, isCompleted: false },
            [moduleId]: {
              completed: newCompletedSections.length,
              total: currentModule.totalSections,
              percentage: Math.round((newCompletedSections.length / currentModule.totalSections) * 100),
              isCompleted: isModuleCompleted,
              lastUpdated: new Date()
            }
          }
        });
      }
    
      setCompletedSections(newCompletedSections);
    
      if (isModuleCompleted) {
        alert('🎉 YAY! Module completed! You\'re a cyber superstar! 🌟');
      } else {
        alert('Section marked as complete! Progress saved. 🎯');
      }
    } catch (error) {
      console.error('Error updating progress:', error);
      alert('Oops! Error marking section as complete. Try again! 😅');
    } finally {
      setLoading(false);
    }
  };

  // Handle resource download
  const handleResourceDownload = (resource) => {
    if (resource.type === 'pdf') {
      const content = `
        CYBERSECURITY LEARNING RESOURCE - TEEN EDITION! 🎉
        ================================================
      
        Resource: ${resource.name}
        Module: ${currentModule.title}
        Section: ${currentSectionData.title}
      
        CONTENT:
        ${resource.content}
      
        Additional Information:
        - This resource is part of the Lesotho Cybersecurity Education Program
        - For more information, contact your school's ICT department
        - Always practice safe online behaviors
        - Stay awesome and stay safe! 🌟
      
        Generated on: ${new Date().toLocaleDateString()}
      `;
    
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = resource.name.replace('.pdf', '.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    
      logResourceDownload(resource.name);
      alert(`Resource "${resource.name}" downloaded successfully! 🎉`);
    } else if (resource.type === 'link') {
      window.open(resource.url, '_blank', 'noopener,noreferrer');
      logResourceDownload(resource.name);
      alert(`Opening "${resource.name}" in new tab... 🌐`);
    }
  };

  // Download all resources
  const downloadAllResources = () => {
    if (!currentSectionData.resources || currentSectionData.resources.length === 0) {
      alert('No resources available for download in this section. 😅');
      return;
    }
    alert(`Downloading ${currentSectionData.resources.length} resource(s)... 📥`);
    currentSectionData.resources.forEach((resource, index) => {
      setTimeout(() => {
        handleResourceDownload(resource);
      }, index * 1000);
    });
  };

  // Log resource download
  const logResourceDownload = async (resourceName) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'downloadLogs'), {
        userId: user.uid,
        moduleId: moduleId,
        sectionId: currentSectionData.id,
        resourceName: resourceName,
        downloadedAt: new Date(),
        timestamp: Date.now()
      });
    } catch (error) {
      console.error('Error logging download:', error);
    }
  };

  // Handle quiz answer changes
  const handleQuizAnswerChange = (questionId, answer) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  // Handle scenario answer changes
  const handleScenarioAnswerChange = (scenarioId, answer) => {
    setScenarioAnswers(prev => ({
      ...prev,
      [scenarioId]: answer
    }));
  };

  // Handle practical exercise changes
  const handlePracticalExerciseChange = (field, value) => {
    setPracticalExercise(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Submit quiz answers
  const submitQuizAnswers = async () => {
    if (!user) {
      alert('Please log in to submit your answers. 🔐');
      return;
    }
    try {
      setLoading(true);
      const userRef = doc(db, 'users', user.uid);
    
      let score = 0;
      const totalQuestions = Object.keys(quizAnswers).length;
    
      // Define correct answers for each module
      const correctAnswers = {
        1: { // Module 1
          q1: "protection",
          q2: "virus",
          q3: "delete",
          q4: "important",
          q5: "secure"
        },
        2: { // Module 2
          q1: "12",
          q2: "passphrase",
          q3: "remember",
          q4: "extra",
          q5: "security"
        },
        3: { // Module 3
          q1: "psychological",
          q2: "urgent",
          q3: "hangup",
          q4: "privacy",
          q5: "contact"
        },
        4: { // Module 4: Mobile Security
          q1: "strong",
          q2: "monthly",
          q3: "vpn",
          q4: "privacy",
          q5: "remote"
        },
        5: { // Module 5: Network Security
          q1: "data",
          q2: "encrypts",
          q3: "password",
          q4: "avoid",
          q5: "disconnect"
        },
        6: { // Module 6: Data Protection
          q1: "protect",
          q2: "restricted",
          q3: "correct",
          q4: "secure",
          q5: "privacy"
        }
      };
    
      const moduleCorrectAnswers = correctAnswers[moduleId] || {};
    
      // Calculate score
      Object.keys(quizAnswers).forEach(questionId => {
        if (quizAnswers[questionId] === moduleCorrectAnswers[questionId]) {
          score++;
        }
      });
    
      const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
      const userDoc = await getDoc(userRef);
      const currentCompletedSections = userDoc.exists()
        ? (userDoc.data().completedSections?.[moduleId] || [])
        : [];
    
      const newCompletedSections = currentCompletedSections.includes(currentSectionData.id)
        ? currentCompletedSections
        : [...currentCompletedSections, currentSectionData.id];
      const isModuleCompleted = newCompletedSections.length === currentModule.totalSections;
      const updateData = {
        [`completedSections.${moduleId}`]: newCompletedSections,
        [`quizAnswers.${moduleId}`]: quizAnswers,
        [`scenarioAnswers.${moduleId}`]: scenarioAnswers,
        [`practicalExercise.${moduleId}`]: practicalExercise,
        [`quizScores.${moduleId}`]: {
          score: score,
          totalQuestions: totalQuestions,
          percentage: percentage,
          submittedAt: new Date(),
          moduleTitle: currentModule.title
        },
        [`moduleProgress.${moduleId}`]: {
          completed: newCompletedSections.length,
          total: currentModule.totalSections,
          percentage: Math.round((newCompletedSections.length / currentModule.totalSections) * 100),
          isCompleted: isModuleCompleted,
          lastUpdated: new Date()
        },
        lastActivity: new Date(),
        updatedAt: new Date()
      };

      if (userDoc.exists()) {
        await updateDoc(userRef, updateData);
      } else {
        await setDoc(userRef, {
          ...updateData,
          createdAt: new Date(),
          email: user.email,
          displayName: user.displayName || 'Student',
          moduleProgress: {
            1: { completed: 0, total: 7, percentage: 0, isCompleted: false },
            2: { completed: 0, total: 4, percentage: 0, isCompleted: false },
            3: { completed: 0, total: 5, percentage: 0, isCompleted: false },
            4: { completed: 0, total: 5, percentage: 0, isCompleted: false },
            5: { completed: 0, total: 5, percentage: 0, isCompleted: false },
            6: { completed: 0, total: 5, percentage: 0, isCompleted: false },
            [moduleId]: {
              completed: newCompletedSections.length,
              total: currentModule.totalSections,
              percentage: Math.round((newCompletedSections.length / currentModule.totalSections) * 100),
              isCompleted: isModuleCompleted,
              lastUpdated: new Date()
            }
          }
        });
      }
      setCompletedSections(newCompletedSections);
      if (isModuleCompleted) {
        alert(`🎉 MODULE COMPLETED! Quiz score: ${score}/${totalQuestions} (${percentage}%) - YOU ROCK! 🌟`);
      } else {
        alert(`Quiz submitted! Score: ${score}/${totalQuestions} (${percentage}%) - Awesome job! 🎯`);
      }
    
      if (currentSection < currentModule.sections.length - 1) {
        setCurrentSection(currentSection + 1);
      } else {
        navigate('/modules');
      }
    
    } catch (error) {
      console.error('Error submitting quiz answers:', error);
      alert('Oops! Error submitting answers. Try again! 😅');
    } finally {
      setLoading(false);
    }
  };

  // Render quiz content
  const renderQuizContent = () => {
    if (currentSectionData.type === 'quiz') {
      return (
        <div
          dangerouslySetInnerHTML={{ __html: currentSectionData.content }}
          style={{ fontFamily: 'Poppins, sans-serif' }}
        />
      );
    }
    return null;
  };

  // Container styles - UPDATED WITH TEEN-FRIENDLY COLORS
  const containerStyle = {
    padding: '20px',
    background: 'linear-gradient(135deg, #ffafbd 0%, #ffc3a0 100%)',
    minHeight: 'calc(100vh - 80px)'
  };

  const mainContentStyle = {
    display: 'grid',
    gridTemplateColumns: '320px 1fr',
    gap: '25px',
    maxWidth: '1400px',
    margin: '0 auto'
  };

  const sidebarStyle = {
    background: 'white',
    borderRadius: '20px',
    padding: '20px',
    boxShadow: '0 8px 25px rgba(255, 107, 107, 0.2)',
    height: 'fit-content',
    position: 'sticky',
    top: '100px',
    border: '3px solid #ffd93d'
  };

  const contentStyle = {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 8px 25px rgba(255, 107, 107, 0.2)',
    minHeight: '600px',
    border: '3px solid #6c5ce7'
  };

  // Return error if module not found
  if (!currentModule) {
    return (
      <div style={{
        padding: '40px 20px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #ffafbd 0%, #ffc3a0 100%)',
        minHeight: 'calc(100vh - 80px)'
      }}>
        <h2 style={{color: '#6c5ce7', fontSize: '2rem'}}>Module not found 😅</h2>
        <button
          onClick={() => navigate('/modules')}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(45deg, #ff6b6b, #ff8e8e)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            marginTop: '20px',
            fontWeight: '600',
            fontSize: '16px',
            boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)'
          }}
        >
          Back to Modules 🏠
        </button>
      </div>
    );
  }

  // Main component return
  return (
    <div style={containerStyle}>
      {/* Header Section */}
      <div style={{ maxWidth: '1400px', margin: '0 auto 20px' }}>
        <button
          onClick={() => navigate('/modules')}
          style={{
            background: 'none',
            border: 'none',
            color: '#6c5ce7',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '10px',
            fontWeight: '600'
          }}
        >
          <FaArrowLeft /> Back to Modules 🏠
        </button>
      
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ color: '#6c5ce7', marginBottom: '5px', fontSize: '2.2rem', fontWeight: '700' }}>{currentModule.title}</h1>
            <p style={{ color: '#fd79a8', fontSize: '1.1rem', fontWeight: '500' }}>Section {currentSection + 1} of {currentModule.sections.length} 🎯</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={mainContentStyle}>
        {/* Sidebar Navigation */}
        <div style={sidebarStyle}>
          <h3 style={{
            color: '#6c5ce7',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '1.3rem',
            fontWeight: '700'
          }}>
            <FaBook /> Course Content 📚
          </h3>
        
          {/* Section List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {currentModule.sections.map((section, index) => (
              <button
                key={section.id}
                onClick={() => setCurrentSection(index)}
                style={{
                  padding: '16px',
                  background: currentSection === index ? '#6c5ce7' :
                             completedSections.includes(section.id) ? '#c8f7c5' : 'transparent',
                  color: currentSection === index ? 'white' :
                        completedSections.includes(section.id) ? '#27ae60' : '#2c3e50',
                  border: currentSection === index ? 'none' :
                          completedSections.includes(section.id) ? '2px solid #27ae60' : '2px solid #ffd93d',
                  borderRadius: '15px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.3s ease',
                  fontWeight: currentSection === index ? '600' : '500',
                  transform: currentSection === index ? 'scale(1.02)' : 'scale(1)'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: completedSections.includes(section.id) ? '#27ae60' :
                             (currentSection === index ? 'white' : '#ffd93d'),
                  color: currentSection === index ? '#6c5ce7' : 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  flexShrink: 0
                }}>
                  {completedSections.includes(section.id) ? <FaCheck /> : index + 1}
                </div>
              
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    marginBottom: '4px'
                  }}>
                    {section.title}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: currentSection === index ? 'rgba(255,255,255,0.8)' :
                           completedSections.includes(section.id) ? '#27ae60' : '#fd79a8',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <FaClock /> {section.duration}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div style={{ marginTop: '25px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={() => markSectionComplete(currentSectionData.id)}
              disabled={completedSections.includes(currentSectionData.id) || loading}
              style={{
                padding: '16px',
                background: completedSections.includes(currentSectionData.id) ?
                           '#27ae60' : (loading ? '#bdc3c7' : 'linear-gradient(45deg, #ff6b6b, #ff8e8e)'),
                color: 'white',
                border: 'none',
                borderRadius: '15px',
                cursor: (completedSections.includes(currentSectionData.id) || loading) ? 'default' : 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                opacity: (completedSections.includes(currentSectionData.id) || loading) ? 0.7 : 1,
                fontSize: '15px',
                boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)'
              }}
            >
              <FaCheck />
              {completedSections.includes(currentSectionData.id) ? 'Completed! 🎉' :
               loading ? 'Saving... ⏳' : 'Mark as Complete ✅'}
            </button>
          
            {currentSectionData.type !== 'quiz' && (
              <button
                onClick={() => {
                  const quizSection = currentModule.sections.find(section => section.type === 'quiz');
                  if (quizSection) {
                    setCurrentSection(currentModule.sections.indexOf(quizSection));
                  } else {
                    alert('Quiz will be available after completing all sections! 🎯');
                  }
                }}
                style={{
                  padding: '16px',
                  background: 'linear-gradient(45deg, #fd79a8, #fdcb6e)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '15px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontSize: '15px',
                  boxShadow: '0 4px 15px rgba(253, 121, 168, 0.3)'
                }}
              >
                <FaFlag />
                Take Quiz! 🧠
              </button>
            )}
          </div>

          {/* Resources Section */}
          {currentSectionData.resources && currentSectionData.resources.length > 0 && (
            <div style={{ marginTop: '25px', paddingTop: '20px', borderTop: '2px solid #ffd93d' }}>
              <h4 style={{ color: '#6c5ce7', marginBottom: '15px', fontSize: '16px', fontWeight: '600' }}>Download Resources 📚</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {currentSectionData.resources.map((resource, index) => (
                  <button
                    key={index}
                    onClick={() => handleResourceDownload(resource)}
                    style={{
                      padding: '12px 15px',
                      background: '#f8f9fa',
                      border: '2px solid #6c5ce7',
                      borderRadius: '12px',
                      textDecoration: 'none',
                      color: '#6c5ce7',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontWeight: '500'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#6c5ce7';
                      e.target.style.color = 'white';
                      e.target.style.transform = 'scale(1.02)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#f8f9fa';
                      e.target.style.color = '#6c5ce7';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    {resource.type === 'pdf' ? <FaFilePdf /> : <FaExternalLinkAlt />}
                    {resource.name}
                  </button>
                ))}
              
                {currentSectionData.resources.length > 1 && (
                  <button
                    onClick={downloadAllResources}
                    style={{
                      padding: '12px 15px',
                      background: 'linear-gradient(45deg, #6c5ce7, #a29bfe)',
                      border: 'none',
                      borderRadius: '12px',
                      color: 'white',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      marginTop: '8px',
                      boxShadow: '0 4px 15px rgba(108, 92, 231, 0.3)'
                    }}
                  >
                    <FaDownload /> Download All Resources 📥
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div style={contentStyle}>
          {/* Content Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '30px',
            paddingBottom: '20px',
            borderBottom: '3px solid #ffd93d'
          }}>
            <h2 style={{ color: '#6c5ce7', margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>
              {currentSectionData.title}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: '#fd79a8',
                fontSize: '15px',
                fontWeight: '600',
                background: '#fff0f6',
                padding: '8px 12px',
                borderRadius: '20px'
              }}>
                <FaClock /> {currentSectionData.duration}
              </span>
              {currentSectionData.resources && currentSectionData.resources.length > 0 && (
                <button
                  onClick={downloadAllResources}
                  style={{
                    padding: '10px 16px',
                    background: '#f8f9fa',
                    border: '2px solid #6c5ce7',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '14px',
                    color: '#6c5ce7',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#6c5ce7';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#f8f9fa';
                    e.target.style.color = '#6c5ce7';
                  }}
                >
                  <FaDownload /> Download All 📥
                </button>
              )}
            </div>
          </div>

          {/* Dynamic Content Body */}
          <div style={{
            lineHeight: '1.7',
            color: '#2c3e50',
            fontSize: '16px'
          }}>
            {currentSectionData.type === 'quiz' ? (
              renderQuizContent()
            ) : (
              <>
                {currentSectionData.type === 'text' && (
                  <div
                    dangerouslySetInnerHTML={{ __html: currentSectionData.content }}
                    style={{
                      fontFamily: 'Poppins, sans-serif'
                    }}
                  />
                )}
              </>
            )}
          </div>

          {/* Navigation Buttons */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '40px',
            paddingTop: '25px',
            borderTop: '3px solid #ffd93d'
          }}>
            <button
              onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
              disabled={currentSection === 0}
              style={{
                padding: '16px 30px',
                background: currentSection === 0 ? '#f8f9fa' : 'linear-gradient(45deg, #fd79a8, #fdcb6e)',
                color: currentSection === 0 ? '#bdc3c7' : 'white',
                border: 'none',
                borderRadius: '20px',
                cursor: currentSection === 0 ? 'not-allowed' : 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '16px',
                opacity: currentSection === 0 ? 0.6 : 1,
                boxShadow: currentSection === 0 ? 'none' : '0 4px 15px rgba(253, 121, 168, 0.3)'
              }}
            >
              <FaChevronLeft />
              Previous ⬅️
            </button>
            <button
              onClick={() => {
                if (!completedSections.includes(currentSectionData.id)) {
                  markSectionComplete(currentSectionData.id);
                }
                if (currentSection < currentModule.sections.length - 1) {
                  setCurrentSection(currentSection + 1);
                } else {
                  navigate('/modules');
                }
              }}
              style={{
                padding: '16px 30px',
                background: 'linear-gradient(45deg, #6c5ce7, #a29bfe)',
                color: 'white',
                border: 'none',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '16px',
                boxShadow: '0 4px 15px rgba(108, 92, 231, 0.4)'
              }}
            >
              {currentSection < currentModule.sections.length - 1 ? (
                <>
                  Next Section ➡️
                  <FaChevronRight />
                </>
              ) : (
                <>
                  Finish Module! 🎉
                  <FaCheck />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Embedded CSS Styles - UPDATED WITH TEEN-FRIENDLY STYLING */}
      <style >{`
        .learning-content {
          max-width: 800px;
          margin: 0 auto;
        }
        .learning-content h2 {
          color: #6c5ce7;
          margin-bottom: 20px;
          font-size: 2rem;
          border-bottom: 4px solid #ffd93d;
          padding-bottom: 10px;
          font-weight: 700;
        }
        .learning-content h3 {
          color: #fd79a8;
          margin: 25px 0 15px 0;
          font-size: 1.5rem;
          font-weight: 600;
        }
        .learning-content h4 {
          color: #6c5ce7;
          margin: 20px 0 10px 0;
          font-size: 1.2rem;
          font-weight: 600;
        }
        .learning-content h5 {
          color: #fd79a8;
          margin: 15px 0 8px 0;
          font-size: 1.1rem;
          font-weight: 600;
        }
        .learning-content p {
          margin-bottom: 15px;
          line-height: 1.7;
          font-size: 16px;
        }
        .learning-content ul {
          margin-bottom: 20px;
          padding-left: 20px;
        }
        .learning-content ol {
          margin-bottom: 20px;
          padding-left: 20px;
        }
        .learning-content li {
          margin-bottom: 8px;
          line-height: 1.6;
          font-size: 15px;
        }
        .info-box {
          background: #e3f2fd;
          border-left: 6px solid #6c5ce7;
          padding: 20px;
          border-radius: 15px;
          margin: 20px 0;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
        }
        .warning-box {
          background: #fff3cd;
          border-left: 6px solid #ffd93d;
          padding: 20px;
          border-radius: 15px;
          margin: 20px 0;
          box-shadow: 0 4px 15px rgba(255, 217, 61, 0.2);
        }
        .terms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .term-card {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 15px;
          border: 2px solid #ffd93d;
          transition: transform 0.3s ease;
        }
        .term-card:hover {
          transform: translateY(-5px);
        }
        .term-card h4 {
          color: #6c5ce7;
          margin: 0 0 10px 0;
          font-size: 1.1rem;
        }
        .case-study {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          border: 2px solid #6c5ce7;
          margin: 20px 0;
        }
        .daily-tips {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .tip {
          background: white;
          padding: 20px;
          border-radius: 15px;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
          border: 2px solid #ffd93d;
          transition: transform 0.3s ease;
        }
        .tip:hover {
          transform: translateY(-5px);
        }
        .principle-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin: 25px 0;
        }
        .principle-card {
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 8px 25px rgba(108, 92, 231, 0.1);
          border: 2px solid #6c5ce7;
          transition: transform 0.3s ease;
        }
        .principle-card:hover {
          transform: translateY(-5px);
        }
        .principle-icon {
          font-size: 3rem;
          margin-bottom: 15px;
          text-align: center;
        }
        .lesotho-example {
          background: #e8f5e8;
          padding: 15px;
          border-radius: 10px;
          margin-top: 15px;
          border-left: 4px solid #27ae60;
        }
        .checklist {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin: 20px 0;
        }
        .checklist-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 12px;
          border-left: 6px solid #ff6b6b;
          transition: transform 0.3s ease;
        }
        .checklist-item:hover {
          transform: translateX(10px);
        }
        .password-rules {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 20px 0;
        }
        .rule {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          border: 2px solid #6c5ce7;
        }
        .technique {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          margin: 15px 0;
          border: 2px solid #ffd93d;
        }
        .example {
          background: #e8f5e8;
          padding: 20px;
          border-radius: 12px;
          margin: 15px 0;
          border-left: 6px solid #27ae60;
        }
        .password-examples {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .password-example {
          padding: 20px;
          border-radius: 15px;
          text-align: center;
          transition: transform 0.3s ease;
        }
        .password-example:hover {
          transform: scale(1.05);
        }
        .password-example.weak {
          background: #f8d7da;
          border: 3px solid #e74c3c;
        }
        .password-example.medium {
          background: #fff3cd;
          border: 3px solid #f39c12;
        }
        .password-example.strong {
          background: #d4edda;
          border: 3px solid #27ae60;
        }
        .case-study-main {
          background: #f8f9fa;
          padding: 30px;
          border-radius: 20px;
          border: 3px solid #6c5ce7;
          margin: 20px 0;
        }
        .timeline {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin: 20px 0;
        }
        .timeline-event {
          background: white;
          padding: 20px;
          border-radius: 12px;
          border-left: 6px solid #6c5ce7;
          transition: transform 0.3s ease;
        }
        .timeline-event:hover {
          transform: translateX(10px);
        }
        .lessons {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .lesson {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
          border: 2px solid #ffd93d;
        }
        .prevention-strategies {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 20px 0;
        }
        .quiz-questions {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin: 20px 0;
        }
        .question {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          border: 2px solid #6c5ce7;
        }
        .options {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 15px;
        }
        .options label {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          background: white;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }
        .options label:hover {
          background: #e3f2fd;
          border-color: #6c5ce7;
          transform: translateX(10px);
        }
        .scenario-questions {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin: 20px 0;
        }
        .scenario-question {
          background: #e3f2fd;
          padding: 25px;
          border-radius: 15px;
          border: 2px solid #6c5ce7;
        }
        .practical-exercise {
          background: #d4edda;
          padding: 25px;
          border-radius: 15px;
          margin: 20px 0;
          border: 2px solid #27ae60;
        }
        .plan-section {
          margin: 15px 0;
        }
        .quiz-submission {
          text-align: center;
          margin: 30px 0;
        }
        input[type="checkbox"] {
          transform: scale(1.3);
          margin-right: 12px;
        }
        input[type="radio"] {
          transform: scale(1.2);
          margin-right: 10px;
        }
        .threat-category {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          margin: 15px 0;
          border-left: 6px solid #e74c3c;
        }
        .exercise {
          background: #e8f5e8;
          padding: 25px;
          border-radius: 15px;
          margin: 20px 0;
          border: 2px solid #27ae60;
        }
        .footprint-types {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 20px 0;
        }
        .footprint-type {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          border: 2px solid #ffd93d;
        }
        .tips-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .tip-card {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
          border: 2px solid #6c5ce7;
          transition: transform 0.3s ease;
        }
        .tip-card:hover {
          transform: translateY(-5px);
        }
        .safety-indicators {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .indicator {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          border-left: 6px solid #27ae60;
        }
        .red-flags {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .flag {
          background: #f8d7da;
          padding: 20px;
          border-radius: 12px;
          border: 2px solid #e74c3c;
        }
        .download-safety {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .practice {
          background: #d4edda;
          padding: 20px;
          border-radius: 12px;
          border: 2px solid #27ae60;
        }
        .browser-settings {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          margin: 20px 0;
          border: 2px solid #6c5ce7;
        }
        .prevention-strategies {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 20px 0;
        }
        code {
          background: #2c3e50;
          color: white;
          padding: 6px 10px;
          border-radius: 8px;
          font-family: 'Courier New', monospace;
          font-size: 14px;
          border: 1px solid #ffd93d;
        }
        strong {
          color: #6c5ce7;
          font-weight: 700;
        }
        em {
          color: #fd79a8;
          font-style: italic;
        }
        /* New teen-friendly elements */
        .fun-fact {
          background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
          color: white;
          padding: 20px;
          border-radius: 15px;
          margin: 20px 0;
          text-align: center;
          box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
        }
        .pro-tip {
          background: linear-gradient(45deg, #6c5ce7, #a29bfe);
          color: white;
          padding: 20px;
          border-radius: 15px;
          margin: 20px 0;
          text-align: center;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.3);
        }
        .achievement {
          background: linear-gradient(45deg, #ffd93d, #fdcb6e);
          color: #2c3e50;
          padding: 25px;
          border-radius: 20px;
          margin: 20px 0;
          text-align: center;
          box-shadow: 0 4px 15px rgba(255, 217, 61, 0.3);
          border: 3px solid #6c5ce7;
        }
        .achievement-unlocked {
          background: linear-gradient(45deg, #27ae60, #2ecc71);
          color: white;
          padding: 25px;
          border-radius: 20px;
          margin: 20px 0;
          text-align: center;
          box-shadow: 0 4px 15px rgba(39, 174, 96, 0.3);
        }
        .moral-of-story {
          background: linear-gradient(45deg, #fd79a8, #fdcb6e);
          color: white;
          padding: 25px;
          border-radius: 20px;
          margin: 20px 0;
          text-align: center;
          box-shadow: 0 4px 15px rgba(253, 121, 168, 0.3);
        }
        /* Additional styles for new content */
        .techniques-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .technique {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          border-left: 6px solid #6c5ce7;
          transition: transform 0.3s ease;
        }
        .technique:hover {
          transform: translateY(-5px);
        }
        .psychology {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .principle {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
          border: 2px solid #ffd93d;
        }
        .scenarios {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin: 20px 0;
        }
        .scenario {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          border: 2px solid #6c5ce7;
        }
        .protection {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .strategy {
          background: #d4edda;
          padding: 20px;
          border-radius: 12px;
          border: 2px solid #27ae60;
        }
        .red-flags-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin: 20px 0;
        }
        .red-flag {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          border-left: 6px solid #e74c3c;
        }
        .advanced-techniques {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .email-example {
          padding: 25px;
          border-radius: 15px;
          margin: 15px 0;
        }
        .email-example.phishing {
          background: #f8d7da;
          border: 3px solid #e74c3c;
        }
        .email-example.legitimate {
          background: #d4edda;
          border: 3px solid #27ae60;
        }
        .verification-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .step {
          background: #e3f2fd;
          padding: 20px;
          border-radius: 12px;
          text-align: center;
          border: 2px solid #6c5ce7;
        }
        .reporting {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .report-method {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          text-align: center;
          border: 2px solid #ffd93d;
        }
        .privacy-settings {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .setting {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          border: 2px solid #6c5ce7;
        }
        .scams {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .scam {
          background: #fff3cd;
          padding: 20px;
          border-radius: 12px;
          border: 2px solid #ffd93d;
        }
        .content-guidelines {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin: 20px 0;
        }
        .guideline {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          border: 2px solid #6c5ce7;
        }
        .account-security {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .measure {
          background: #e3f2fd;
          padding: 20px;
          border-radius: 12px;
          text-align: center;
          border: 2px solid #6c5ce7;
        }
        .platform-tips {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin: 20px 0;
        }
        .platform {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 12px;
          border: 2px solid #ffd93d;
        }
        .footprint-management {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .tip {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
          border: 2px solid #6c5ce7;
        }
        .response-options {
          margin: 15px 0;
        }
        .option {
          padding: 15px;
          border-radius: 10px;
          margin: 10px 0;
        }
        .option.correct {
          background: #d4edda;
          border-left: 6px solid #27ae60;
        }
        .option.incorrect {
          background: #f8d7da;
          border-left: 6px solid #e74c3c;
        }
        .learning-points {
          background: #e3f2fd;
          padding: 20px;
          border-radius: 12px;
          margin-top: 15px;
          border: 2px solid #6c5ce7;
        }
        .defense-toolkit {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin: 20px 0;
        }
        .tool {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          border: 2px solid #ffd93d;
        }
        .defense-plan {
          background: #e8f5e8;
          padding: 30px;
          border-radius: 20px;
          margin: 20px 0;
          border: 3px solid #27ae60;
        }
        .plan-section {
          margin: 20px 0;
        }
        .improvement {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .habit {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
          border: 2px solid #6c5ce7;
        }
        /* Password Manager Styles */
        .password-managers {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin: 20px 0;
        }
        .manager {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          border: 2px solid #6c5ce7;
        }
        .setup-guide {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin: 20px 0;
        }
        .setup-step {
          background: #e3f2fd;
          padding: 20px;
          border-radius: 12px;
          border-left: 6px solid #6c5ce7;
        }
        .master-password {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          margin: 20px 0;
          border: 2px solid #ffd93d;
        }
        .security-tips {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        .tip {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
          border: 2px solid #6c5ce7;
        }
        /* 2FA Styles */
        .2fa-types {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin: 20px 0;
        }
        .2fa-type {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          border: 2px solid #6c5ce7;
        }
        .setup-steps {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin: 20px 0;
        }
        .step {
          background: #e8f5e8;
          padding: 20px;
          border-radius: 12px;
          border-left: 6px solid #27ae60;
        }
        .priority-accounts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 20px 0;
        }
        .account-priority {
          padding: 25px;
          border-radius: 15px;
        }
        .account-priority.high {
          background: #f8d7da;
          border: 3px solid #e74c3c;
        }
        .account-priority.medium {
          background: #fff3cd;
          border: 3px solid #f39c12;
        }
        .backup-plan {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 15px;
          margin: 20px 0;
          border: 2px solid #6c5ce7;
        }
        .backup-method {
          background: white;
          padding: 20px;
          border-radius: 12px;
          margin: 15px 0;
          border-left: 6px solid #27ae60;
        }
      `}</style>
    </div>
  );
};

export default LearningMaterial;