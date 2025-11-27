/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, updateDoc, arrayUnion, increment, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { 
  FaClock, 
  FaCheck, 
  FaTimes, 
  FaArrowLeft, 
  FaFlag,
  FaQuestionCircle,
  FaExclamationTriangle,
  FaTrophy,
  FaAward,
  FaRedo,
  FaChartLine,
  FaLock,
  FaFire,
  FaRocket,
  FaGamepad,
  FaStar,
  FaHeart,
  FaCrown,
  FaShieldAlt
} from 'react-icons/fa';

const Quiz = ({ user }) => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);

  const questionBanks = {
    1: [
      {
        id: 1,
        question: "🎯 What's the main goal of cybersecurity?",
        type: "multiple_choice",
        options: [
          "💨 Make computers super fast",
          "🛡️ Protect your digital life from hackers and creeps", 
          "🚀 Boost your internet to lightspeed",
          "🎁 Get free stuff online"
        ],
        correctAnswer: "🛡️ Protect your digital life from hackers and creeps",
        explanation: "Cybersecurity is your digital bodyguard! It protects your phones, games, and social media from the bad guys! 💪"
      },
      {
        id: 2,
        question: "🤔 True or False: A super strong password only needs 8 characters",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "LOL no way! 😂 You need AT LEAST 12 characters to be a password BOSS! Think long and strong! 💪"
      },
      {
        id: 3,
        question: "🦠 Which of these is digital GERMS (malware)?",
        type: "multiple_choice",
        options: [
          "📝 Microsoft Word",
          "🌐 Google Chrome",
          "🦠 Computer virus (the icky kind!)",
          "📡 WiFi router"
        ],
        correctAnswer: "🦠 Computer virus (the icky kind!)",
        explanation: "Malware is like digital GERMS! 🦠 Viruses, worms, and ransomware want to mess up your stuff! Keep antivirus handy! 🛡️"
      },
      {
        id: 4,
        question: "🎣 Phishing only happens in emails, right?",
        type: "true_false", 
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "PSHHH! 😏 Phishers are EVERYWHERE! SMS, WhatsApp, TikTok DMs... they'll try ANY app to catch you! 🎣"
      },
      {
        id: 5,
        question: "📧 You get a SUS email asking for your password. What do you do?",
        type: "multiple_choice",
        options: [
          "🤦‍♂️ Reply with your password (big oops!)",
          "📤 Forward to your whole squad",
          "🗑️ DELETE that sketchy message ASAP! 🚫",
          "🕵️‍♂️ Click every link to investigate (danger!)"
        ],
        correctAnswer: "🗑️ DELETE that sketchy message ASAP! 🚫",
        explanation: "NEVER trust password beggars! 🚫 Delete that trash and keep your secrets SAFE! 🔐 Your future self will thank you! 😎"
      },
      {
        id: 6,
        question: "☕ Public WiFi at cafes is TOTALLY safe for banking, right?",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False", 
        explanation: "HELL NO! 😱 Public WiFi = public peeking! 👀 Hackers can watch everything! Save banking for secure networks! 🏠"
      },
      {
        id: 7,
        question: "🔒 What does the LOCK icon in your browser mean?",
        type: "multiple_choice",
        options: [
          "🎉 Website is FREE!",
          "🛡️ Your connection is ENCRYPTED and SAFE!",
          "📹 This site has cool videos",
          "🏛️ Government official site"
        ],
        correctAnswer: "🛡️ Your connection is ENCRYPTED and SAFE!",
        explanation: "That little lock = YOUR BODYGUARD! 🔒 It means hackers can't spy on what you're doing! Super important for login stuff! 🔐"
      },
      {
        id: 8,
        question: "🧠 Using the SAME password everywhere is smart because it's easy to remember",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "BIG MISTAKE! 🚨 If one account gets hacked, they get ALL your accounts! Mix it up like your TikTok feed! 🎵"
      },
      {
        id: 9,
        question: "📱 Which is a PRO move for social media safety?",
        type: "multiple_choice",
        options: [
          "📍 Share your live location 24/7",
          "👥 Accept every random friend request",
          "⚙️ Lock down your privacy settings! 🔒",
          "📞 Post your phone number publicly"
        ],
        correctAnswer: "⚙️ Lock down your privacy settings! 🔒",
        explanation: "PRIVACY SETTINGS = YOUR SUPERPOWER! 🦸‍♀️ Keep your stuff for REAL friends only, not creepy strangers! 👀"
      },
      {
        id: 10,
        question: "🔐 Two-factor authentication makes your accounts WEAKER",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "WRONG! 2FA is like a SECRET HANDSHAKE! 🤝 Password + phone = DOUBLE protection! Hackers HATE this! 😈"
      }
    ],
    2: [
      {
        id: 1,
        question: "💪 How long should a BEAST MODE password be?",
        type: "multiple_choice",
        options: ["6 chars 😴", "8 chars 🙄", "12 chars 💪", "16 chars 🦸‍♂️"],
        correctAnswer: "12 chars 💪",
        explanation: "12+ characters = HACKER PROOF! 💪 Short passwords get cracked in SECONDS! Think LONG and AWESOME! 🚀"
      },
      {
        id: 2,
        question: "🎂 Using your birthday in passwords is GENIUS because it's easy to remember",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "BIG NOPE! 🚨 Your birthday is the FIRST thing hackers guess! Be unpredictable like your favorite plot twist! 🎬"
      },
      {
        id: 3,
        question: "🎨 Which password method is both SECURE and MEMORABLE?",
        type: "multiple_choice",
        options: [
          "📚 Basic dictionary words",
          "💬 The PASS PHRASE method (so smart!)",
          "📱 Your phone number (lame!)",
          "🔢 Simple patterns like '123456' (basic!)"
        ],
        correctAnswer: "💬 The PASS PHRASE method (so smart!)",
        explanation: "Passphrases = YOUR SECRET WEAPON! 🎯 Turn 'I love pizza and gaming!' into 'IL0v3P!zza&Gam!ng!' - Strong AND memorable! 🤩"
      },
      {
        id: 4,
        question: "📝 Password managers are LESS safe than writing passwords in your notebook",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "FALSE! 📝 Notebook = can get lost/stolen! 📱 Password manager = ENCRYPTED digital vault! Much safer! 🔒"
      },
      {
        id: 5,
        question: "🎯 What's the BIGGEST win with password managers?",
        type: "multiple_choice",
        options: [
          "✨ Makes passwords shorter",
          "🦸‍♂️ Creates UNIQUE super-passwords for EVERY account!",
          "📤 Shares passwords with BFFs",
          "🎪 Removes all passwords (dream on!)"
        ],
        correctAnswer: "🦸‍♂️ Creates UNIQUE super-passwords for EVERY account!",
        explanation: "ONE master password to rule them all! 👑 The manager creates random BEAST passwords for everything else! No more forgetting! 🧠"
      },
      {
        id: 6,
        question: "🔄 You should change passwords EVERY WEEK for max security",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "TOO MUCH! 😫 Weekly changes = weak 'Password123, Password124...' patterns. Change every 3-6 months or if something's fishy! 🎣"
      },
      {
        id: 7,
        question: "🏆 Which password is an ABSOLUTE BEAST?",
        type: "multiple_choice",
        options: [
          "password123 🙈",
          "P@ssw0rd! 😴",
          "IL0v3Cyb3rS3cur1ty@L3s0th0! 💪",
          "123456789 🤦‍♂️"
        ],
        correctAnswer: "IL0v3Cyb3rS3cur1ty@L3s0th0! 💪",
        explanation: "NOW THAT'S A PASSWORD! 🏆 Long, mixed case, numbers, symbols, AND Lesotho pride! Hackers would CRY trying to crack this! 😭"
      },
      {
        id: 8,
        question: "🔐 Two-factor authentication means you can use weak passwords",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "NOPE! 2FA is your SIDEKICK, not your REPLACEMENT! 🦸‍♂️🦸‍♀️ You still need strong passwords - they work as a TEAM! 👯"
      },
      {
        id: 9,
        question: "🚨 You think a password got HACKED. What do you do?",
        type: "multiple_choice",
        options: [
          "🤷‍♂️ Wait and see what happens",
          "⚡ CHANGE IT IMMEDIATELY on ALL accounts! 🏃‍♂️",
          "📢 Tell your whole friend group",
          "📝 Write it down somewhere 'safe'"
        ],
        correctAnswer: "⚡ CHANGE IT IMMEDIATELY on ALL accounts! 🏃‍♂️",
        explanation: "EMERGENCY MODE! 🚨 Change that password FASTER than you skip boring TikTok! ⚡ Then enable 2FA everywhere! 🔒"
      },
      {
        id: 10,
        question: "🎭 Using same password for 'unimportant' accounts is fine",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "TRAP! 🎣 Hackers use 'unimportant' accounts to reach your IMPORTANT stuff! Every account gets UNIQUE love! 💖"
      }
    ],
    3: [
      {
        id: 1,
        question: "🎣 What do phishing scammers REALLY want?",
        type: "multiple_choice",
        options: [
          "🚀 Make your phone faster",
          "🎁 Your passwords and personal info! 👀",
          "📱 Install helpful apps",
          "💨 Boost your internet"
        ],
        correctAnswer: "🎁 Your passwords and personal info! 👀",
        explanation: "Phishers are DIGITAL PICKPOCKETS! 🎣 They want your login deets, EcoCash PIN, everything! Don't be their next victim! 🚫"
      },
      {
        id: 2,
        question: "📧 Real companies often email asking you to 'verify your account' by clicking links",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "SKETCHY ALERT! 🚨 Real companies DON'T randomly ask for verification via email links. Type their website yourself! 🔍"
      },
      {
        id: 3,
        question: "🚩 Which is a MAJOR red flag in sus emails?",
        type: "multiple_choice",
        options: [
          "🏢 Professional logos",
          "⏰ URGENT! ACT NOW! panic language! 😱",
          "📞 Clear contact info",
          "📝 Perfect grammar"
        ],
        correctAnswer: "⏰ URGENT! ACT NOW! panic language! 😱",
        explanation: "PRESSURE TACTIC! ⏰ They want you to panic-click without thinking! Stay calm and DELETE that nonsense! 🗑️"
      },
      {
        id: 4,
        question: "🎯 Phishing only targets rich people and big companies",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "EVERYONE'S A TARGET! 🎯 Students have social media, games, EcoCash... Scammers want it ALL! Protect yourself! 🛡️"
      },
      {
        id: 5,
        question: "🏫 You get a 'school' email asking for personal info. What do you do?",
        type: "multiple_choice",
        options: [
          "📝 Reply immediately with everything",
          "🔗 Click links to 'check if it's real'",
          "📞 Contact school DIRECTLY using REAL contacts! ✅",
          "📤 Forward to all classmates"
        ],
        correctAnswer: "📞 Contact school DIRECTLY using REAL contacts! ✅",
        explanation: "SMART MOVE! 🧠 Never trust random emails. Use phone numbers/websites you ALREADY know are real! 📚"
      },
      {
        id: 6,
        question: "📨 You should always open emails from strangers to see what they want",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "DANGER ZONE! 🚷 Unknown emails with attachments/links = potential MALWARE! When in doubt, throw it out! 🗑️"
      },
      {
        id: 7,
        question: "🎯 What's 'spear phishing'?",
        type: "multiple_choice",
        options: [
          "🎣 Fishing with actual spears",
          "🕵️‍♂️ Personalized phishing targeting SPECIFIC people!",
          "🔒 Super secure email",
          "🚫 Blocking spam emails"
        ],
        correctAnswer: "🕵️‍♂️ Personalized phishing targeting SPECIFIC people!",
        explanation: "CREEPY STALKER PHISHING! 🕵️‍♂️ They research YOU specifically to make scams more believable. Watch out! 👀"
      },
      {
        id: 8,
        question: "📧 Checking sender email addresses guarantees an email is safe",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "FOOLED YA! 😈 Scammers FAKE sender addresses! Look for MULTIPLE red flags, not just the address! 🚩🚩🚩"
      },
      {
        id: 9,
        question: "📎 What's the SAFEST way to handle email attachments?",
        type: "multiple_choice",
        options: [
          "📂 Open all attachments from friends",
          "🔍 SCAN with antivirus BEFORE opening! 🛡️",
          "⚡ Open immediately if they look important",
          "📤 Forward sus attachments to friends"
        ],
        correctAnswer: "🔍 SCAN with antivirus BEFORE opening! 🛡️",
        explanation: "SAFETY FIRST! 🛡️ Even friends' accounts can get HACKED! Scan everything like it's suspicious! 🔍"
      },
      {
        id: 10,
        question: "📝 Phishing emails always have bad grammar and spelling mistakes",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "OLD SCHOOL! 😎 Modern phishers are PROS with perfect grammar and legit-looking designs. Don't get fooled! 🤔"
      }
    ],
    4: [
      {
        id: 1,
        question: "🔒 Why should you check social media privacy settings?",
        type: "multiple_choice",
        options: [
          "✨ Make your profile look cooler",
          "👀 Control who sees your personal stuff! ✅",
          "📈 Get more followers",
          "🚀 Make apps faster"
        ],
        correctAnswer: "👀 Control who sees your personal stuff! ✅",
        explanation: "PRIVACY SETTINGS = YOUR BOUNDARIES! 🎯 Keep your life private from creeps and future employers! 👔"
      },
      {
        id: 2,
        question: "📍 Sharing your live location on social media is totally safe",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "DANGER ZONE! 🚨 Live location = telling strangers exactly where you are AND when you're not home! 😱"
      },
      {
        id: 3,
        question: "📱 Which is a PRO social media move?",
        type: "multiple_choice",
        options: [
          "👥 Accept every random follow request",
          "📞 Post your number publicly",
          "🔐 DIFFERENT passwords for each app! 💪",
          "📅 Post your daily routine 24/7"
        ],
        correctAnswer: "🔐 DIFFERENT passwords for each app! 💪",
        explanation: "PASSWORD VARIETY = SAFETY! 🌈 If one app gets hacked, the others stay SAFE! Mix it up! 🎨"
      },
      {
        id: 4,
        question: "🤝 Social media apps NEVER share your data with other companies",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "SURPRISE! 🎭 Most apps share SOME data with partners (read the boring terms!). Be careful what you share! 🤫"
      },
      {
        id: 5,
        question: "📸 Before posting a photo, you should...",
        type: "multiple_choice",
        options: [
          "⚡ Post immediately for max likes",
          "🤔 Think: 'Who might see this now AND in 5 years?' 🧠",
          "🏷️ Add 100 hashtags",
          "👯 Tag everyone you've ever met"
        ],
        correctAnswer: "🤔 Think: 'Who might see this now AND in 5 years?' 🧠",
        explanation: "FUTURE-PROOF YOUR POSTS! 🔮 Would future you, your boss, or grandma be cool with this? Think THEN post! 💭"
      },
      {
        id: 6,
        question: "🗑️ Deleting a post erases it from the internet forever",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "INTERNET = FOREVER! 📜 Screenshots, shares, backups... assume NOTHING ever truly disappears online! 🌐"
      },
      {
        id: 7,
        question: "📍 What's 'geotagging'?",
        type: "multiple_choice",
        options: [
          "🎯 Adding your location to posts",
          "🎮 A social media game",
          "🔒 A privacy feature",
          "📈 Follower booster"
        ],
        correctAnswer: "🎯 Adding your location to posts",
        explanation: "Geotagging = digital breadcrumbs! 🍞 Shows where you hang out, work, live... use sparingly! 🎯"
      },
      {
        id: 8,
        question: "🔑 Using same login for all social apps is convenient and safe",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "CONVENIENT = DANGEROUS! 🚨 One hack = ALL your accounts compromised! Unique passwords save lives! 💖"
      },
      {
        id: 9,
        question: "🚫 Which info should NEVER be public on social media?",
        type: "multiple_choice",
        options: [
          "🎵 Your favorite songs",
          "🏠 Home address & phone number! 🔒",
          "🎬 Movie opinions",
          "🐶 Pet photos"
        ],
        correctAnswer: "🏠 Home address & phone number! 🔒",
        explanation: "KEEP IT SECRET, KEEP IT SAFE! 🗝️ Personal contact info = gold for creeps and scammers! PRIVATE ONLY! 🤫"
      },
      {
        id: 10,
        question: "💬 Social media DMs are always 100% private and secure",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "MYTH BUSTED! 💥 DMs can be screenshotted, forwarded, or even seen by app admins. Don't share super secrets! 🤐"
      }
    ],
    5: [
      {
        id: 1,
        question: "😔 What is cyberbullying?",
        type: "multiple_choice",
        options: [
          "🎮 A type of video game",
          "💻 Using tech to harass or threaten people 😢",
          "🛡️ Security software",
          "🔒 Privacy method"
        ],
        correctAnswer: "💻 Using tech to harass or threaten people 😢",
        explanation: "Cyberbullying = digital meanness that HURTS! 😔 Messages, posts, shares meant to embarrass or threaten. NOT COOL! 👎"
      },
      {
        id: 2,
        question: "💔 Cyberbullying isn't as bad as physical bullying because it's not 'real'",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "WRONG! 😠 Cyberbullying can be WORSE - it follows you 24/7, spreads fast, and leaves digital scars! 🩹"
      },
      {
        id: 3,
        question: "🎯 Which is definitely cyberbullying?",
        type: "multiple_choice",
        options: [
          "👋 Friendly classmate message",
          "📸 Repeatedly posting embarrassing pics WITHOUT consent 😞",
          "📚 Sharing cool articles",
          "🎮 Gaming with friends"
        ],
        correctAnswer: "📸 Repeatedly posting embarrassing pics WITHOUT consent 😞",
        explanation: "Sharing embarrassing stuff without permission = DIGITAL BULLYING! 🚫 Consent matters ALWAYS! 🙏"
      },
      {
        id: 4,
        question: "🙈 Ignoring cyberbullying usually makes it stop",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "Sometimes ignoring helps, but often bullies ESCALATE! 🚨 Speak up, get help, don't suffer alone! 🗣️"
      },
      {
        id: 5,
        question: "🆘 You're being cyberbullied. First step?",
        type: "multiple_choice",
        options: [
          "💢 Fight back with same energy",
          "📱 Delete all your apps",
          "👨‍👩‍👧‍👦 Tell trusted adult AND save evidence! 📸",
          "🤐 Pretend it's not happening"
        ],
        correctAnswer: "👨‍👩‍👧‍👦 Tell trusted adult AND save evidence! 📸",
        explanation: "TEAMWORK MAKES THE DREAM WORK! 👯 Tell someone you trust AND screenshot everything - evidence is POWER! 💪"
      },
      {
        id: 6,
        question: "💪 Only 'weak' people get affected by cyberbullying",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "BULLYING HURTS EVERYONE! 😢 Strong, weak, popular, quiet - NO ONE deserves to be treated badly! ❤️"
      },
      {
        id: 7,
        question: "👥 What's 'bystander intervention'?",
        type: "multiple_choice",
        options: [
          "👀 Watching bullying happen",
          "📹 Recording for 'entertainment'",
          "🦸‍♂️ Witnesses stepping up to STOP bullying! 💪",
          "🎭 Joining in to fit in"
        ],
        correctAnswer: "🦸‍♂️ Witnesses stepping up to STOP bullying! 💪",
        explanation: "BE A HERO, NOT A BYSTANDER! 🦸‍♀️ If you see bullying, speak up, report it, support the victim! 🌟"
      },
      {
        id: 8,
        question: "🌱 Cyberbullying is just normal teen drama",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "BULLYING IS NEVER 'NORMAL'! 🚫 It's harmful behavior that can cause real trauma. Always take it seriously! 🔍"
      },
      {
        id: 9,
        question: "🛡️ Which app feature is your BEST WEAPON against cyberbullies?",
        type: "multiple_choice",
        options: [
          "👍 Like button",
          "🚫 BLOCK & REPORT functions! 🎯",
          "🎨 Profile colors",
          "🎮 Games"
        ],
        correctAnswer: "🚫 BLOCK & REPORT functions! 🎯",
        explanation: "BLOCK = digital forcefield! 🛡️ REPORT = calling the authorities! Use these SUPERPOWERS! 🦸‍♂️"
      },
      {
        id: 10,
        question: "👀 Seeing someone else get cyberbullied is none of your business",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "WRONG! 🌍 We're all in this together! Supporting victims and reporting bullying makes the internet better for EVERYONE! 💫"
      }
    ],
    6: [
      {
        id: 1,
        question: "📱 What's the MOST important mobile security feature?",
        type: "multiple_choice",
        options: [
          "🌈 Colorful phone case",
          "🔒 Screen lock with STRONG password/PIN! 💪",
          "🖼️ Cool wallpapers",
          "📱 Lots of social apps"
        ],
        correctAnswer: "🔒 Screen lock with STRONG password/PIN! 💪",
        explanation: "SCREEN LOCK = YOUR FIRST DEFENSE! 🛡️ No weak patterns like 'L' or 'Z' - make it a BEAST! 🦁"
      },
      {
        id: 2,
        question: "💾 It's safe to download apps from any 'free software' website",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "DANGER ZONE! 🚷 Only use OFFICIAL app stores! Random sites = MALWARE city! 🦠 Stick to Google Play/App Store! 🏪"
      },
      {
        id: 3,
        question: "⚡ Which habit makes your phone SUPER secure?",
        type: "multiple_choice",
        options: [
          "📡 Bluetooth always on",
          "🏦 Banking on public WiFi",
          "🔄 Installing updates IMMEDIATELY! 🚀",
          "🔑 Sharing password with BFFs"
        ],
        correctAnswer: "🔄 Installing updates IMMEDIATELY! 🚀",
        explanation: "UPDATES = SECURITY PATCHES! 🛠️ They fix holes that hackers exploit. Update like your digital life depends on it! 💻"
      },
      {
        id: 4,
        question: "🦠 Mobile phones are immune to viruses",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        explanation: "MYTH BUSTED! 💥 Phones get viruses from sketchy apps, websites, and networks. Protect your pocket computer! 📱"
      },
      {
        id: 5,
        question: "💰 Selling your old phone? What do you do FIRST?",
        type: "multiple_choice",
        options: [
          "📸 Just delete photos",
          "🔄 FACTORY RESET + remove SIM/SD cards! 🧹",
          "🎁 Give it away with all your data",
          "📱 Only remove social apps"
        ],
        correctAnswer: "🔄 FACTORY RESET + remove SIM/SD cards! 🧹",
        explanation: "FACTORY RESET = DIGITAL BRAIN WASH! 🧼 Removes ALL your personal stuff. Don't let strangers see your life! 👀"
      },
      {
        id: 6,
        question: "👆 Fingerprint/face ID is less secure than passwords",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "BIOMETRICS = FUTURE SECURITY! 🔮 Your face/fingerprint are UNIQUE and can't be guessed like passwords! 🎯"
      },
      {
        id: 7,
        question: "🔒 What's a 'mobile VPN' and when do you need it?",
        type: "multiple_choice",
        options: [
          "🎮 Mobile game",
          "🛡️ Encrypted tunnel for SAFE public WiFi! ✅",
          "💨 Faster internet",
          "📱 Social feature"
        ],
        correctAnswer: "🛡️ Encrypted tunnel for SAFE public WiFi! ✅",
        explanation: "VPN = INVISIBILITY CLOAK! 🧙‍♂️ On public WiFi, it hides your data from peeping Toms! Essential for cafes, airports! ☕"
      },
      {
        id: 8,
        question: "✅ You should grant ALL permissions that apps request",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "QUESTION EVERYTHING! 🤔 Why does a calculator need your location? Why does a game need your contacts? Be suspicious! 🕵️‍♀️"
      },
      {
        id: 9,
        question: "🔍 Lost your phone? Which feature is your HERO?",
        type: "multiple_choice",
        options: [
          "📷 Camera",
          "📍 Find My Device/Find My iPhone! 🎯",
          "💬 Social apps",
          "🧮 Calculator"
        ],
        correctAnswer: "📍 Find My Device/Find My iPhone! 🎯",
        explanation: "FIND MY DEVICE = DIGITAL BLOODHOUND! 🐕 Can locate, lock, or ERASE your lost phone remotely. Set it up NOW! ⚡"
      },
      {
        id: 10,
        question: "💎 Only expensive phones need security",
        type: "true_false",
        options: ["✅ True", "❌ False"],
        correctAnswer: "❌ False",
        explanation: "ALL PHONES MATTER! 📱 Cheap or expensive, they all have your photos, messages, accounts. Protect EVERY device! 🛡️"
      }
    ]
  };

  useEffect(() => {
    // Fetch user data first
    const fetchUserData = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            setUserData(userDoc.data());
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
    };

    fetchUserData();

    // Set up questions
    if (questionBanks[moduleId]) {
      const randomQuestions = [...questionBanks[moduleId]]
        .sort(() => 0.5 - Math.random())
        .slice(0, 10);
      setQuestions(randomQuestions);
      setLoading(false);
    }
  }, [moduleId]);

  useEffect(() => {
    let timer;
    if (quizStarted && timeLeft > 0 && !showResult) {
      timer = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && !showResult) {
      handleFinishQuiz();
    }
    return () => clearInterval(timer);
  }, [quizStarted, timeLeft, showResult]);

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNext = async () => {
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setAnsweredQuestions([...answeredQuestions, {
      question: questions[currentQuestion].question,
      selectedAnswer,
      correctAnswer: questions[currentQuestion].correctAnswer,
      isCorrect: selectedAnswer === questions[currentQuestion].correctAnswer
    }]);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
    } else {
      await handleFinishQuiz();
    }
  };

  const calculatePoints = (finalScore, timeSpent, questionsCount) => {
    let points = 0;
    
    // Base points for completing quiz
    points += 100;
    
    // Performance bonus
    if (finalScore >= 90) points += 500;
    else if (finalScore >= 80) points += 400;
    else if (finalScore >= 70) points += 300;
    else if (finalScore >= 60) points += 200;
    else if (finalScore >= 50) points += 100;
    else points += 50;
    
    // Time bonus
    if (timeSpent < 300) { // Less than 5 minutes
      points += 100;
    }
    
    // Perfect score bonus
    if (finalScore === 100) {
      points += 200;
    }
    
    return points;
  };

  // 🚨 UPDATED: Only create certificate if BOTH requirements are met
  const checkCertificateEligibility = async (userData, finalScore, moduleId) => {
    if (!userData || finalScore < 70) return false;

    const quizResults = userData.quizResults || [];
    
    // Count modules with 70% or higher scores
    const highScoreResults = quizResults.filter(result => result.score >= 70);
    const uniqueHighScoreModules = [...new Set(highScoreResults.map(result => result.moduleId))];
    
    // Certificate is valid ONLY if:
    // 1. Has quiz result with score >= 70 for this module
    // 2. User has completed at least 2 different modules with 70%+ scores
    const hasHighScore = finalScore >= 70;
    const hasEnoughModules = uniqueHighScoreModules.length >= 2;
    
    return hasHighScore && hasEnoughModules;
  };

  const handleFinishQuiz = async () => {
    const finalScore = Math.round((score / questions.length) * 100);
    const timeSpent = 600 - timeLeft;
    const pointsEarned = calculatePoints(finalScore, timeSpent, questions.length);
    
    setShowResult(true);

    if (user) {
      try {
        const userRef = doc(db, 'users', user.uid);
        
        // Create quiz result object
        const quizResult = {
          moduleId: parseInt(moduleId),
          moduleName: getModuleName(moduleId),
          score: finalScore,
          totalQuestions: questions.length,
          correctAnswers: score,
          timestamp: new Date(),
          timeSpent: timeSpent,
          answeredQuestions: answeredQuestions,
          pointsEarned: pointsEarned
        };

        // Update user document with quiz results
        await updateDoc(userRef, {
          quizResults: arrayUnion(quizResult),
          lastActivity: new Date(),
          totalScore: increment(pointsEarned),
          [`quizScores.${moduleId}`]: {
            percentage: finalScore,
            submittedAt: new Date(),
            timeSpent: timeSpent,
            correctAnswers: score,
            totalQuestions: questions.length
          }
        });

        // 🚨 UPDATED: Only create certificate if BOTH requirements are met
        const isEligibleForCertificate = await checkCertificateEligibility(userData, finalScore, moduleId);
        
        if (isEligibleForCertificate) {
          const certificateData = {
            moduleId: parseInt(moduleId),
            moduleName: getModuleName(moduleId),
            score: finalScore,
            date: new Date(),
            certificateId: `LHS-CS-${moduleId}-${Date.now()}`,
            issuedAt: new Date().toISOString(),
            requirementsMet: true
          };

          await updateDoc(userRef, {
            certificates: arrayUnion(certificateData)
          });
          
          console.log('✅ Certificate awarded - All requirements met');
        } else {
          console.log('❌ Certificate not awarded - Requirements not met');
        }

        // Update module progress regardless of certificate
        await updateDoc(userRef, {
          [`moduleProgress.${moduleId}`]: {
            completed: questions.length,
            total: questions.length,
            percentage: finalScore,
            isCompleted: finalScore >= 70,
            lastUpdated: new Date()
          }
        });

        console.log('Quiz results saved successfully!');
        
      } catch (error) {
        console.error('Error saving quiz result:', error);
        alert('😅 Oops! Error saving your quiz results. Please try again!');
      }
    }
  };

  const getModuleName = (id) => {
    const modules = {
      1: "🛡️ Intro to Cybersecurity",
      2: "🔐 Password Power-Up",
      3: "🎣 Phishing Fighter",
      4: "📱 Social Media Shield",
      5: "💪 Cyberbullying Defense",
      6: "📲 Mobile Security Master"
    };
    return modules[id] || `Module ${id}`;
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const getScoreMessage = (score) => {
    if (score >= 90) return { message: 'LEGENDARY! 🏆', color: '#FFD700', icon: <FaCrown /> };
    if (score >= 80) return { message: 'EPIC! 🔥', color: '#FF6B6B', icon: <FaFire /> };
    if (score >= 70) return { message: 'AWESOME! 💪', color: '#4ECDC4', icon: <FaShieldAlt /> };
    if (score >= 60) return { message: 'GOOD JOB! 👍', color: '#45B7D1', icon: <FaStar /> };
    if (score >= 50) return { message: 'KEEP GOING! 📚', color: '#FFA07A', icon: <FaChartLine /> };
    return { message: 'TRY AGAIN! 🔄', color: '#E74C3C', icon: <FaRedo /> };
  };

  const containerStyle = {
    padding: '20px',
    background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
    minHeight: 'calc(100vh - 80px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Poppins', sans-serif"
  };

  const quizCardStyle = {
    background: 'white',
    borderRadius: '25px',
    padding: '30px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
    width: '100%',
    maxWidth: '650px',
    position: 'relative',
    border: '4px solid #FFD93D'
  };

  const optionStyle = (option) => ({
    padding: '18px',
    margin: '12px 0',
    border: `3px solid ${
      showResult 
        ? option === questions[currentQuestion]?.correctAnswer 
          ? '#27ae60'
          : option === selectedAnswer && option !== questions[currentQuestion]?.correctAnswer
          ? '#e74c3c'
          : '#e0e0e0'
        : selectedAnswer === option
        ? '#FF6B6B'
        : '#e0e0e0'
    }`,
    borderRadius: '15px',
    cursor: showResult ? 'default' : 'pointer',
    background: showResult
      ? option === questions[currentQuestion]?.correctAnswer
        ? '#d4edda'
        : option === selectedAnswer && option !== questions[currentQuestion]?.correctAnswer
        ? '#f8d7da'
        : 'white'
      : selectedAnswer === option
      ? '#FFF0F0'
      : 'white',
    transition: 'all 0.3s ease',
    fontWeight: '600',
    fontSize: '16px',
    transform: selectedAnswer === option ? 'scale(1.02)' : 'scale(1)',
    boxShadow: selectedAnswer === option ? '0 5px 15px rgba(255,107,107,0.2)' : '0 2px 8px rgba(0,0,0,0.1)'
  });

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={quizCardStyle}>
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #FF6B6B',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 20px'
            }}></div>
            <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>🎮 Loading Epic Quiz...</h3>
            <p style={{ color: '#7f8c8d' }}>Getting your questions ready! ⚡</p>
          </div>
        </div>
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div style={containerStyle}>
        <div style={quizCardStyle}>
          <button 
            onClick={() => navigate(-1)}
            style={{
              background: 'none',
              border: 'none',
              color: '#FF6B6B',
              fontSize: '16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '20px',
              fontWeight: '600',
              padding: '8px 16px',
              borderRadius: '10px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#FFF0F0';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'none';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <FaArrowLeft /> Back to Learning
          </button>

          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{
              width: '100px',
              height: '100px',
              background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              color: 'white',
              fontSize: '40px',
              boxShadow: '0 10px 30px rgba(255,107,107,0.3)',
              border: '4px solid white'
            }}>
              <FaGamepad />
            </div>
            <h1 style={{ 
              color: '#2c3e50', 
              marginBottom: '10px', 
              fontSize: '2.2rem',
              background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 'bold'
            }}>
              {getModuleName(moduleId)} Challenge! 🎯
            </h1>
            <p style={{ color: '#7f8c8d', fontSize: '18px', fontWeight: '500' }}>
              Level up your skills with this EPIC quiz! 🚀
            </p>
          </div>

          <div style={{ 
            background: 'linear-gradient(45deg, #FFF0F0, #F0FFFF)', 
            padding: '25px', 
            borderRadius: '20px', 
            marginBottom: '25px',
            border: '3px solid #FFD93D',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ 
              color: '#2c3e50', 
              marginBottom: '15px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px',
              fontSize: '1.4rem'
            }}>
              <FaExclamationTriangle style={{ color: '#FF6B6B' }} />
              🎮 How to Play This Game!
            </h3>
            <ul style={{ color: '#7f8c8d', lineHeight: '1.6', paddingLeft: '20px', fontSize: '16px' }}>
              <li>🎯 <strong>{questions.length} EPIC questions</strong> waiting for you!</li>
              <li>⏰ <strong>10 minutes</strong> to show your skills! ⚡</li>
              <li>🔘 <strong>Multiple choice</strong> & <strong>True/False</strong> - mix it up! 🎲</li>
              <li>🏆 Need <strong>70%+ to PASS</strong> and become a legend! 💪</li>
              <li>🚫 <strong>No going back</strong> - choose wisely! 🤔</li>
              <li>⭐ <strong>Answer everything</strong> - no partial credit! 📝</li>
              <li>🎁 <strong>Earn CRAZY points</strong> based on speed and score! 💰</li>
            </ul>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr 1fr', 
            gap: '15px', 
            marginBottom: '25px' 
          }}>
            <div style={{ 
              textAlign: 'center', 
              padding: '25px', 
              background: 'linear-gradient(45deg, #E3F2FD, #F3E5F5)', 
              borderRadius: '15px',
              border: '3px solid #4ECDC4',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#4ECDC4', marginBottom: '8px' }}>
                {questions.length}
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '600' }}>Questions</div>
            </div>
            <div style={{ 
              textAlign: 'center', 
              padding: '25px', 
              background: 'linear-gradient(45deg, #FFF3CD, #FFEAA7)', 
              borderRadius: '15px',
              border: '3px solid #FFD93D'
            }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#FFD93D', marginBottom: '8px' }}>
                10:00
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '600' }}>Time Limit</div>
            </div>
            <div style={{ 
              textAlign: 'center', 
              padding: '25px', 
              background: 'linear-gradient(45deg, #E8F5E8, #D1F2EB)', 
              borderRadius: '15px',
              border: '3px solid #27ae60'
            }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#27ae60', marginBottom: '8px' }}>
                100+
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '14px', fontWeight: '600' }}>Points Available</div>
            </div>
          </div>

          {/* 🚨 UPDATED: Certificate Requirements Info */}
          <div style={{ 
            background: 'linear-gradient(45deg, #E8F4FD, #E3F2FD)',
            border: '3px solid #4ECDC4',
            borderRadius: '15px',
            padding: '20px',
            marginBottom: '25px'
          }}>
            <h4 style={{ 
              color: '#2c3e50', 
              marginBottom: '10px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              fontSize: '1.2rem'
            }}>
              <FaLock style={{ color: '#4ECDC4' }} />
              🏆 Certificate Requirements
            </h4>
            <p style={{ color: '#2c3e50', margin: 0, fontSize: '15px', lineHeight: '1.5', fontWeight: '500' }}>
              To unlock your EPIC certificate, you must:
            </p>
            <ul style={{ color: '#2c3e50', margin: '10px 0 0 0', paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
              <li>🎯 Score <strong>70% or higher</strong> on this quiz</li>
              <li>⭐ Complete <strong>at least 2 different modules</strong> with 70%+ scores</li>
            </ul>
          </div>

          <div style={{ 
            background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
            color: 'white',
            padding: '20px',
            borderRadius: '15px',
            textAlign: 'center',
            marginBottom: '25px',
            boxShadow: '0 8px 25px rgba(255,107,107,0.3)',
            border: '3px solid white'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '1.2rem' }}>
              <FaTrophy />
              <span style={{ fontWeight: 'bold' }}>Passing Score: 70% or Higher! 🎯</span>
            </div>
            <p style={{ margin: '10px 0 0 0', opacity: '0.9', fontSize: '15px', fontWeight: '500' }}>
              Crush this quiz and earn BONUS points! 💰
            </p>
          </div>

          <button
            onClick={() => setQuizStarted(true)}
            style={{
              width: '100%',
              padding: '20px',
              background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
              color: 'white',
              border: 'none',
              borderRadius: '15px',
              fontSize: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              boxShadow: '0 10px 30px rgba(255,107,107,0.3)',
              transform: 'scale(1)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 15px 40px rgba(255,107,107,0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 10px 30px rgba(255,107,107,0.3)';
            }}
          >
            <FaRocket />
            🚀 START QUIZ CHALLENGE! 🎮
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const finalScore = Math.round((score / questions.length) * 100);
    const passed = finalScore >= 70;
    const scoreMessage = getScoreMessage(finalScore);
    const timeSpent = 600 - timeLeft;
    const pointsEarned = calculatePoints(finalScore, timeSpent, questions.length);

    // 🚨 UPDATED: Check certificate eligibility
    const isEligibleForCertificate = userData && finalScore >= 70 && 
      (userData.quizResults || []).filter(result => result.score >= 70).length >= 2;

    return (
      <div style={containerStyle}>
        <div style={quizCardStyle}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '120px',
              height: '120px',
              background: passed ? 
                'linear-gradient(45deg, #27ae60, #2ecc71)' : 
                'linear-gradient(45deg, #e74c3c, #e67e22)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 25px',
              color: 'white',
              fontSize: '50px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              border: '4px solid white'
            }}>
              {passed ? <FaTrophy /> : <FaRedo />}
            </div>

            <h1 style={{ 
              color: '#2c3e50', 
              marginBottom: '15px', 
              fontSize: '2.5rem',
              fontWeight: 'bold'
            }}>
              {passed ? '🎉 YOU ROCK! 🎉' : '💪 ALMOST THERE!'}
            </h1>
            <p style={{ color: '#7f8c8d', marginBottom: '30px', fontSize: '1.2rem', fontWeight: '500' }}>
              {passed 
                ? 'You crushed this quiz like a BOSS! 🏆' 
                : 'Practice makes perfect! Try again to level up! 📈'}
            </p>

            <div style={{
              background: passed ? 
                'linear-gradient(45deg, #d4edda, #c8e6c9)' : 
                'linear-gradient(45deg, #f8d7da, #ffcdd2)',
              border: `4px solid ${passed ? '#27ae60' : '#e74c3c'}`,
              padding: '30px',
              borderRadius: '20px',
              marginBottom: '25px',
              position: 'relative',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <div style={{ 
                fontSize: '4rem', 
                fontWeight: 'bold', 
                color: passed ? '#27ae60' : '#e74c3c',
                marginBottom: '15px',
                textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
              }}>
                {finalScore}%
              </div>
              <div style={{ 
                color: passed ? '#27ae60' : '#e74c3c', 
                fontWeight: 'bold',
                fontSize: '1.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px'
              }}>
                {scoreMessage.icon}
                {scoreMessage.message}
              </div>
              <div style={{ 
                marginTop: '20px', 
                color: passed ? '#155724' : '#721c24',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                🎯 {score} out of {questions.length} correct answers
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(45deg, #FFF3CD, #FFEAA7)',
              border: '3px solid #FFD93D',
              padding: '25px',
              borderRadius: '15px',
              marginBottom: '25px',
              color: '#856404'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '10px' }}>
                <FaAward style={{ fontSize: '24px' }} />
                <span style={{ fontWeight: 'bold', fontSize: '1.3rem' }}>Points Earned: {pointsEarned} 🎁</span>
              </div>
              <p style={{ margin: 0, fontSize: '16px', fontWeight: '500' }}>
                {passed 
                  ? 'EPIC! You earned bonus points for crushing this quiz! 💰' 
                  : 'You still scored points for trying! Level up and earn more! 📈'}
              </p>
            </div>

            {/* 🚨 UPDATED: Certificate Message */}
            {passed && (
              <div style={{
                background: isEligibleForCertificate ? 
                  'linear-gradient(45deg, #E8F5E8, #D1F2EB)' : 
                  'linear-gradient(45deg, #FFF3CD, #FFEAA7)',
                border: `3px solid ${isEligibleForCertificate ? '#27ae60' : '#FFD93D'}`,
                padding: '25px',
                borderRadius: '15px',
                marginBottom: '25px',
                color: isEligibleForCertificate ? '#155724' : '#856404'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '12px' }}>
                  {isEligibleForCertificate ? <FaCrown style={{ fontSize: '24px' }} /> : <FaLock style={{ fontSize: '24px' }} />}
                  <span style={{ fontWeight: 'bold', fontSize: '1.3rem' }}>
                    {isEligibleForCertificate ? '🏆 CERTIFICATE UNLOCKED! 🎓' : '🔒 Certificate Mission'}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '16px', fontWeight: '500' }}>
                  {isEligibleForCertificate 
                    ? "YOU DID IT! 🎉 Check your profile to download your EPIC certificate!"
                    : "You aced this module! 💪 Complete ONE more module with 70%+ to unlock your certificate!"}
                </p>
              </div>
            )}

            <div style={{
              background: 'linear-gradient(45deg, #f8f9fa, #e9ecef)',
              padding: '20px',
              borderRadius: '15px',
              marginBottom: '30px',
              color: '#6c757d',
              border: '2px solid #dee2e6'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '1.1rem' }}>⏰ Time Spent</div>
              <div style={{ fontSize: '16px', fontWeight: '600' }}>
                {Math.floor(timeSpent / 60)} minutes {timeSpent % 60} seconds
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/modules')}
                style={{
                  padding: '16px 32px',
                  background: 'linear-gradient(45deg, #6c757d, #868e96)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
                }}
              >
                <FaArrowLeft />
                Back to Modules
              </button>
              
              {passed ? (
                <button
                  onClick={() => navigate('/profile')}
                  style={{
                    padding: '16px 32px',
                    background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 5px 15px rgba(255,107,107,0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 8px 20px rgba(255,107,107,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 5px 15px rgba(255,107,107,0.3)';
                  }}
                >
                  <FaTrophy />
                  View My Profile
                </button>
              ) : (
                <button
                  onClick={() => window.location.reload()}
                  style={{
                    padding: '16px 32px',
                    background: 'linear-gradient(45deg, #e74c3c, #e67e22)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 5px 15px rgba(231,76,60,0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 8px 20px rgba(231,76,60,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 5px 15px rgba(231,76,60,0.3)';
                  }}
                >
                  <FaRedo />
                  Try Again! 🔄
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={quizCardStyle}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '25px',
          paddingBottom: '20px',
          borderBottom: '3px solid #f8f9fa'
        }}>
          <div>
            <h2 style={{ 
              color: '#2c3e50', 
              margin: 0, 
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}>
              🎯 Question {currentQuestion + 1} of {questions.length}
            </h2>
            <p style={{ color: '#7f8c8d', margin: '8px 0 0 0', fontSize: '15px', fontWeight: '500' }}>
              {getModuleName(moduleId)}
            </p>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: timeLeft < 60 ? 
                'linear-gradient(45deg, #fee, #fcc)' : 
                'linear-gradient(45deg, #f0f4ff, #e3f2fd)',
              padding: '10px 15px',
              borderRadius: '25px',
              color: timeLeft < 60 ? '#e74c3c' : '#FF6B6B',
              fontWeight: 'bold',
              fontSize: '15px',
              border: `2px solid ${timeLeft < 60 ? '#e74c3c' : '#FF6B6B'}`
            }}>
              <FaClock />
              {formatTime(timeLeft)}
            </div>
            
            <div style={{
              background: 'linear-gradient(45deg, #E8F5E8, #D1F2EB)',
              padding: '10px 15px',
              borderRadius: '25px',
              color: '#27ae60',
              fontWeight: 'bold',
              fontSize: '15px',
              border: '2px solid #27ae60'
            }}>
              🏆 Score: {score}/{questions.length}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{
          width: '100%',
          height: '8px',
          background: '#f0f0f0',
          borderRadius: '4px',
          marginBottom: '30px',
          overflow: 'hidden',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            height: '100%',
            background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
            transition: 'width 0.3s ease',
            borderRadius: '4px'
          }}></div>
        </div>

        {/* Question */}
        <div style={{
          background: 'linear-gradient(45deg, #f8f9fa, #e9ecef)',
          padding: '30px',
          borderRadius: '20px',
          marginBottom: '25px',
          border: '3px solid #FFD93D',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{
            color: '#2c3e50',
            margin: 0,
            fontSize: '20px',
            lineHeight: '1.6',
            fontWeight: '600'
          }}>
            {questions[currentQuestion].question}
          </h3>
        </div>

        {/* Options */}
        <div style={{ marginBottom: '30px' }}>
          {questions[currentQuestion].options.map((option, index) => (
            <div
              key={index}
              style={optionStyle(option)}
              onClick={() => !showResult && handleAnswerSelect(option)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  border: `3px solid ${
                    showResult 
                      ? option === questions[currentQuestion].correctAnswer 
                        ? '#27ae60'
                        : option === selectedAnswer && option !== questions[currentQuestion].correctAnswer
                        ? '#e74c3c'
                        : '#ccc'
                      : selectedAnswer === option
                      ? '#FF6B6B'
                      : '#ccc'
                  }`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: 
                    showResult 
                      ? option === questions[currentQuestion].correctAnswer 
                        ? '#27ae60'
                        : option === selectedAnswer && option !== questions[currentQuestion].correctAnswer
                        ? '#e74c3c'
                        : '#999'
                      : selectedAnswer === option
                      ? '#FF6B6B'
                      : '#999',
                  background: 
                    showResult 
                      ? option === questions[currentQuestion].correctAnswer 
                        ? '#27ae60'
                        : option === selectedAnswer && option !== questions[currentQuestion].correctAnswer
                        ? '#e74c3c'
                        : 'white'
                      : selectedAnswer === option
                      ? '#FF6B6B'
                      : 'white'
                }}>
                  {showResult ? (
                    option === questions[currentQuestion].correctAnswer ? (
                      <FaCheck />
                    ) : option === selectedAnswer && option !== questions[currentQuestion].correctAnswer ? (
                      <FaTimes />
                    ) : (
                      String.fromCharCode(65 + index)
                    )
                  ) : (
                    String.fromCharCode(65 + index)
                  )}
                </div>
                <span style={{ fontSize: '16px', fontWeight: '500' }}>{option}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Explanation (if showing result) */}
        {showResult && (
          <div style={{
            background: 'linear-gradient(45deg, #E3F2FD, #F3E5F5)',
            padding: '25px',
            borderRadius: '15px',
            marginBottom: '25px',
            borderLeft: '5px solid #2196f3',
            boxShadow: '0 5px 15px rgba(33,150,243,0.2)'
          }}>
            <h4 style={{ 
              color: '#1976d2', 
              margin: '0 0 12px 0', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px',
              fontSize: '1.2rem'
            }}>
              <FaQuestionCircle />
              💡 Pro Tip!
            </h4>
            <p style={{ color: '#1976d2', margin: 0, lineHeight: '1.6', fontSize: '16px', fontWeight: '500' }}>
              {questions[currentQuestion].explanation}
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <button
            onClick={() => navigate('/modules')}
            style={{
              padding: '14px 28px',
              background: 'none',
              border: '3px solid #6c757d',
              color: '#6c757d',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '15px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#6c757d';
              e.target.style.color = 'white';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'none';
              e.target.style.color = '#6c757d';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <FaTimes />
            Exit Quiz
          </button>

          <button
            onClick={handleNext}
            disabled={!selectedAnswer}
            style={{
              padding: '14px 35px',
              background: selectedAnswer 
                ? 'linear-gradient(45deg, #FF6B6B, #4ECDC4)' 
                : '#ccc',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: selectedAnswer ? 'pointer' : 'not-allowed',
              fontWeight: 'bold',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              transition: 'all 0.3s ease',
              boxShadow: selectedAnswer ? '0 5px 15px rgba(255,107,107,0.3)' : 'none'
            }}
            onMouseEnter={(e) => {
              if (selectedAnswer) {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 8px 20px rgba(255,107,107,0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (selectedAnswer) {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 5px 15px rgba(255,107,107,0.3)';
              }
            }}
          >
            {currentQuestion === questions.length - 1 ? '🏁 Finish Quiz!' : 'Next Question ➡️'}
          </button>
        </div>

        {/* Question Progress Dots */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          marginTop: '30px',
          flexWrap: 'wrap'
        }}>
          {questions.map((_, index) => (
            <div
              key={index}
              style={{
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                background: index === currentQuestion 
                  ? '#FF6B6B' 
                  : index < currentQuestion 
                  ? '#27ae60' 
                  : '#e0e0e0',
                transition: 'all 0.3s ease',
                border: index === currentQuestion ? '2px solid #FFD93D' : 'none',
                boxShadow: index === currentQuestion ? '0 0 10px rgba(255,107,107,0.5)' : 'none'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;