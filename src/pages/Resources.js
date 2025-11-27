/* eslint-disable no-dupe-keys */
/* eslint-disable no-unused-vars */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState, useEffect } from 'react';
import { 
  FaDownload, 
  FaExternalLinkAlt, 
  FaFilePdf, 
  FaVideo, 
  FaBook,
  FaMobileAlt,
  FaShieldAlt,
  FaUserShield,
  FaGlobeAmericas,
  FaFilter,
  FaStar,
  FaBookmark,
  FaBookOpen,
  FaTools,
  FaInfinity,
  FaSchool,
  FaHome,
  FaQuestionCircle,
  FaEye,
  FaBars,
  FaTimes,
  FaLock,
  FaNetworkWired,
  FaDatabase,
  FaGamepad,
  FaTiktok,
  FaInstagram,
  FaWhatsapp,
  FaSnapchat,
  FaRocket,
  FaHeart,
  FaMagic,
  FaPalette,
  FaCrown,
  FaTrophy
} from 'react-icons/fa';
import { collection, addDoc, updateDoc, doc, getDoc, setDoc, increment } from 'firebase/firestore';
import { db } from '../firebase/config';
import jsPDF from 'jspdf';

const Resources = ({ user }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookmarkedResources, setBookmarkedResources] = useState([]);
  const [downloading, setDownloading] = useState(null);
  const [previewing, setPreviewing] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [generatingPDF, setGeneratingPDF] = useState(null);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // UPDATED: Super fun and engaging resources for Lesotho teens! 🎉
  const resources = [
    {
      id: 1,
      title: "🛡️ Digital Safety 101 - Protect Your Online World!",
      description: "Become a digital superhero! Learn to protect your TikTok, Instagram, gaming accounts and become UNHACKABLE! 🦸‍♂️✨",
      category: "guides",
      type: "pdf",
      fileSize: "2.4 MB",
      downloadUrl: "#",
      fullContent: `
🛡️ Digital Safety 101 - Protect Your Online World!

👋 Hey there! Ready to become a Digital Superhero? 🦸‍♀️

🎯 What You'll Learn:
- 🔐 Create passwords that even hackers can't crack
- 🎣 Spot scammers and fake messages
- 📱 Protect your social media like a pro
- 🎮 Keep your gaming accounts safe
- 💪 Become UNSTOPPABLE online!

🚀 Level 1: Password Power-Up!
**Weak Passwords (Basic AF):**
- "password123" 😴
- "lesotho2024" 🙄
- Your pet's name 🐶

**BEAST MODE Passwords:**
- "Maseru@CyberSafe2024!" 🔥
- "Thaba-Bosiu#Secure123" 💪
- "ILovePizza&Gaming!🎮" 🚀

🎮 Level 2: Social Media Protection
**Protect Your:**
- 📸 TikTok videos and dances
- 💬 Instagram stories and DMs  
- 📱 WhatsApp group chats
- 🎮 Gaming profiles and progress

🎯 Pro Tips for Lesotho Teens:
- Never share your EcoCash PIN with friends
- Be careful with "free data" offers
- Watch out for fake scholarship messages
- Keep your school work safe from hackers

🏆 Your Mission:
Complete this guide and become a Cybersecurity Legend! Your friends will be asking YOU for help! 🌟

---
*Stay awesome, stay safe! - CyberSafe Lesotho Crew 🎉*
      `,
      previewContent: "Become a digital superhero! Learn to protect your TikTok, Instagram, gaming accounts and become UNHACKABLE! 🦸‍♂️✨",
      icon: <FaShieldAlt />,
      rating: 4.8,
      downloads: 1250,
      level: "beginner",
      tags: ["superhero", "social media", "gaming", "passwords"],
      featured: true,
      emoji: "🛡️"
    },
    {
      id: 2,
      title: "🔐 Password Power-Up Workbook",
      description: "Level up your password game with fun exercises! Create passwords that even YOU can't forget but hackers can't crack! 🚀💪",
      category: "worksheets",
      type: "pdf",
      fileSize: "1.8 MB",
      downloadUrl: "#",
      fullContent: `
🔐 Password Power-Up Workbook
Become a Password BOSS! 💼

🎯 Your Password Mission:
Transform from basic to BEAST mode! Complete these fun challenges to level up your password skills.

🎮 Challenge 1: Password Showdown!
**Rate These Passwords (Lame, Meh, LEGENDARY):**

1. "password" - ❌ LAME AF
2. "Lesotho123" - 😴 Basic  
3. "M@seru2024!CyberSafe" - 🔥 LEGENDARY
4. "123456" - 🙈 Why though?
5. "Thaba-Bosiu#Secure99!" - 💪 BEAST MODE

🎨 Challenge 2: Create Your Super Passwords
**Method: The Song Lyric Trick 🎵**
Example: "I'm never gonna dance again" becomes "Ingd@,gfhgnr2024!"

**Your Turn:**
1. Pick your favorite amapiano song: ___________________
2. Turn it into a BEAST password: ____________________

**Method: The Emoji Story Method 😂**
Example: "Pizza 🍕 + Gaming 🎮 = Perfect! ✨" becomes "Pizza+Gaming=Perfect!2024"

**Your Turn:**
1. Create your emoji story: __________________________
2. Password: ______________________________________

🗄️ Challenge 3: Digital Vault Setup
**Choose Your Weapon:**
- Bitwarden (FREE! 🎉)
- LastPass (Freemium)
- Your phone's built-in manager

**Your Choice:** _________________________

🏆 Challenge 4: 2FA Awesomeness!
**Enable on These Apps:**
- WhatsApp: □ Not enabled □ SMS □ Authenticator App
- Instagram: □ Not enabled □ SMS □ Authenticator App  
- Gmail: □ Not enabled □ SMS □ Authenticator App

🎯 Your Password Boss Checklist:
✅ Created 3 LEGENDARY passwords
✅ Set up password manager
✅ Enabled 2FA everywhere
✅ Became unhackable! 🎉

---
*Share your best passwords with friends (just kidding, never share passwords! 😂)*
      `,
      previewContent: "Level up your password game with fun exercises! Create passwords that even YOU can't forget but hackers can't crack! 🚀💪",
      icon: <FaLock />,
      rating: 4.6,
      downloads: 890,
      level: "beginner", 
      tags: ["passwords", "games", "challenges", "fun"],
      featured: true,
      emoji: "🔐"
    },
    {
      id: 3,
      title: "🎣 Spot the Scammers Game",
      description: "Play detective and learn to spot fake messages! Become a scam-spotting ninja and protect your squad! 🕵️‍♀️✨",
      category: "games",
      type: "pdf", 
      fileSize: "3.1 MB",
      downloadUrl: "#",
      fullContent: `
🎣 Spot the Scammers Game
Become a Human Scam Detector! 🎯

🎮 Game Rules:
Read each scenario and find the red flags! Score points for each scam you spot!

🎯 Level 1: The "Free iPhone" Trap
**Message:** "CONGRATULATIONS! 🎉 You won a FREE iPhone 15! Click here: bit.ly/free-iphone-now"

**Red Flags You Spotted:**
1. ❌ Too good to be true
2. ❌ Random link (bit.ly)
3. ❌ Urgent language  
4. ❌ You never entered any contest

**Your Score:** ___/4 🏆

🎯 Level 2: The "EcoCash Emergency"
**Message:** "EcoCash Security Alert: Your account will be SUSPENDED! Verify now: ecocash-verify.net"

**Red Flags:**
1. ❌ Fake website (ecocash-verify.net)
2. ❌ Creates panic
3. ❌ Asks for your PIN
4. ❌ Spelling mistakes

**Your Score:** ___/4 🎯

🎯 Level 3: The "BFF Emergency" 
**Message from friend:** "Hey! I'm in trouble, need M500 urgently! Can you EcoCash me? ❤️"

**What to Do:**
1. ✅ Call your friend to verify
2. ✅ Check if it's really them
3. ✅ Don't send money immediately
4. ✅ Report if it's a hack

**Smart Moves:** ___/4 💪

🏆 Level 4: Real Lesotho Scams
**Watch Out For:**
- Fake scholarship offers 🎓
- "Free data" tricks 📱  
- Impersonating teachers 👨‍🏫
- Fake job opportunities 💼

🎯 Your Scam-Spotting Superpowers:
- 👀 Eagle eyes for sus messages
- 🧠 Smart thinking under pressure  
- 💪 Confidence to say NO
- 📱 Tech skills to protect friends

🏅 Final Score:
**21-24 Points:** Scam-Spotting LEGEND! 🌟
**16-20 Points:** Digital Ninja! 🥷
**11-15 Points:** Getting there! 🎯
**Below 11:** Keep practicing! 💪

---
*Share your score and challenge your friends! Who's the best scam spotter? 🏆*
      `,
      previewContent: "Play detective and learn to spot fake messages! Become a scam-spotting ninja and protect your squad! 🕵️‍♀️✨",
      icon: <FaUserShield />,
      rating: 4.7,
      downloads: 1100,
      level: "intermediate",
      tags: ["games", "scams", "detective", "fun"],
      featured: false,
      emoji: "🎣"
    },
    {
      id: 4,
      title: "📱 Social Media Safety Checklist",
      description: "Keep your TikTok, Instagram and WhatsApp locked down! Protect your posts, DMs and stories from creeps! 🔒✨",
      category: "checklists",
      type: "pdf",
      fileSize: "1.2 MB", 
      downloadUrl: "#",
      fullContent: `
📱 Social Media Safety Checklist
Lock Down Your Digital Life! 🔐

🎯 Your Mission: Make Your Accounts FORTRESS MODE! 🏰

📸 Instagram Protection:
✅ Private account ON
✅ Story viewers LIMITED  
✅ Tagging APPROVAL required
✅ DMs from strangers BLOCKED
✅ Location tagging OFF

💬 WhatsApp Security:
✅ Two-step verification ON 🔒
✅ Last seen SET to contacts only
✅ Profile photo HIDDEN from strangers
✅ Group invites CONTROLLED
✅ Backups ENCRYPTED

📘 Facebook Safety:
✅ Friends only posts
✅ Tag review ON
✅ Location services OFF
✅ Login alerts ON
✅ Old posts HIDDEN

🎵 TikTok Protection:
✅ Private account
✅ Duets/Restricted
✅ Downloads OFF
✅ Comments FILTERED
✅ Direct messages FRIENDS only

🚨 Red Alert Checklist:
❌ Never share your school location
❌ Avoid posting daily routines  
❌ Don't share ID documents
❌ Skip vacation countdowns
❌ No financial info ever!

🛡️ Pro Tips for Lesotho Teens:
- Use different passwords for each app
- Enable 2FA everywhere
- Review privacy settings monthly
- Think before you post
- Keep real friends close, strangers blocked

🎮 Monthly Security Game:
**First Sunday of every month:**
- Review ALL privacy settings
- Clean up friend lists
- Check login locations
- Update passwords
- Backup important stuff

🏆 Achievement Unlocked:
**Social Media Security PRO!** Your accounts are now hacker-proof and creep-resistant! 🎉

---
*Your digital life is precious - protect it like the legend you are! 🌟*
      `,
      previewContent: "Keep your TikTok, Instagram and WhatsApp locked down! Protect your posts, DMs and stories from creeps! 🔒✨",
      icon: <FaMobileAlt />,
      rating: 4.5,
      downloads: 750,
      level: "beginner",
      tags: ["social media", "tiktok", "instagram", "safety"],
      featured: true,
      emoji: "📱"
    },
    {
      id: 5,
      title: "📲 Mobile Security Hacks",
      description: "Protect your smartphone like a pro! Secure your apps, WiFi, EcoCash and keep your photos private! 🛡️📸",
      category: "guides",
      type: "pdf",
      fileSize: "2.7 MB",
      downloadUrl: "#",
      fullContent: `
📲 Mobile Security Hacks
Your Phone = Your Life! Protect It! 💪

🎯 Why Your Phone Matters:
- 📸 All your photos and videos
- 💬 WhatsApp chats with BFFs
- 🎮 Gaming progress and accounts
- 💰 EcoCash and mobile money
- 📚 School work and projects

🔒 Level 1: Lock It Down!
**Screen Lock Options:**
- Fingerprint scanner 👆 (BEST!)
- Face recognition 😊 
- Strong PIN (6+ digits) 🔢
- Pattern lock (make it complex!) 🎨

**Avoid:** 1234, your birthday, simple patterns 🙅‍♂️

📱 Level 2: App Security
**Permission Check:**
- Location: Only when using app ✅
- Contacts: Does this game need them? 🤔
- Camera: Cover when not in use 📷
- Microphone: Be careful! 🎤

**Download Rules:**
- Official app stores ONLY 🏪
- Check reviews and ratings ⭐
- Avoid "free cheat" apps 🚫
- Update regularly 🔄

🌐 Level 3: WiFi Wisdom
**Public WiFi Dangers:**
- Hackers can see everything! 👀
- Fake "Free WiFi" traps 🎣
- Data theft risk 📡

**Safe Browsing:**
- Use mobile data for banking 📊
- Verify network names 🔍
- Use VPN for extra protection 🛡️
- Forget networks after use 🧹

💰 Level 4: EcoCash Safety
**Protect Your Money:**
- Strong PIN (not 1234!) 🔐
- Transaction notifications ON 📢
- Verify recipients carefully 👥
- Official app ONLY 📱
- Never share your PIN! 🚫

🎮 Level 5: Gaming Security
**Protect Your Accounts:**
- Unique passwords for each game 🎯
- 2FA enabled 🔒
- Be careful with "free skins" offers 🎁
- Don't share account details 🤫

🚨 Emergency Plan:
**If Phone is Lost/Stolen:**
1. Use "Find My Device" 📍
2. Remotely lock it 🔒
3. Change important passwords 🔑
4. Contact Vodacom/Econet 📞
5. Tell your parents 👨👩👧👦

🏆 Your Mobile Security Score:
**Fortress Mode:** All checkboxes ticked! 🏰
**Pretty Secure:** Most things covered! 💪
**Needs Work:** Time to level up! 🎯

---
*Your phone is your digital BFF - treat it right! 📱❤️*
      `,
      previewContent: "Protect your smartphone like a pro! Secure your apps, WiFi, EcoCash and keep your photos private! 🛡️📸",
      icon: <FaMobileAlt />,
      rating: 4.4,
      downloads: 680,
      level: "intermediate",
      tags: ["mobile", "ecocash", "wifi", "gaming"],
      featured: false,
      emoji: "📲"
    },
    {
      id: 6,
      title: "🚨 Cyberbullying Defense Guide",
      description: "Learn to handle online haters and protect your mental health. You're amazing - don't let anyone bring you down! 💪❤️",
      category: "guides",
      type: "pdf",
      fileSize: "1.9 MB",
      downloadUrl: "#",
      fullContent: `
🚨 Cyberbullying Defense Guide
You're Awesome - Protect Your Sparkle! ✨

💖 Remember This:
You are AMAZING just as you are! Nobody has the right to make you feel small. This guide is your superhero shield! 🛡️

🎯 Spot the Bullying:
**Types of Cyberbullying:**
- Mean messages on WhatsApp 💬
- Fake profiles pretending to be you 🎭
- Exclusion from group chats 👥
- Hurtful comments on posts 😢
- Sharing private stuff without consent 📸

🛡️ Your Defense Strategy:

🎮 Level 1: Immediate Actions
**DO:**
- ✅ SCREENSHOT everything 📸
- ✅ BLOCK the bully immediately 🚫
- ✅ TELL a trusted adult 🗣️
- ✅ REPORT to platform admins 📢
- ✅ TAKE A BREAK from device 🏖️

**DON'T:**
- ❌ Don't respond or engage
- ❌ Don't delete evidence
- ❌ Don't blame yourself
- ❌ Don't suffer in silence

💪 Level 2: Emotional Armor
**Self-Care Superpowers:**
- Talk to friends who uplift you 👯
- Do activities that make you happy 🎨
- Remember: their words reflect THEM, not YOU
- You are STRONGER than you think 💪

🏫 Level 3: School Support
**Your School's Got Your Back:**
- Guidance counselors are there to help 🤗
- Teachers can take action 👨‍🏫
- Peer support groups understand 👥
- You're NOT alone in this 🌈

📞 Your Support Squad:
**People You Can Trust:**
- Parents/Guardians 👨👩👧👦
- Favorite teachers 👨‍🏫
- School counselors 🤗
- True friends 👯
- Helplines 📞

🎯 Bystander Power:
**If You See Bullying:**
- Support the person being bullied 💖
- Don't share or like mean content 🚫
- Report what you see 📢
- Be an upstander, not a bystander 💪

🌈 You've Got This!
**Remember:**
- This temporary situation doesn't define you
- You have people who care about you
- Better days are ahead
- Your mental health comes FIRST

🏆 Survival Kit:
- Funny memes collection 😂
- Uplifting music playlist 🎵
- Go-to comfort food 🍕
- Best friend's number 📞
- Emergency chocolate supply 🍫

---
*You are worthy, you are loved, you are enough. Keep shining! 🌟*
      `,
      previewContent: "Learn to handle online haters and protect your mental health. You're amazing - don't let anyone bring you down! 💪❤️",
      icon: <FaHeart />,
      rating: 4.9,
      downloads: 920,
      level: "all",
      tags: ["cyberbullying", "mental health", "support", "kindness"],
      featured: true,
      emoji: "🚨"
    },
    {
      id: 7,
      title: "👣 Digital Footprint Adventure",
      description: "Explore your online presence and learn to manage your digital reputation. Make your footprint tell an AWESOME story! 🗺️✨",
      category: "games",
      type: "web",
      fileSize: "Online Game",
      downloadUrl: "#",
      fullContent: `
👣 Digital Footprint Adventure
Your Online Story - Make It EPIC! 📖

🎮 How to Play:
Complete each level to discover and improve your digital footprint! Score points and level up!

🎯 Level 1: Social Media Scan
**Check Your Profiles:**
- Instagram privacy settings: □ Secure □ Needs work
- Facebook friend list: □ Clean □ Messy
- WhatsApp security: □ Locked down □ Vulnerable
- TikTok account type: □ Private □ Public

**Score:** ___/4 🏆

🎯 Level 2: Content Cleanup
**What You Share:**
- Personal info: □ Protected □ Exposed
- Location data: □ Safe □ Risky
- School details: □ Private □ Public
- Family photos: □ Secure □ Shared

**Score:** ___/4 🎯

🎯 Level 3: Google Yourself!
**Search Results:**
- Positive content: □ Lots □ Some □ None
- Embarrassing stuff: □ None □ Some □ Lots
- Private info exposed: □ None □ Some □ Lots
- Overall reputation: □ Awesome □ Okay □ Yikes

**Score:** ___/4 💪

🎯 Level 4: Future Planning
**Think Ahead:**
- Would future employers like this? ✅
- Would your grandparents approve? ✅  
- Does it represent the real you? ✅
- Will you be proud of this later? ✅

**Score:** ___/4 🌟

🛠️ Your Cleanup Toolkit:

🧹 Immediate Actions:
1. Set all profiles to PRIVATE
2. Remove embarrassing posts
3. Untag from awkward photos
4. Clean up friend lists
5. Review tagged photos

🎯 Long-term Strategy:
1. Think before you post
2. Google yourself monthly
3. Keep personal stuff personal
4. Build positive content
5. Be the real, awesome you!

🏆 Final Adventure Score:
**16-20 Points:** Digital Footprint MASTER! 🎉
**12-15 Points:** On the right track! 💪
**8-11 Points:** Time for cleanup! 🧹
**Below 8:** Major cleanup needed! 🚨

🌟 Pro Tips for Lesotho Teens:
- Future universities check social media! 🎓
- Employers Google candidates! 💼
- Scholarship committees investigate! 📚
- Your digital reputation MATTERS! 💎

🎉 Achievement Unlocked:
**Digital Reputation Hero!** Your online story is now as awesome as you are! 🌈

---
*Your digital footprint is your story - make it one you're proud to tell! 📖✨*
      `,
      previewContent: "Explore your online presence and learn to manage your digital reputation. Make your footprint tell an AWESOME story! 🗺️✨",
      icon: <FaGlobeAmericas />,
      rating: 4.3,
      downloads: 540,
      level: "beginner",
      tags: ["digital footprint", "reputation", "fun", "adventure"],
      featured: false,
      emoji: "👣"
    },
    {
      id: 8,
      title: "💪 Password Strength Tester",
      description: "Test your passwords and level up your security! Get instant feedback and become a password BOSS! 🎯🔐",
      category: "tools",
      type: "web",
      fileSize: "Online Tool",
      downloadUrl: "#",
      fullContent: `
💪 Password Strength Tester
Level Up Your Password Game! 🚀

🎮 How It Works:
Test your current passwords and learn to create BEAST MODE passwords that hackers can't touch!

🎯 Test Your Passwords:

Password 1: _________________________
**Length:** □ Too short □ Okay □ Perfect □ BEAST
**Complexity:** □ Basic □ Meh □ Good □ LEGENDARY
**Pattern:** □ Predictable □ Okay □ Creative □ GENIUS
**Overall:** ❌ Weak | ⚠️ Okay | ✅ Strong | 💪 BEAST

Password 2: _________________________
**Length:** □ Too short □ Okay □ Perfect □ BEAST
**Complexity:** □ Basic □ Meh □ Good □ LEGENDARY  
**Pattern:** □ Predictable □ Okay □ Creative □ GENIUS
**Overall:** ❌ Weak | ⚠️ Okay | ✅ Strong | 💪 BEAST

🎨 Password Creation Methods:

Method 1: Song Lyrics 🎵
**Example:** "I love amapiano and dancing" → "ILa&d2024!💃"

**Your Turn:**
Favorite song lyric: _________________________
BEAST password: _________________________

Method 2: Emoji Story 😂
**Example:** "Pizza 🍕 + Weekend 📅 = Happiness! ✨" → "Pizza+Weekend=Happiness!2024"

**Your Turn:**
Emoji story: _________________________
BEAST password: _________________________

🚀 Level Up Your Passwords:

From LAME to LEGENDARY:
- "password" → "P@ssw0rd!2024🎯"
- "lesotho" → "L3s0th0@Digital💪"
- "maseru" → "M@seruR0ck$2024!🌟"
- "ecocash" → "3c0C@$h#S3cur3!🛡️"

🏆 Password Boss Checklist:
✅ Created 3 BEAST passwords
✅ No personal info used
✅ Different for each account
✅ Memorable but secure
✅ Ready to defeat hackers! 🎯

🎯 Pro Tips:
- Use password managers (they're FREE!) 🆓
- Enable 2FA everywhere 🔒
- Change passwords every 3 months ⏰
- Never reuse passwords 🔄
- Make them LONG and FUN! 🎉

🏅 Your Password Score:
**BEAST MODE:** All passwords legendary! 🏆
**Pretty Solid:** Good security habits! 💪
**Needs Work:** Time to level up! 🎯
**Basic AF:** Emergency upgrade needed! 🚨

---
*Share your best password creations with friends (just kidding, never share passwords! 😂)*
      `,
      previewContent: "Test your passwords and level up your security! Get instant feedback and become a password BOSS! 🎯🔐",
      icon: <FaLock />,
      rating: 4.6,
      downloads: 1200,
      level: "beginner",
      tags: ["passwords", "games", "testing", "fun"],
      featured: true,
      emoji: "💪"
    },
    {
      id: 9,
      title: "🔒 2FA Setup Party",
      description: "Turn on two-factor authentication and make your accounts DOUBLE secure! It's like a secret handshake for your apps! 🤝✨",
      category: "tutorials",
      type: "pdf",
      fileSize: "4.2 MB",
      downloadUrl: "#",
      fullContent: `
🔒 2FA Setup Party
Double Protection = Double Awesome! 🌟

🎯 What is 2FA?
It's like having a SECRET HANDSHAKE for your accounts! 🤝
1. Something you know (password) 🧠
2. Something you have (phone) 📱

🚀 Why 2FA is LIT:
- Hackers HATE it! 😈
- Even if they get your password, they can't login
- Adds superhero protection to your accounts 🦸‍♀️
- Peace of mind for life! ✨

🎮 Setup Challenges:

Challenge 1: WhatsApp Security
**Steps:**
1. Open WhatsApp → Settings ⚙️
2. Tap Account → Two-step verification 🔒
3. Set up 6-digit PIN 🎯
4. Add email for recovery 📧
5. Become UNHACKABLE! 💪

**Status:** □ Not started □ In progress □ COMPLETED! 🎉

Challenge 2: Instagram Fortress
**Steps:**
1. Go to Profile → Menu ☰
2. Settings → Security 🛡️
3. Two-Factor Authentication 🔐
4. Choose Authentication App 📱
5. Scan QR code like a pro! 🎯

**Status:** □ Not started □ In progress □ COMPLETED! 🎉

Challenge 3: Gmail Super Protection
**Steps:**
1. Visit myaccount.google.com 🌐
2. Security → 2-Step Verification 🔒
3. Get Started → Authenticator App 📱
4. Scan QR code 📷
5. Save backup codes 💾

**Status:** □ Not started □ In progress □ COMPLETED! 🎉

🛡️ 2FA Methods Explained:

SMS Codes (Good):
- Text message codes 📱
- Easy to set up ✅
- Works everywhere 🌍

Authenticator Apps (BEST!):
- Google Authenticator 📱
- Works without signal ✅
- More secure 🔒
- Multiple accounts 🎯

🎯 Pro Tips for Lesotho Teens:
- Use authenticator apps when possible
- Save backup codes SECURELY
- Set up on multiple devices
- Test it works regularly
- Enjoy being DOUBLE secure! 🎉

🚨 Emergency Plan:
**If You Lose Your Phone:**
1. Use backup codes to login 🔑
2. Set up 2FA on new device 📱
3. Update recovery options 🔄
4. Tell a trusted friend 👥

🏆 2FA Champion Checklist:
✅ WhatsApp secured
✅ Instagram locked down
✅ Gmail double-protected
✅ Backup codes saved
✅ 2FA MASTER achieved! 🏆

---
*2FA is like a digital superhero cape - wear it with pride! 🦸‍♂️✨*
      `,
      previewContent: "Turn on two-factor authentication and make your accounts DOUBLE secure! It's like a secret handshake for your apps! 🤝✨",
      icon: <FaShieldAlt />,
      rating: 4.7,
      downloads: 830,
      level: "intermediate",
      tags: ["2fa", "security", "setup", "fun"],
      featured: false,
      emoji: "🔒"
    },
    {
      id: 10,
      title: "🌐 Safe Browsing Video Adventure",
      description: "Join our video adventure and learn to surf the web safely! Spot dangerous sites and avoid digital traps! 🏄‍♂️🎯",
      category: "videos",
      type: "video",
      fileSize: "15 min",
      downloadUrl: "#",
      fullContent: `
🌐 Safe Browsing Video Adventure
Surf the Web Like a Pro! 🏄‍♂️

🎬 Video Chapters:

🎯 Chapter 1: Browser Superpowers
**Learn About:**
- Security indicators to watch for 👀
- Padlock icons and what they mean 🔒
- HTTPS vs HTTP (safe vs dangerous) ⚠️
- Browser extensions that protect you 🛡️

🎯 Chapter 2: Website Detective
**Become a Detective:**
- Spot fake websites like a pro 🕵️‍♀️
- Check URL spelling carefully 🔍
- Look for trust signals ✅
- Avoid download traps 🎣

🎯 Chapter 3: Search Engine Secrets
**Smart Searching:**
- Use SafeSearch features 🔒
- Avoid malicious results 🚫
- Verify information sources 📚
- Spot fake news 🗞️

🎯 Chapter 4: Download Safety
**Safe Download Rules:**
- Official app stores ONLY 🏪
- Check reviews and ratings ⭐
- Scan files before opening 🔍
- Avoid "cracked" software 🚫

🎯 Chapter 5: Public WiFi Wisdom
**Stay Safe on WiFi:**
- Use VPN protection 🛡️
- Avoid banking on public WiFi 💰
- Verify network names 🔍
- Keep sensitive stuff private 🤫

🎮 Interactive Challenges:

Challenge 1: Spot the Fake Site
**Which website is real?**
- amaz0n.com vs amazon.com
- faceb00k.com vs facebook.com
- vodacom-support.net vs vodacom.co.ls

**Score:** ___/3 🏆

Challenge 2: Download Safety Check
**Would you download?**
- Free game cheat from random site? ❌
- App from Google Play Store? ✅
- "Free data" app from WhatsApp? ❌
- Update from official website? ✅

**Score:** ___/4 🎯

Challenge 3: WiFi Wisdom
**Public WiFi Rules:**
- Do online banking? ❌
- Check social media? ✅
- Use VPN? ✅
- Enter passwords? ❌

**Score:** ___/4 💪

🛡️ Your Browsing Toolkit:

Must-Have Extensions:
- Ad blockers 🚫
- Privacy protectors 🛡️
- Password managers 🔐
- Security scanners 🔍

Smart Habits:
- Bookmark important sites 📑
- Type URLs manually ⌨️
- Clear cookies regularly 🧹
- Use incognito mode when needed 🕶️

🏆 Final Adventure Score:
**11-12 Points:** Browsing LEGEND! 🌟
**8-10 Points:** Web Safety Pro! 💪
**5-7 Points:** Learning fast! 🎯
**Below 5:** Keep practicing! 📚

🎉 Video Bonuses:
- Real hacking demonstrations 🎬
- Interview with cybersecurity experts 🎤
- Fun animations and memes 😂
- Practical exercises for home 🏠

---
*After this video, you'll browse like a cybersecurity superhero! 🦸‍♀️✨*
      `,
      previewContent: "Join our video adventure and learn to surf the web safely! Spot dangerous sites and avoid digital traps! 🏄‍♂️🎯",
      icon: <FaVideo />,
      rating: 4.5,
      downloads: 670,
      level: "beginner",
      tags: ["video", "browsing", "adventure", "fun"],
      featured: true,
      emoji: "🌐"
    }
  ];

  // UPDATED: Fun and engaging categories for teens
  const categories = [
    { id: 'all', name: 'All Resources', icon: <FaRocket />, count: resources.length, emoji: '🚀' },
    { id: 'guides', name: 'Super Guides', icon: <FaBookOpen />, count: resources.filter(r => r.category === 'guides').length, emoji: '📚' },
    { id: 'worksheets', name: 'Fun Worksheets', icon: <FaGamepad />, count: resources.filter(r => r.category === 'worksheets').length, emoji: '🎮' },
    { id: 'games', name: 'Cool Games', icon: <FaGamepad />, count: resources.filter(r => r.category === 'games').length, emoji: '🎯' },
    { id: 'tools', name: 'Awesome Tools', icon: <FaMagic />, count: resources.filter(r => r.category === 'tools').length, emoji: '🛠️' },
    { id: 'videos', name: 'Video Adventures', icon: <FaVideo />, count: resources.filter(r => r.category === 'videos').length, emoji: '🎬' },
    { id: 'checklists', name: 'Pro Checklists', icon: <FaFilePdf />, count: resources.filter(r => r.category === 'checklists').length, emoji: '✅' },
    { id: 'tutorials', name: 'How-To Fun', icon: <FaPalette />, count: resources.filter(r => r.category === 'tutorials').length, emoji: '🎨' }
  ];

  const filteredResources = selectedCategory === 'all' 
    ? resources 
    : resources.filter(resource => resource.category === selectedCategory);

  const featuredResources = resources.filter(resource => resource.featured);

  const logResourceDownload = async (resource) => {
    if (!user) return false;

    try {
      await addDoc(collection(db, 'downloadLogs'), {
        userId: user.uid,
        resourceName: resource.title,
        resourceId: resource.id,
        resourceCategory: resource.category,
        downloadedAt: new Date(),
        timestamp: Date.now()
      });

      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, {
        totalScore: increment(10),
        lastLogin: new Date()
      });
      
      console.log(`User score updated: +10 points for downloading "${resource.title}"`);
      return true;
    } catch (error) {
      console.error('Error logging download:', error);
      
      if (error.code === 'not-found') {
        try {
          await setDoc(doc(db, 'users', user.uid), {
            totalScore: 10,
            lastLogin: new Date(),
            createdAt: new Date(),
            firstName: user.displayName || 'Student',
            email: user.email
          });
          return true;
        } catch (createError) {
          console.error('Error creating user document:', createError);
          return false;
        }
      }
      return false;
    }
  };

  // UPDATED: Fun PDF generation with teen-friendly styling
  const generateProperPDF = (resource) => {
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // Set fun colors and fonts
    pdf.setFont('helvetica');
    pdf.setFontSize(20);
    pdf.setTextColor(255, 107, 107); // Fun pink color
    
    // Awesome header
    pdf.text('🌟 CyberSafe Lesotho 🌟', 105, 25, { align: 'center' });
    pdf.setFontSize(16);
    pdf.setTextColor(108, 92, 231); // Purple
    pdf.text(resource.title, 105, 35, { align: 'center' });
    
    // Fun divider
    pdf.setDrawColor(255, 217, 61); // Yellow
    pdf.setLineWidth(2);
    pdf.line(20, 42, 190, 42);
    
    let yPosition = 55;
    
    // Resource info in fun boxes
    pdf.setFontSize(10);
    pdf.setTextColor(44, 62, 80);
    
    // Fun info boxes
    const drawInfoBox = (text, x, y, width, height, color) => {
      pdf.setFillColor(color);
      pdf.roundedRect(x, y, width, height, 3, 3, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(9);
      pdf.text(text, x + 5, y + 6);
    };
    
    drawInfoBox(`Category: ${resource.category.charAt(0).toUpperCase() + resource.category.slice(1)}`, 20, yPosition, 50, 10, [255, 107, 107]);
    drawInfoBox(`Level: ${resource.level.toUpperCase()}`, 75, yPosition, 40, 10, [108, 92, 231]);
    drawInfoBox(`Rating: ${resource.rating}/5.0 ⭐`, 120, yPosition, 40, 10, [255, 217, 61]);
    drawInfoBox(`File Size: ${resource.fileSize}`, 165, yPosition, 25, 10, [76, 205, 196]);
    
    yPosition += 20;
    
    // Downloaded by info
    pdf.setTextColor(44, 62, 80);
    pdf.setFontSize(10);
    pdf.text(`Downloaded by: ${user?.email || 'Awesome Student'}`, 20, yPosition);
    pdf.text(`Download Date: ${new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })}`, 20, yPosition + 5);
    
    yPosition += 15;
    
    // Description with fun styling
    pdf.setFontSize(12);
    pdf.setTextColor(108, 92, 231);
    pdf.text('🎯 What You Will Learn:', 20, yPosition);
    pdf.setFontSize(10);
    pdf.setTextColor(44, 62, 80);
    const descriptionLines = pdf.splitTextToSize(resource.description, 170);
    pdf.text(descriptionLines, 20, yPosition + 5);
    yPosition += (descriptionLines.length * 5) + 10;
    
    // Content with fun formatting
    pdf.setFontSize(12);
    pdf.setTextColor(255, 107, 107);
    pdf.text('🚀 Awesome Content:', 20, yPosition);
    yPosition += 5;
    
    // Process the full content with fun formatting
    pdf.setFontSize(10);
    pdf.setTextColor(44, 62, 80);
    const content = resource.fullContent;
    const lines = content.split('\n');
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (line === '' && yPosition < 50) continue;
      
      if (line.startsWith('# ')) {
        if (yPosition > 250) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.setFontSize(14);
        pdf.setFont(undefined, 'bold');
        pdf.setTextColor(255, 107, 107);
        const textLines = pdf.splitTextToSize(line.replace('# ', ''), 170);
        pdf.text(textLines, 20, yPosition);
        pdf.setFont(undefined, 'normal');
        yPosition += (textLines.length * 6) + 2;
      } else if (line.startsWith('## ')) {
        if (yPosition > 260) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.setFontSize(12);
        pdf.setFont(undefined, 'bold');
        pdf.setTextColor(108, 92, 231);
        const textLines = pdf.splitTextToSize(line.replace('## ', ''), 170);
        pdf.text(textLines, 20, yPosition);
        pdf.setFont(undefined, 'normal');
        yPosition += (textLines.length * 5) + 2;
      } else if (line.startsWith('### ')) {
        if (yPosition > 265) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.setFontSize(11);
        pdf.setFont(undefined, 'bold');
        pdf.setTextColor(76, 205, 196);
        const textLines = pdf.splitTextToSize(line.replace('### ', ''), 170);
        pdf.text(textLines, 20, yPosition);
        pdf.setFont(undefined, 'normal');
        yPosition += (textLines.length * 5) + 2;
      } else if (line.startsWith('- ') || line.startsWith('✅ ') || line.startsWith('❌ ')) {
        const bullet = line.startsWith('✅ ') ? '✅ ' : line.startsWith('❌ ') ? '❌ ' : '• ';
        const itemText = line.replace(/^(- |✅ |❌ )/, '');
        const itemLines = pdf.splitTextToSize(bullet + itemText, 165);
        pdf.text(itemLines, 25, yPosition);
        yPosition += (itemLines.length * 5);
      } else if (line.includes('🛡️') || line.includes('🎯') || line.includes('🚀')) {
        // Keep emojis and fun symbols
        const textLines = pdf.splitTextToSize(line, 170);
        pdf.text(textLines, 20, yPosition);
        yPosition += (textLines.length * 5);
      } else {
        if (line !== '') {
          const textLines = pdf.splitTextToSize(line, 170);
          pdf.text(textLines, 20, yPosition);
          yPosition += (textLines.length * 5);
        }
      }
      
      if (line !== '' && i < lines.length - 1 && lines[i + 1] !== '') {
        yPosition += 2;
      }
      
      if (yPosition > 270 && i < lines.length - 1) {
        pdf.addPage();
        yPosition = 20;
      }
    }
    
    // Fun footer page
    pdf.addPage();
    yPosition = 30;
    
    pdf.setFontSize(16);
    pdf.setTextColor(255, 107, 107);
    pdf.text('🎉 CONGRATULATIONS! 🎉', 105, yPosition, { align: 'center' });
    yPosition += 15;
    
    pdf.setFontSize(12);
    pdf.setTextColor(108, 92, 231);
    pdf.text('You are now a Cybersecurity Superstar!', 105, yPosition, { align: 'center' });
    yPosition += 20;
    
    // Achievement unlocked
    pdf.setFontSize(14);
    pdf.setTextColor(255, 107, 107);
    pdf.text('🏆 Achievement Unlocked:', 20, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(10);
    pdf.setTextColor(44, 62, 80);
    const achievements = [
      '🌟 Digital Safety Superstar',
      '🛡️ Account Protection Master', 
      '🎯 Scam Spotting Expert',
      '💪 Cybersecurity Legend'
    ];
    
    achievements.forEach(achievement => {
      pdf.text(achievement, 25, yPosition);
      yPosition += 8;
    });
    
    yPosition += 10;
    
    // Fun tips
    pdf.setFontSize(12);
    pdf.setTextColor(108, 92, 231);
    pdf.text('💡 Pro Tips:', 20, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(9);
    pdf.setTextColor(44, 62, 80);
    const tips = [
      'Share your knowledge with friends!',
      'Practice these skills regularly',
      'Stay curious and keep learning',
      'Be the go-to tech expert in your squad!'
    ];
    
    tips.forEach(tip => {
      const tipLines = pdf.splitTextToSize(tip, 170);
      pdf.text(tipLines, 25, yPosition);
      yPosition += (tipLines.length * 4) + 2;
    });
    
    // Final fun message
    yPosition += 10;
    pdf.setFontSize(11);
    pdf.setTextColor(255, 107, 107);
    pdf.text('--- Stay Awesome, Stay Safe! ---', 105, yPosition, { align: 'center' });
    yPosition += 8;
    pdf.setFontSize(9);
    pdf.setTextColor(108, 92, 231);
    pdf.text('CyberSafe Lesotho | For Legendary Teens!', 105, yPosition, { align: 'center' });
    
    return pdf;
  };

  // UPDATED: Super fun download handler
  const handleDownload = async (resource) => {
  if (!user) {
    alert('🎮 Hey there! Please log in to download these awesome resources and earn points on the leaderboard! 🔥');
    return;
  }

  setDownloading(resource.id);
  
  try {
    // Create a simple text file instead of PDF
    const content = `
🌟 CYBERSAFE LESOTHO 🌟
========================

${resource.title}
${'='.repeat(resource.title.length)}

${resource.fullContent}

---
📅 Downloaded: ${new Date().toLocaleDateString()}
👤 Downloaded by: ${user?.email || 'Awesome Student'}
🏆 Earned: 10 leaderboard points!

Stay awesome, stay safe! 🎉
    `;

    // Create and download the text file
    const blob = new Blob([content], { type: 'text/plain; charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resource.title.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '_')}_CyberSafe_Lesotho.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Log the download to Firebase
    const logSuccess = await logResourceDownload(resource);
    
    if (logSuccess) {
      alert(`🎉 WOOHOO! "${resource.title}" downloaded!\n\n🏆 +10 points added to your leaderboard score!\n\n📁 Saved as text file\n\nShare with your friends and become cybersecurity legends together! 💪`);
    } else {
      alert(`🎉 YAY! "${resource.title}" downloaded!\n\n📁 Saved as text file\n\nKeep learning and leveling up your skills! 🚀`);
    }
    
  } catch (error) {
    console.error('Download error:', error);
    alert('😅 Oops! Something went wrong. Please try again!');
  } finally {
    setDownloading(null);
  }
};
  const handlePreview = (resource) => {
    setPreviewing(resource.id);
    
    const previewContent = `
🎮 PREVIEW: ${resource.title}

${resource.previewContent}

--- SNEAK PEEK ---
${resource.fullContent.split('\n').slice(0, 8).join('\n')}
...

⭐ Cool Facts:
• Level: ${resource.level.toUpperCase()} 
• Size: ${resource.fileSize}
• Rating: ${resource.rating}/5.0 🌟
• Downloads: ${resource.downloads} awesome students!

💡 Download the full version to get ALL the awesome content and earn leaderboard points! 🏆
    `;
    
    alert(previewContent);
    setPreviewing(null);
  };

  const toggleBookmark = (resourceId) => {
    if (bookmarkedResources.includes(resourceId)) {
      setBookmarkedResources(bookmarkedResources.filter(id => id !== resourceId));
    } else {
      setBookmarkedResources([...bookmarkedResources, resourceId]);
    }
  };

  useEffect(() => {
    const savedBookmarks = localStorage.getItem('cybersecurityResourceBookmarks');
    if (savedBookmarks) {
      setBookmarkedResources(JSON.parse(savedBookmarks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cybersecurityResourceBookmarks', JSON.stringify(bookmarkedResources));
  }, [bookmarkedResources]);

  // UPDATED: Super fun and vibrant styles for teens
  const containerStyle = {
    padding: isMobile ? '15px 10px' : '20px',
    background: 'linear-gradient(135deg, #FFAFBD 0%, #FFC3A0 100%)',
    minHeight: '100vh',
    fontFamily: 'Poppins, sans-serif'
  };

  const headerStyle = {
    textAlign: isMobile ? 'left' : 'center',
    marginBottom: isMobile ? '25px' : '40px',
    padding: isMobile ? '0 10px' : '0'
  };

  const categoryGridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? 'repeat(auto-fit, minmax(150px, 1fr))' : 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: isMobile ? '10px' : '15px',
    marginBottom: isMobile ? '20px' : '30px',
    padding: isMobile ? '0 5px' : '0'
  };

  const categoryButtonStyle = (categoryId) => ({
    padding: isMobile ? '15px 10px' : '20px 15px',
    background: selectedCategory === categoryId ? 
      'linear-gradient(45deg, #FF6B6B, #FF8E8E)' : 
      'linear-gradient(45deg, #6C5CE7, #A29BFE)',
    color: 'white',
    border: 'none',
    borderRadius: isMobile ? '15px' : '20px',
    cursor: 'pointer',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: isMobile ? '8px' : '12px',
    fontWeight: '600',
    fontSize: isMobile ? '13px' : '15px',
    minHeight: isMobile ? '80px' : 'auto',
    transform: selectedCategory === categoryId ? 'scale(1.05)' : 'scale(1)',
    border: selectedCategory === categoryId ? '3px solid #FFD93D' : '3px solid transparent'
  });

  const resourceGridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(380px, 1fr))',
    gap: isMobile ? '20px' : '30px',
    marginTop: isMobile ? '25px' : '35px'
  };

  const resourceCardStyle = {
    background: 'white',
    borderRadius: isMobile ? '20px' : '25px',
    padding: isMobile ? '20px' : '30px',
    boxShadow: '0 10px 30px rgba(255, 107, 107, 0.2)',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    position: 'relative',
    border: '3px solid #FFD93D',
    backgroundClip: 'padding-box'
  };

  const featuredBadgeStyle = {
    position: 'absolute',
    top: isMobile ? '12px' : '18px',
    right: isMobile ? '12px' : '18px',
    background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
    color: 'white',
    padding: isMobile ? '6px 12px' : '8px 16px',
    borderRadius: isMobile ? '20px' : '25px',
    fontSize: isMobile ? '11px' : '13px',
    fontWeight: 'bold',
    boxShadow: '0 4px 12px rgba(255, 107, 107, 0.3)',
    border: '2px solid white',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  };

  const bookmarkButtonStyle = (isBookmarked) => ({
    position: 'absolute',
    top: isMobile ? '12px' : '18px',
    left: isMobile ? '12px' : '18px',
    background: 'none',
    border: 'none',
    color: isBookmarked ? '#FF6B6B' : '#bdc3c7',
    fontSize: isMobile ? '18px' : '22px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    filter: isBookmarked ? 'drop-shadow(0 2px 4px rgba(255, 107, 107, 0.3))' : 'none'
  });

  const mobileMenuStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, #FF6B6B 0%, #6C5CE7 100%)',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    padding: '25px',
    overflowY: 'auto'
  };

  return (
    <div style={containerStyle}>
      {/* Mobile Menu */}
      {isMobile && mobileMenuOpen && (
        <div style={mobileMenuStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
            <h3 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>🎮 Categories</h3>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              style={{ 
                background: 'rgba(255,255,255,0.2)', 
                border: 'none', 
                color: 'white', 
                fontSize: '22px',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)'
              }}
            >
              <FaTimes />
            </button>
          </div>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setMobileMenuOpen(false);
              }}
              style={{
                padding: '18px',
                background: selectedCategory === category.id ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
                color: 'white',
                border: 'none',
                borderRadius: '15px',
                marginBottom: '12px',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                fontSize: '16px',
                fontWeight: '600',
                backdropFilter: 'blur(10px)',
                border: selectedCategory === category.id ? '2px solid #FFD93D' : '2px solid transparent',
                transition: 'all 0.3s ease'
              }}
            >
              <span style={{ fontSize: '20px' }}>{category.emoji}</span>
              {category.name}
              <span style={{ 
                marginLeft: 'auto', 
                background: 'rgba(255,255,255,0.3)', 
                padding: '4px 10px', 
                borderRadius: '15px', 
                fontSize: '13px',
                fontWeight: 'bold',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                {category.count}
              </span>
            </button>
          ))}
        </div>
      )}

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        
        {/* UPDATED: Super fun header section */}
        <div style={headerStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h1 style={{ 
              color: 'white', 
              margin: 0, 
              fontSize: isMobile ? '2.2rem' : '3rem',
              background: 'linear-gradient(45deg, #FF6B6B, #6C5CE7, #FFD93D)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textAlign: isMobile ? 'left' : 'center',
              flex: 1,
              fontWeight: 'bold',
              textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
            }}>
              🎮 Cybersecurity Adventure Zone! 🚀
            </h1>
            {isMobile && (
              <button 
                onClick={() => setMobileMenuOpen(true)}
                style={{ 
                  background: 'linear-gradient(45deg, #FF6B6B, #6C5CE7)', 
                  border: 'none', 
                  borderRadius: '12px', 
                  padding: '12px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '18px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
              >
                <FaBars />
              </button>
            )}
          </div>
          <p style={{ 
            color: 'white', 
            fontSize: isMobile ? '1.1rem' : '1.3rem',
            maxWidth: '700px',
            margin: isMobile ? '0' : '0 auto',
            lineHeight: '1.6',
            textAlign: isMobile ? 'left' : 'center',
            fontWeight: '500',
            textShadow: '1px 1px 0px rgba(0,0,0,0.1)',
            background: 'rgba(255,255,255,0.1)',
            padding: '15px 20px',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(255,255,255,0.2)'
          }}>
            Level up your digital skills with EPIC games, guides and tools! 
            <strong style={{ color: '#FFD93D' }}> Earn 10 points per download and become a cybersecurity LEGEND! 🏆</strong>
          </p>
        </div>

        {/* Login Reminder */}
        {!user && (
          <div style={{
            background: 'linear-gradient(45deg, #FF6B6B, #6C5CE7)',
            color: 'white',
            padding: isMobile ? '18px' : '25px',
            borderRadius: isMobile ? '15px' : '20px',
            marginBottom: isMobile ? '25px' : '35px',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(255, 107, 107, 0.4)',
            border: '3px solid #FFD93D',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              fontSize: '30px',
              animation: 'bounce 2s infinite'
            }}>
              🎮
            </div>
            <h3 style={{ 
              marginBottom: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '12px',
              fontSize: isMobile ? '1.2rem' : '1.4rem',
              fontWeight: 'bold'
            }}>
              <FaTrophy />
              Login to Join the Fun!
            </h3>
            <p style={{ margin: 0, opacity: '0.9', fontSize: isMobile ? '0.95rem' : '1.1rem', fontWeight: '500' }}>
              Sign in to download awesome resources, earn leaderboard points, and compete with friends!
            </p>
          </div>
        )}

        {/* Category Filter - Hidden on mobile when menu is available */}
        {!isMobile && (
          <div>
            <h3 style={{ 
              color: 'white', 
              marginBottom: '25px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '1.6rem',
              fontWeight: 'bold',
              textShadow: '1px 1px 0px rgba(0,0,0,0.1)'
            }}>
              <FaGamepad style={{ color: '#FFD93D' }} />
              Choose Your Adventure!
            </h3>
            <div style={categoryGridStyle}>
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  style={categoryButtonStyle(category.id)}
                  onMouseEnter={(e) => {
                    if (!isMobile) {
                      e.currentTarget.style.transform = 'scale(1.08)';
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.3)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isMobile) {
                      e.currentTarget.style.transform = selectedCategory === category.id ? 'scale(1.05)' : 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
                    }
                  }}
                >
                  <div style={{ fontSize: isMobile ? '24px' : '28px' }}>{category.emoji}</div>
                  <div>{category.name}</div>
                  <div style={{ 
                    fontSize: isMobile ? '11px' : '13px', 
                    opacity: '0.9',
                    background: 'rgba(255,255,255,0.2)',
                    padding: '4px 10px',
                    borderRadius: '15px',
                    fontWeight: '500',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}>
                    {category.count} awesome items
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Category Button */}
        {isMobile && !mobileMenuOpen && (
          <div style={{ marginBottom: '25px' }}>
            <button
              onClick={() => setMobileMenuOpen(true)}
              style={{
                width: '100%',
                padding: '18px',
                background: 'linear-gradient(45deg, #FF6B6B, #6C5CE7)',
                color: 'white',
                border: 'none',
                borderRadius: '15px',
                fontSize: '16px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(255, 107, 107, 0.3)',
                border: '2px solid #FFD93D'
              }}
            >
              <FaGamepad />
              Browse Categories ({categories.find(cat => cat.id === selectedCategory)?.name})
            </button>
          </div>
        )}

        {/* Featured Resources */}
        {selectedCategory === 'all' && (
          <div style={{ marginBottom: isMobile ? '35px' : '45px' }}>
            <h3 style={{ 
              color: 'white', 
              marginBottom: isMobile ? '25px' : '30px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: isMobile ? '1.4rem' : '1.7rem',
              fontWeight: 'bold',
              textShadow: '1px 1px 0px rgba(0,0,0,0.1)'
            }}>
              <FaStar style={{ color: '#FFD93D' }} />
              🔥 Featured Awesomeness!
            </h3>
            <div style={resourceGridStyle}>
              {featuredResources.map(resource => (
                <div key={resource.id} style={{
                  ...resourceCardStyle,
                  transform: 'translateY(0)'
                }}
                onMouseEnter={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 107, 107, 0.3)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.2)';
                  }
                }}>
                  {resource.featured && (
                    <div style={featuredBadgeStyle}>
                      <FaStar />
                      FEATURED
                    </div>
                  )}
                  <button
                    onClick={() => toggleBookmark(resource.id)}
                    style={bookmarkButtonStyle(bookmarkedResources.includes(resource.id))}
                  >
                    <FaBookmark />
                  </button>
                  
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: isMobile ? '15px' : '20px',
                    marginBottom: isMobile ? '15px' : '20px'
                  }}>
                    <div style={{
                      width: isMobile ? '55px' : '65px',
                      height: isMobile ? '55px' : '65px',
                      background: 'linear-gradient(45deg, #FF6B6B, #6C5CE7)',
                      borderRadius: isMobile ? '15px' : '18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: isMobile ? '22px' : '26px',
                      boxShadow: '0 6px 15px rgba(0,0,0,0.2)',
                      border: '3px solid white'
                    }}>
                      {resource.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ 
                        color: '#2c3e50', 
                        margin: '0 0 8px 0',
                        fontSize: isMobile ? '1.1rem' : '1.3rem',
                        lineHeight: '1.3',
                        fontWeight: 'bold'
                      }}>
                        {resource.title}
                      </h4>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: isMobile ? '10px' : '12px',
                        fontSize: isMobile ? '12px' : '13px',
                        color: '#7f8c8d',
                        flexWrap: 'wrap'
                      }}>
                        <span style={{
                          background: '#e8f5e8',
                          color: '#27ae60',
                          padding: '4px 10px',
                          borderRadius: '15px',
                          fontWeight: '600',
                          border: '2px solid #27ae60'
                        }}>
                          {resource.level}
                        </span>
                        <span>•</span>
                        <span>{resource.fileSize}</span>
                        <span>•</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <FaStar style={{ color: '#f39c12' }} />
                          {resource.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p style={{ 
                    color: '#7f8c8d', 
                    lineHeight: '1.6',
                    marginBottom: isMobile ? '18px' : '25px',
                    fontSize: isMobile ? '14px' : '15px',
                    fontWeight: '500'
                  }}>
                    {resource.description}
                  </p>

                  <div style={{ marginBottom: isMobile ? '18px' : '25px' }}>
                    {resource.tags.map(tag => (
                      <span
                        key={tag}
                        style={{
                          background: 'linear-gradient(45deg, #6C5CE7, #A29BFE)',
                          color: 'white',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: isMobile ? '11px' : '12px',
                          fontWeight: '600',
                          marginRight: '8px',
                          marginBottom: '8px',
                          display: 'inline-block',
                          border: '2px solid white',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div style={{ 
                      fontSize: isMobile ? '12px' : '13px', 
                      color: '#7f8c8d',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <FaDownload />
                      {resource.downloads.toLocaleString()} downloads
                    </div>
                    <div style={{ display: 'flex', gap: isMobile ? '10px' : '12px' }}>
                      <button 
                        onClick={() => handlePreview(resource)}
                        disabled={previewing === resource.id}
                        style={{
                          padding: isMobile ? '10px 15px' : '12px 18px',
                          background: '#f8f9fa',
                          border: '2px solid #6C5CE7',
                          borderRadius: '12px',
                          color: '#6C5CE7',
                          cursor: previewing === resource.id ? 'not-allowed' : 'pointer',
                          fontSize: isMobile ? '13px' : '14px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          transition: 'all 0.3s ease',
                          opacity: previewing === resource.id ? 0.7 : 1
                        }}
                        onMouseEnter={(e) => {
                          if (!isMobile && previewing !== resource.id) {
                            e.target.style.background = '#6C5CE7';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'scale(1.05)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isMobile && previewing !== resource.id) {
                            e.target.style.background = '#f8f9fa';
                            e.target.style.color = '#6C5CE7';
                            e.target.style.transform = 'scale(1)';
                          }
                        }}
                      >
                        <FaEye />
                        {previewing === resource.id ? 'Previewing...' : 'Quick Peek'}
                      </button>
                      <button 
                        onClick={() => handleDownload(resource)}
                        disabled={downloading === resource.id || generatingPDF === resource.id}
                        style={{
                          padding: isMobile ? '10px 18px' : '12px 22px',
                          background: 'linear-gradient(45deg, #FF6B6B, #FF8E8E)',
                          border: 'none',
                          borderRadius: '12px',
                          color: 'white',
                          cursor: (downloading === resource.id || generatingPDF === resource.id) ? 'not-allowed' : 'pointer',
                          fontSize: isMobile ? '13px' : '14px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          transition: 'all 0.3s ease',
                          opacity: (downloading === resource.id || generatingPDF === resource.id) ? 0.7 : 1,
                          boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)'
                        }}
                        onMouseEnter={(e) => {
                          if (!isMobile && downloading !== resource.id && generatingPDF !== resource.id) {
                            e.target.style.transform = 'scale(1.05)';
                            e.target.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.4)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isMobile && downloading !== resource.id && generatingPDF !== resource.id) {
                            e.target.style.transform = 'scale(1)';
                            e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.3)';
                          }
                        }}
                      >
                        <FaDownload />
                        {generatingPDF === resource.id ? 'Creating Magic...' : 
                         downloading === resource.id ? 'Downloading...' : 'Download Now!'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Resources */}
        <div>
          <h3 style={{ 
            color: 'white', 
            marginBottom: isMobile ? '25px' : '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: isMobile ? '1.4rem' : '1.7rem',
            fontWeight: 'bold',
            textShadow: '1px 1px 0px rgba(0,0,0,0.1)'
          }}>
            {selectedCategory === 'all' ? '🎯 All Awesome Resources' : 
             `🎯 ${categories.find(cat => cat.id === selectedCategory)?.name}`}
            <span style={{
              background: 'linear-gradient(45deg, #FF6B6B, #FF8E8E)',
              color: 'white',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: isMobile ? '13px' : '15px',
              fontWeight: 'bold',
              border: '2px solid white',
              boxShadow: '0 4px 12px rgba(255, 107, 107, 0.3)'
            }}>
              {filteredResources.length} epic items
            </span>
          </h3>

          {filteredResources.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: isMobile ? '50px 25px' : '70px 30px',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: isMobile ? '20px' : '25px',
              boxShadow: '0 10px 30px rgba(255, 107, 107, 0.2)',
              border: '3px solid #FFD93D'
            }}>
              <div style={{ fontSize: isMobile ? '50px' : '60px', marginBottom: '20px' }}>🎮</div>
              <h4 style={{ color: '#2c3e50', marginBottom: '15px', fontSize: isMobile ? '1.3rem' : '1.5rem' }}>No resources in this category... yet!</h4>
              <p style={{ color: '#7f8c8d', fontSize: isMobile ? '14px' : '16px', fontWeight: '500' }}>
                Try selecting a different category to discover more awesome cybersecurity adventures!
              </p>
            </div>
          ) : (
            <div style={resourceGridStyle}>
              {filteredResources.map(resource => (
                <div key={resource.id} style={{
                  ...resourceCardStyle,
                  transform: 'translateY(0)'
                }}
                onMouseEnter={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 107, 107, 0.3)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.2)';
                  }
                }}>
                  {resource.featured && (
                    <div style={featuredBadgeStyle}>
                      <FaStar />
                      FEATURED
                    </div>
                  )}
                  <button
                    onClick={() => toggleBookmark(resource.id)}
                    style={bookmarkButtonStyle(bookmarkedResources.includes(resource.id))}
                  >
                    <FaBookmark />
                  </button>
                  
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: isMobile ? '15px' : '20px',
                    marginBottom: isMobile ? '15px' : '20px'
                  }}>
                    <div style={{
                      width: isMobile ? '55px' : '65px',
                      height: isMobile ? '55px' : '65px',
                      background: 'linear-gradient(45deg, #FF6B6B, #6C5CE7)',
                      borderRadius: isMobile ? '15px' : '18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: isMobile ? '22px' : '26px',
                      boxShadow: '0 6px 15px rgba(0,0,0,0.2)',
                      border: '3px solid white'
                    }}>
                      {resource.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ 
                        color: '#2c3e50', 
                        margin: '0 0 8px 0',
                        fontSize: isMobile ? '1.1rem' : '1.3rem',
                        lineHeight: '1.3',
                        fontWeight: 'bold'
                      }}>
                        {resource.title}
                      </h4>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: isMobile ? '10px' : '12px',
                        fontSize: isMobile ? '12px' : '13px',
                        color: '#7f8c8d',
                        flexWrap: 'wrap'
                      }}>
                        <span style={{
                          background: '#e8f5e8',
                          color: '#27ae60',
                          padding: '4px 10px',
                          borderRadius: '15px',
                          fontWeight: '600',
                          border: '2px solid #27ae60'
                        }}>
                          {resource.level}
                        </span>
                        <span>•</span>
                        <span>{resource.fileSize}</span>
                        <span>•</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <FaStar style={{ color: '#f39c12' }} />
                          {resource.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p style={{ 
                    color: '#7f8c8d', 
                    lineHeight: '1.6',
                    marginBottom: isMobile ? '18px' : '25px',
                    fontSize: isMobile ? '14px' : '15px',
                    fontWeight: '500'
                  }}>
                    {resource.description}
                  </p>

                  <div style={{ marginBottom: isMobile ? '18px' : '25px' }}>
                    {resource.tags.map(tag => (
                      <span
                        key={tag}
                        style={{
                          background: 'linear-gradient(45deg, #6C5CE7, #A29BFE)',
                          color: 'white',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: isMobile ? '11px' : '12px',
                          fontWeight: '600',
                          marginRight: '8px',
                          marginBottom: '8px',
                          display: 'inline-block',
                          border: '2px solid white',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div style={{ 
                      fontSize: isMobile ? '12px' : '13px', 
                      color: '#7f8c8d',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <FaDownload />
                      {resource.downloads.toLocaleString()} downloads
                    </div>
                    <div style={{ display: 'flex', gap: isMobile ? '10px' : '12px' }}>
                      <button 
                        onClick={() => handlePreview(resource)}
                        disabled={previewing === resource.id}
                        style={{
                          padding: isMobile ? '10px 15px' : '12px 18px',
                          background: '#f8f9fa',
                          border: '2px solid #6C5CE7',
                          borderRadius: '12px',
                          color: '#6C5CE7',
                          cursor: previewing === resource.id ? 'not-allowed' : 'pointer',
                          fontSize: isMobile ? '13px' : '14px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          transition: 'all 0.3s ease',
                          opacity: previewing === resource.id ? 0.7 : 1
                        }}
                        onMouseEnter={(e) => {
                          if (!isMobile && previewing !== resource.id) {
                            e.target.style.background = '#6C5CE7';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'scale(1.05)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isMobile && previewing !== resource.id) {
                            e.target.style.background = '#f8f9fa';
                            e.target.style.color = '#6C5CE7';
                            e.target.style.transform = 'scale(1)';
                          }
                        }}
                      >
                        <FaEye />
                        {previewing === resource.id ? 'Previewing...' : 'Quick Peek'}
                      </button>
                      <button 
                        onClick={() => handleDownload(resource)}
                        disabled={downloading === resource.id || generatingPDF === resource.id}
                        style={{
                          padding: isMobile ? '10px 18px' : '12px 22px',
                          background: 'linear-gradient(45deg, #FF6B6B, #FF8E8E)',
                          border: 'none',
                          borderRadius: '12px',
                          color: 'white',
                          cursor: (downloading === resource.id || generatingPDF === resource.id) ? 'not-allowed' : 'pointer',
                          fontSize: isMobile ? '13px' : '14px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          transition: 'all 0.3s ease',
                          opacity: (downloading === resource.id || generatingPDF === resource.id) ? 0.7 : 1,
                          boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)'
                        }}
                        onMouseEnter={(e) => {
                          if (!isMobile && downloading !== resource.id && generatingPDF !== resource.id) {
                            e.target.style.transform = 'scale(1.05)';
                            e.target.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.4)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isMobile && downloading !== resource.id && generatingPDF !== resource.id) {
                            e.target.style.transform = 'scale(1)';
                            e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.3)';
                          }
                        }}
                      >
                        <FaDownload />
                        {generatingPDF === resource.id ? 'Creating Magic...' : 
                         downloading === resource.id ? 'Downloading...' : 'Download Now!'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* UPDATED: Quick Access Resources with fun themes */}
        <div style={{
          background: 'rgba(255,255,255,0.9)',
          borderRadius: isMobile ? '20px' : '25px',
          padding: isMobile ? '25px' : '35px',
          marginTop: isMobile ? '35px' : '55px',
          boxShadow: '0 10px 30px rgba(255, 107, 107, 0.2)',
          border: '3px solid #FFD93D',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Floating emojis */}
          <div style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            fontSize: '35px',
            animation: 'bounce 2s infinite'
          }}>
            🚀
          </div>
          <div style={{
            position: 'absolute',
            bottom: '15px',
            left: '15px',
            fontSize: '35px',
            animation: 'bounce 2s infinite 0.5s'
          }}>
            🌟
          </div>
          
          <h3 style={{ 
            color: '#2c3e50', 
            marginBottom: isMobile ? '25px' : '30px',
            textAlign: 'center',
            fontSize: isMobile ? '1.4rem' : '1.7rem',
            fontWeight: 'bold'
          }}>
            🎯 Quick Access Adventures
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: isMobile ? '20px' : '25px'
          }}>
            <div style={{
              textAlign: 'center',
              padding: isMobile ? '25px' : '30px',
              background: 'linear-gradient(45deg, #FF6B6B, #FF8E8E)',
              borderRadius: isMobile ? '15px' : '20px',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              color: 'white',
              boxShadow: '0 6px 20px rgba(255, 107, 107, 0.3)',
              border: '3px solid white'
            }}
            onClick={() => setSelectedCategory('games')}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.3)';
              }
            }}>
              <div style={{
                width: isMobile ? '60px' : '70px',
                height: isMobile ? '60px' : '70px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: isMobile ? '25px' : '30px',
                margin: '0 auto 20px',
                border: '3px solid white',
                backdropFilter: 'blur(10px)'
              }}>
                🎮
              </div>
              <h4 style={{ marginBottom: '12px', fontSize: isMobile ? '1.2rem' : '1.3rem', fontWeight: 'bold' }}>Fun Games & Challenges</h4>
              <p style={{ opacity: '0.9', fontSize: isMobile ? '14px' : '15px', fontWeight: '500' }}>
                Learn cybersecurity through epic games and adventures!
              </p>
            </div>
            <div style={{
              textAlign: 'center',
              padding: isMobile ? '25px' : '30px',
              background: 'linear-gradient(45deg, #6C5CE7, #A29BFE)',
              borderRadius: isMobile ? '15px' : '20px',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              color: 'white',
              boxShadow: '0 6px 20px rgba(108, 92, 231, 0.3)',
              border: '3px solid white'
            }}
            onClick={() => setSelectedCategory('guides')}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(108, 92, 231, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(108, 92, 231, 0.3)';
              }
            }}>
              <div style={{
                width: isMobile ? '60px' : '70px',
                height: isMobile ? '60px' : '70px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: isMobile ? '25px' : '30px',
                margin: '0 auto 20px',
                border: '3px solid white',
                backdropFilter: 'blur(10px)'
              }}>
                📚
              </div>
              <h4 style={{ marginBottom: '12px', fontSize: isMobile ? '1.2rem' : '1.3rem', fontWeight: 'bold' }}>Super Guides & Tutorials</h4>
              <p style={{ opacity: '0.9', fontSize: isMobile ? '14px' : '15px', fontWeight: '500' }}>
                Become a cybersecurity expert with our awesome guides!
              </p>
            </div>
                        <div style={{
              textAlign: 'center',
              padding: isMobile ? '25px' : '30px',
              background: 'linear-gradient(45deg, #00B894, #00CEA0)',
              borderRadius: isMobile ? '15px' : '20px',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              color: 'white',
              boxShadow: '0 6px 20px rgba(0, 184, 148, 0.3)',
              border: '3px solid white'
            }}
            onClick={() => setSelectedCategory('tools')}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 184, 148, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 184, 148, 0.3)';
              }
            }}>
              <div style={{
                width: isMobile ? '60px' : '70px',
                height: isMobile ? '60px' : '70px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: isMobile ? '25px' : '30px',
                margin: '0 auto 20px',
                border: '3px solid white',
                backdropFilter: 'blur(10px)'
              }}>
                🛠️
              </div>
              <h4 style={{ marginBottom: '12px', fontSize: isMobile ? '1.2rem' : '1.3rem', fontWeight: 'bold' }}>Awesome Tools & Apps</h4>
              <p style={{ opacity: '0.9', fontSize: isMobile ? '14px' : '15px', fontWeight: '500' }}>
                Test your skills with our interactive cybersecurity tools!
              </p>
            </div>
          </div>
        </div>

        {/* Final closing divs */}
      </div>
    </div>
  );
};

export default Resources;