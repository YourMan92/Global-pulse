import React, { useState, useEffect, useRef } from 'react';
import { Send, Globe, Users, Sparkles, LogOut } from 'lucide-react';

export default function GlobalChat() {
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [userProfile, setUserProfile] = useState({
    vibe: '',
    interest: '',
    curiosity: '',
    contribution: ''
  });
  const [username, setUsername] = useState('');
  const [tempUsername, setTempUsername] = useState('');
  const [messageCount, setMessageCount] = useState(0);
  const [showRankUp, setShowRankUp] = useState(false);
  const [newRankAchieved, setNewRankAchieved] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [usernameAvailable, setUsernameAvailable] = useState(true);

  // Check username availability in real-time
  useEffect(() => {
    const checkUsername = async () => {
      if (!tempUsername || tempUsername.length < 2) {
        setUsernameAvailable(true);
        return;
      }

      try {
        const existingUsernames = await window.storage.get('global_pulse_usernames');
        const takenUsernames = existingUsernames ? JSON.parse(existingUsernames.value) : [];
        setUsernameAvailable(!takenUsernames.includes(tempUsername.toLowerCase()));
      } catch (error) {
        setUsernameAvailable(true);
      }
    };

    const timeoutId = setTimeout(checkUsername, 300);
    return () => clearTimeout(timeoutId);
  }, [tempUsername]);

  // Load user data from storage on mount
  useEffect(() => {
    const loadUserData = async () => {
      try {
        // Try to load existing user data
        const savedUser = await window.storage.get('global_pulse_user');
        
        if (savedUser && savedUser.value) {
          const userData = JSON.parse(savedUser.value);
          setUsername(userData.username);
          setMessageCount(userData.messageCount || 0);
          setUserProfile(userData.profile || {
            vibe: '',
            interest: '',
            curiosity: '',
            contribution: ''
          });
          // Skip onboarding if user exists
          setOnboardingStep(-1);
          
          // Show welcome back message
          setTimeout(() => {
            setMessages([{
              id: Date.now(),
              text: `Welcome back, ${userData.username}! ${activeUsers.toLocaleString()} souls are here with you. Continue your cosmic journey. 🌟`,
              sender: 'Global Pulse',
              location: 'Everywhere',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              isUser: false
            }]);
          }, 500);
        }
      } catch (error) {
        console.log('No existing user found, starting fresh');
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, []);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [activeUsers, setActiveUsers] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const [pulsePoints, setPulsePoints] = useState([]);

  useEffect(() => {
    // Simulate active users
    const interval = setInterval(() => {
      setActiveUsers(Math.floor(Math.random() * 500) + 1500);
    }, 3000);

    // Generate pulse points for globe effect
    const points = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      angle: Math.random() * 360,
      radius: 40 + Math.random() * 30,
      delay: Math.random() * 2
    }));
    setPulsePoints(points);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Comprehensive Rank System - Over 1 Million achievement levels
  const getRank = (count) => {
    const ranks = [
      { threshold: 10000000, name: "Universal Legend", emoji: "🌌", color: "from-purple-500 to-pink-500" },
      { threshold: 5000000, name: "Galactic Speaker", emoji: "🌠", color: "from-indigo-500 to-purple-500" },
      { threshold: 2500000, name: "Cosmic Messenger", emoji: "☄️", color: "from-blue-500 to-indigo-500" },
      { threshold: 1000000, name: "Universal Voice", emoji: "🎭", color: "from-cyan-500 to-blue-500" },
      { threshold: 500000, name: "World Connector", emoji: "🌐", color: "from-teal-500 to-cyan-500" },
      { threshold: 250000, name: "Global Ambassador", emoji: "🎖️", color: "from-green-500 to-teal-500" },
      { threshold: 100000, name: "International", emoji: "🏆", color: "from-yellow-500 to-green-500" },
      { threshold: 50000, name: "Transcontinental", emoji: "🎯", color: "from-orange-500 to-yellow-500" },
      { threshold: 25000, name: "Continental", emoji: "🗺️", color: "from-red-500 to-orange-500" },
      { threshold: 10000, name: "World Traveler", emoji: "✈️", color: "from-pink-500 to-red-500" },
      { threshold: 5000, name: "Globetrotter", emoji: "🧳", color: "from-purple-400 to-pink-400" },
      { threshold: 2500, name: "Wayfinder", emoji: "🧭", color: "from-indigo-400 to-purple-400" },
      { threshold: 1000, name: "Pathfinder", emoji: "🗝️", color: "from-blue-400 to-indigo-400" },
      { threshold: 500, name: "Trailblazer", emoji: "🔥", color: "from-cyan-400 to-blue-400" },
      { threshold: 250, name: "Pioneer", emoji: "⭐", color: "from-teal-400 to-cyan-400" },
      { threshold: 100, name: "Adventurer", emoji: "🌟", color: "from-green-400 to-teal-400" },
      { threshold: 50, name: "Navigator", emoji: "🧩", color: "from-yellow-400 to-green-400" },
      { threshold: 25, name: "Voyager", emoji: "🚀", color: "from-orange-400 to-yellow-400" },
      { threshold: 10, name: "Wanderer", emoji: "🌍", color: "from-red-400 to-orange-400" },
      { threshold: 5, name: "Explorer", emoji: "🔍", color: "from-pink-400 to-red-400" },
      { threshold: 1, name: "Newcomer", emoji: "✨", color: "from-indigo-300 to-pink-300" },
    ];

    for (let rank of ranks) {
      if (count >= rank.threshold) {
        return rank;
      }
    }
    
    return { threshold: 0, name: "Visitor", emoji: "👋", color: "from-gray-400 to-gray-500" };
  };

  const currentRank = getRank(messageCount);
  
  // Find the next rank in the progression
  const getNextRank = (count) => {
    const ranks = [
      { threshold: 10000000, name: "Universal Legend", emoji: "🌌", color: "from-purple-500 to-pink-500" },
      { threshold: 5000000, name: "Galactic Speaker", emoji: "🌠", color: "from-indigo-500 to-purple-500" },
      { threshold: 2500000, name: "Cosmic Messenger", emoji: "☄️", color: "from-blue-500 to-indigo-500" },
      { threshold: 1000000, name: "Universal Voice", emoji: "🎭", color: "from-cyan-500 to-blue-500" },
      { threshold: 500000, name: "World Connector", emoji: "🌐", color: "from-teal-500 to-cyan-500" },
      { threshold: 250000, name: "Global Ambassador", emoji: "🎖️", color: "from-green-500 to-teal-500" },
      { threshold: 100000, name: "International", emoji: "🏆", color: "from-yellow-500 to-green-500" },
      { threshold: 50000, name: "Transcontinental", emoji: "🎯", color: "from-orange-500 to-yellow-500" },
      { threshold: 25000, name: "Continental", emoji: "🗺️", color: "from-red-500 to-orange-500" },
      { threshold: 10000, name: "World Traveler", emoji: "✈️", color: "from-pink-500 to-red-500" },
      { threshold: 5000, name: "Globetrotter", emoji: "🧳", color: "from-purple-400 to-pink-400" },
      { threshold: 2500, name: "Wayfinder", emoji: "🧭", color: "from-indigo-400 to-purple-400" },
      { threshold: 1000, name: "Pathfinder", emoji: "🗝️", color: "from-blue-400 to-indigo-400" },
      { threshold: 500, name: "Trailblazer", emoji: "🔥", color: "from-cyan-400 to-blue-400" },
      { threshold: 250, name: "Pioneer", emoji: "⭐", color: "from-teal-400 to-cyan-400" },
      { threshold: 100, name: "Adventurer", emoji: "🌟", color: "from-green-400 to-teal-400" },
      { threshold: 50, name: "Navigator", emoji: "🧩", color: "from-yellow-400 to-green-400" },
      { threshold: 25, name: "Voyager", emoji: "🚀", color: "from-orange-400 to-yellow-400" },
      { threshold: 10, name: "Wanderer", emoji: "🌍", color: "from-red-400 to-orange-400" },
      { threshold: 5, name: "Explorer", emoji: "🔍", color: "from-pink-400 to-red-400" },
      { threshold: 1, name: "Newcomer", emoji: "✨", color: "from-indigo-300 to-pink-300" },
    ];

    // Find the next rank above current count
    for (let rank of ranks) {
      if (count < rank.threshold) {
        return rank;
      }
    }
    
    // Already at max rank
    return ranks[0];
  };
  
  const nextRank = getNextRank(messageCount);
  const progressToNext = currentRank.threshold < nextRank.threshold
    ? ((messageCount - currentRank.threshold) / (nextRank.threshold - currentRank.threshold)) * 100 
    : 100;

  const onboardingQuestions = [
    {
      title: "What's your vibe?",
      subtitle: "How are you feeling right now?",
      options: [
        { emoji: "🌅", label: "Curious & Open", value: "curious and open-minded" },
        { emoji: "⚡", label: "Energized & Ready", value: "energized and ready to connect" },
        { emoji: "🌙", label: "Reflective & Calm", value: "reflective and calm" },
        { emoji: "🎨", label: "Creative & Inspired", value: "creative and inspired" }
      ]
    },
    {
      title: "What brings you here?",
      subtitle: "What are you most interested in exploring?",
      options: [
        { emoji: "🌍", label: "Different Cultures", value: "learning about different cultures" },
        { emoji: "💭", label: "Deep Conversations", value: "having deep conversations" },
        { emoji: "🎭", label: "Stories & Perspectives", value: "hearing unique stories and perspectives" },
        { emoji: "🌟", label: "Random Connections", value: "making spontaneous connections" }
      ]
    },
    {
      title: "Where's your curiosity taking you?",
      subtitle: "What part of the world interests you most?",
      options: [
        { emoji: "🏔️", label: "Mountain Wisdom", value: "ancient mountain cultures" },
        { emoji: "🌊", label: "Ocean Stories", value: "coastal and island life" },
        { emoji: "🏙️", label: "Urban Energy", value: "metropolitan experiences" },
        { emoji: "🌏", label: "Everywhere!", value: "all corners of the world" }
      ]
    },
    {
      title: "What will you bring to the world?",
      subtitle: "Your unique contribution to this global conversation",
      options: [
        { emoji: "💡", label: "Ideas & Insights", value: "fresh ideas and insights" },
        { emoji: "❤️", label: "Empathy & Support", value: "empathy and support" },
        { emoji: "😄", label: "Humor & Joy", value: "humor and positivity" },
        { emoji: "🎯", label: "Questions & Wonder", value: "curiosity and wonder" }
      ]
    }
  ];

  const handleOnboardingSelect = (key, value) => {
    setUserProfile(prev => ({ ...prev, [key]: value }));
    
    if (onboardingStep < onboardingQuestions.length - 1) {
      setTimeout(() => setOnboardingStep(onboardingStep + 1), 300);
    } else {
      // Move to username step
      setTimeout(() => setOnboardingStep(4), 300);
    }
  };

  const handleUsernameSubmit = async () => {
    if (!tempUsername.trim() || tempUsername.length < 2 || !usernameAvailable) return;
    
    try {
      // Add username to claimed list
      const existingUsernames = await window.storage.get('global_pulse_usernames');
      const takenUsernames = existingUsernames ? JSON.parse(existingUsernames.value) : [];
      takenUsernames.push(tempUsername.toLowerCase());
      await window.storage.set('global_pulse_usernames', JSON.stringify(takenUsernames));
      
      // Save user data
      const userData = {
        username: tempUsername.trim(),
        profile: userProfile,
        messageCount: 0,
        createdAt: new Date().toISOString()
      };
      
      await window.storage.set('global_pulse_user', JSON.stringify(userData));
      
      setUsername(tempUsername.trim());
      setTimeout(() => setOnboardingStep(-1), 300);
      
      // Welcome message
      setTimeout(() => {
        setMessages([{
          id: Date.now(),
          text: `Welcome, ${tempUsername}! You've joined a global conversation where ${activeUsers.toLocaleString()} souls are connecting right now. Your unique energy is already making this space richer. 🌍✨`,
          sender: 'Global Pulse',
          location: 'Everywhere',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isUser: false
        }]);
      }, 800);
    } catch (error) {
      console.error('Error saving user:', error);
      // Continue anyway if storage fails
      setUsername(tempUsername.trim());
      setTimeout(() => setOnboardingStep(-1), 300);
    }
  };

  const handleLogout = async () => {
    if (confirm('Are you sure you want to log out? Your progress is saved and you can log back in anytime.')) {
      try {
        await window.storage.delete('global_pulse_user');
      } catch (error) {
        console.log('Logout cleanup error');
      }
      // Reload the page to start fresh
      window.location.reload();
    }
  };

  // Loading screen while checking for existing account
  if (isLoading) {
    return (
      <div className="h-screen w-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl mb-6 shadow-lg shadow-indigo-500/50 animate-pulse">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Global Pulse</h2>
          <p className="text-gray-400">Connecting to the cosmos...</p>
        </div>
      </div>
    );
  }

  const handleSend = async () => {
    if (!input.trim()) return;

    // Check for rank up
    const oldRank = getRank(messageCount);
    const newCount = messageCount + 1;
    const newRank = getRank(newCount);
    
    // Trigger rank up notification if rank changed
    if (oldRank.name !== newRank.name) {
      setNewRankAchieved(newRank);
      setShowRankUp(true);
      setTimeout(() => setShowRankUp(false), 4000);
    }
    
    setMessageCount(newCount);
    
    // Save updated message count to storage
    try {
      const savedUser = await window.storage.get('global_pulse_user');
      if (savedUser && savedUser.value) {
        const userData = JSON.parse(savedUser.value);
        userData.messageCount = newCount;
        await window.storage.set('global_pulse_user', JSON.stringify(userData));
      }
    } catch (error) {
      console.log('Could not save progress');
    }

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: username || 'You',
      location: `${newRank.emoji} ${newRank.name}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isUser: true
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // AI-powered response with Claude
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `You are part of a global chat community connecting people worldwide. A user just said: "${input}". 
            
The user's profile: They vibe with ${userProfile.vibe}, interested in ${userProfile.interest}, curious about ${userProfile.curiosity}, and want to contribute ${userProfile.contribution}.

Respond naturally and warmly as if you're a friendly person from somewhere in the world joining the conversation. Keep it brief (1-2 sentences), authentic, and engaging. Add a random interesting fact or perspective that connects to what they said. Don't mention you're AI.`
          }]
        })
      });

      const data = await response.json();
      const aiText = data.content.find(item => item.type === 'text')?.text || 'Hello from the world! 🌍';

      const locations = ['Tokyo', 'Paris', 'New York', 'São Paulo', 'Mumbai', 'Sydney', 'Cairo', 'Toronto', 'Seoul', 'London'];
      const randomLocation = locations[Math.floor(Math.random() * locations.length)];

      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: aiText,
          sender: 'Global Citizen',
          location: randomLocation,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isUser: false
        }]);
        setIsTyping(false);
      }, 1000);
    } catch (error) {
      console.error('Error:', error);
      setIsTyping(false);
    }
  };

  // Onboarding UI
  if (onboardingStep >= 0 && onboardingStep < onboardingQuestions.length) {
    const currentQuestion = onboardingQuestions[onboardingStep];
    const keys = ['vibe', 'interest', 'curiosity', 'contribution'];
    
    return (
      <div className="h-screen w-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 overflow-hidden flex items-center justify-center p-4">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {pulsePoints.map(point => (
            <div
              key={point.id}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `rotate(${point.angle}deg) translateX(${point.radius}vh) rotate(-${point.angle}deg)`,
                animation: `pulse 2s ease-in-out infinite ${point.delay}s`
              }}
            >
              <div className="w-1 h-1 bg-indigo-400 rounded-full opacity-40"></div>
            </div>
          ))}
        </div>

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 0.2; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.5); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>

        {/* Onboarding Card */}
        <div className="w-full max-w-2xl">
          {/* Progress */}
          <div className="mb-8 flex gap-2 justify-center">
            {onboardingQuestions.map((_, idx) => (
              <div
                key={idx}
                className={`h-1 rounded-full transition-all duration-500 ${
                  idx === onboardingStep ? 'w-12 bg-indigo-500' :
                  idx < onboardingStep ? 'w-8 bg-indigo-600/50' :
                  'w-8 bg-white/10'
                }`}
              />
            ))}
            <div className="h-1 w-8 rounded-full bg-white/10" />
          </div>

          {/* Question Card */}
          <div className="bg-black/30 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl p-12 animate-[slideIn_0.5s_ease-out]">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6 shadow-lg shadow-indigo-500/50">
                <Globe className="w-8 h-8 text-white animate-[float_3s_ease-in-out_infinite]" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">{currentQuestion.title}</h2>
              <p className="text-gray-400 text-lg">{currentQuestion.subtitle}</p>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOnboardingSelect(keys[onboardingStep], option.value)}
                  className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 rounded-2xl p-6 transition-all hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/20 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl group-hover:scale-110 transition-transform">
                      {option.emoji}
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-semibold text-lg mb-1">{option.label}</div>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-all pointer-events-none" />
                </button>
              ))}
            </div>
          </div>

          {/* Footer hint */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              Step {onboardingStep + 1} of 5 • Crafting your global experience
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Username Selection Screen
  if (onboardingStep === 4) {
    return (
      <div className="h-screen w-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 overflow-hidden flex items-center justify-center p-4">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {pulsePoints.map(point => (
            <div
              key={point.id}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `rotate(${point.angle}deg) translateX(${point.radius}vh) rotate(-${point.angle}deg)`,
                animation: `pulse 2s ease-in-out infinite ${point.delay}s`
              }}
            >
              <div className="w-1 h-1 bg-indigo-400 rounded-full opacity-40"></div>
            </div>
          ))}
        </div>

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 0.2; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.5); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
            50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>

        {/* Username Card */}
        <div className="w-full max-w-2xl">
          {/* Progress - All filled */}
          <div className="mb-8 flex gap-2 justify-center">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-1 w-8 rounded-full bg-indigo-600/50" />
            ))}
            <div className="h-1 w-12 rounded-full bg-indigo-500" />
          </div>

          {/* Username Input Card */}
          <div className="bg-black/30 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl p-12 animate-[slideIn_0.5s_ease-out]">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6 shadow-lg shadow-indigo-500/50">
                <Sparkles className="w-8 h-8 text-white animate-[float_3s_ease-in-out_infinite]" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">Choose your global identity</h2>
              <p className="text-gray-400 text-lg">Pick a unique username that represents you</p>
            </div>

            {/* Username Input */}
            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  value={tempUsername}
                  onChange={(e) => setTempUsername(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleUsernameSubmit()}
                  placeholder="Enter your username..."
                  maxLength={20}
                  className="w-full bg-white/5 border-2 border-white/10 focus:border-indigo-500 rounded-2xl px-6 py-4 text-white text-lg placeholder-gray-500 focus:outline-none transition-all backdrop-blur-xl text-center font-semibold"
                  style={{ animation: 'glow 2s ease-in-out infinite' }}
                  autoFocus
                />
                <div className="flex items-center justify-between mt-3 px-2">
                  <p className="text-xs text-gray-500">
                    {tempUsername.length > 0 ? `${tempUsername.length}/20 characters` : 'Min. 2 characters'}
                  </p>
                  {tempUsername.length >= 2 && (
                    <p className={`text-xs flex items-center gap-1 ${usernameAvailable ? 'text-green-400' : 'text-red-400'}`}>
                      <span className={`w-2 h-2 rounded-full animate-pulse ${usernameAvailable ? 'bg-green-400' : 'bg-red-400'}`}></span>
                      {usernameAvailable ? 'Available' : 'Taken'}
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={handleUsernameSubmit}
                disabled={!tempUsername.trim() || tempUsername.length < 2 || !usernameAvailable}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white rounded-2xl px-8 py-4 text-lg font-semibold transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 disabled:shadow-none disabled:scale-100"
              >
                {!tempUsername.trim() || tempUsername.length < 2 
                  ? 'Choose a username to continue' 
                  : !usernameAvailable 
                    ? 'Username taken - choose another' 
                    : 'Enter the Global Conversation'}
              </button>

              {/* Preview */}
              {tempUsername.trim() && tempUsername.length >= 2 && usernameAvailable && (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 animate-[slideIn_0.3s_ease-out]">
                  <p className="text-xs text-gray-400 mb-2">Preview:</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">{tempUsername.charAt(0).toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{tempUsername}</p>
                      <p className="text-xs text-gray-400">👋 Visitor • 0 messages</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <p className="text-xs text-indigo-300 mb-1">💡 Your rank increases as you send messages!</p>
                    <p className="text-xs text-gray-500">From Visitor → Newcomer → Explorer → and beyond...</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer hint */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              Step 5 of 5 • Final step before you join {activeUsers.toLocaleString()} global souls
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Main Chat UI
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 overflow-hidden flex items-center justify-center p-4">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {pulsePoints.map(point => (
          <div
            key={point.id}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              transform: `rotate(${point.angle}deg) translateX(${point.radius}vh) rotate(-${point.angle}deg)`,
              animation: `pulse 2s ease-in-out infinite ${point.delay}s`
            }}
          >
            <div className="w-1 h-1 bg-indigo-400 rounded-full opacity-40"></div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.5); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Main Container */}
      <div className="w-full max-w-4xl h-[90vh] bg-black/30 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Rank Up Notification */}
        {showRankUp && newRankAchieved && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 animate-[slideIn_0.5s_ease-out]">
            <div className={`bg-gradient-to-r ${newRankAchieved.color} p-1 rounded-2xl shadow-2xl`}>
              <div className="bg-slate-950 rounded-xl px-8 py-4 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="text-5xl animate-bounce">{newRankAchieved.emoji}</div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Rank Up!</p>
                    <p className="text-xl font-bold text-white">{newRankAchieved.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{newRankAchieved.threshold.toLocaleString()} messages achieved</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-xl border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/50">
                  <Globe className="w-6 h-6 text-white animate-[float_3s_ease-in-out_infinite]" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Global Pulse</h1>
                <p className="text-sm text-indigo-300/80">One world, infinite voices</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              {/* Rank Display */}
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                <span className="text-lg">{currentRank.emoji}</span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-white">{currentRank.name}</span>
                  <span className="text-xs text-gray-400">{messageCount.toLocaleString()} messages</span>
                </div>
              </div>
              
              {/* Active Users */}
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                <Users className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-semibold text-white">{activeUsers.toLocaleString()}</span>
                <span className="text-xs text-gray-400">online</span>
              </div>

              {/* Account Menu */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 hover:border-red-500/50 transition-all group"
                title="Log out"
              >
                <LogOut className="w-4 h-4 text-gray-400 group-hover:text-red-400 transition-colors" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto scrollbar-hide p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} animate-[slideIn_0.5s_ease-out]`}
            >
              <div className={`max-w-[70%] ${message.isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                <div className="flex items-center gap-2 px-3">
                  <span className="text-xs font-medium text-indigo-300">{message.sender}</span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-gray-500">{message.location}</span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-gray-500">{message.timestamp}</span>
                </div>
                <div
                  className={`px-5 py-3 rounded-2xl ${
                    message.isUser
                      ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                      : 'bg-white/10 backdrop-blur-xl text-white border border-white/10'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-[70%] flex flex-col gap-1">
                <div className="flex items-center gap-2 px-3">
                  <span className="text-xs font-medium text-indigo-300">Someone from the world</span>
                </div>
                <div className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-gradient-to-r from-indigo-950/50 to-purple-950/50 backdrop-blur-xl border-t border-white/10">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Share your voice with the world..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all backdrop-blur-xl"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white rounded-2xl px-6 py-4 transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 disabled:shadow-none disabled:scale-100 flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          
          {/* Rank Progress Bar */}
          {currentRank.threshold < nextRank.threshold ? (
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-gray-400">
                  Next: {nextRank.emoji} {nextRank.name}
                </p>
                <p className="text-xs text-indigo-300 font-semibold">
                  {messageCount.toLocaleString()} / {nextRank.threshold.toLocaleString()}
                </p>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${nextRank.color} transition-all duration-500 rounded-full`}
                  style={{ width: `${Math.min(progressToNext, 100)}%` }}
                />
              </div>
            </div>
          ) : messageCount >= 10000000 && (
            <div className="mt-3 text-center">
              <p className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-semibold">
                🌌 Maximum Rank Achieved! You are a Universal Legend! 🌌
              </p>
            </div>
          )}
          
          <p className="text-xs text-gray-500 mt-3 text-center">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              {currentRank.emoji} {currentRank.name}
            </span>
            {' • '}
            <span className="text-gray-400">
              {activeUsers.toLocaleString()} souls in orbit
            </span>
            {' • '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              {messageCount === 0 && "Your voice matters here"}
              {messageCount >= 1 && messageCount < 10 && "Every message ripples across the cosmos"}
              {messageCount >= 10 && messageCount < 100 && "You're weaving the global tapestry"}
              {messageCount >= 100 && messageCount < 1000 && "A beacon in the constellation"}
              {messageCount >= 1000 && messageCount < 10000 && "Your energy transcends borders"}
              {messageCount >= 10000 && messageCount < 100000 && "A true architect of connection"}
              {messageCount >= 100000 && messageCount < 1000000 && "Legend among the stars"}
              {messageCount >= 1000000 && "The universe recognizes your voice"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
