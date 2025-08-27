import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [messages, setMessages] = useState<Array<{id: number, text: string, sender: 'user' | 'bot'}>>([
    { id: 1, text: "Hello! I'm GENIBI, your mental health companion. How are you feeling today?", sender: 'bot' }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = { id: Date.now(), text: inputMessage, sender: 'user' as const };
      setMessages([...messages, newMessage]);
      
      // Simple bot response
      setTimeout(() => {
        const botResponse = { 
          id: Date.now() + 1, 
          text: "Thank you for sharing. I'm here to support you. Would you like to explore some mental wellness resources?", 
          sender: 'bot' as const 
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
      
      setInputMessage('');
    }
  };

  const renderHome = () => (
    <div className="home-screen">
      <div className="hero-section">
        <h1>🧠 GENIBI Mental Fitness</h1>
        <p>Your AI-powered mental health companion for Nigerian students</p>
        <div className="features-grid">
          <div className="feature-card" onClick={() => setCurrentScreen('chat')}>
            <h3>💬 AI Chatbot</h3>
            <p>24/7 mental health support and guidance</p>
          </div>
          <div className="feature-card" onClick={() => setCurrentScreen('resources')}>
            <h3>📚 E-Library</h3>
            <p>Mental wellness resources and articles</p>
          </div>
          <div className="feature-card" onClick={() => setCurrentScreen('professionals')}>
            <h3>👨‍⚕️ Professionals</h3>
            <p>Connect with verified mental health experts</p>
          </div>
          <div className="feature-card" onClick={() => setCurrentScreen('support')}>
            <h3>🤝 Peer Support</h3>
            <p>Join supportive community groups</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderChat = () => (
    <div className="chat-screen">
      <div className="chat-header">
        <button onClick={() => setCurrentScreen('home')}>← Back</button>
        <h2>GENIBI AI Chatbot</h2>
      </div>
      <div className="chat-messages">
        {messages.map(message => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-content">
              {message.text}
            </div>
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Type your message..."
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="resources-screen">
      <div className="screen-header">
        <button onClick={() => setCurrentScreen('home')}>← Back</button>
        <h2>Mental Health Resources</h2>
      </div>
      <div className="resources-grid">
        <div className="resource-card">
          <h3>🧘‍♀️ Stress Management</h3>
          <p>Learn effective techniques to manage academic stress and anxiety.</p>
        </div>
        <div className="resource-card">
          <h3>😴 Sleep Hygiene</h3>
          <p>Improve your sleep quality for better mental health.</p>
        </div>
        <div className="resource-card">
          <h3>🏃‍♂️ Exercise & Mental Health</h3>
          <p>Discover how physical activity boosts mental wellness.</p>
        </div>
        <div className="resource-card">
          <h3>🎯 Goal Setting</h3>
          <p>Set and achieve realistic academic and personal goals.</p>
        </div>
      </div>
    </div>
  );

  const renderProfessionals = () => (
    <div className="professionals-screen">
      <div className="screen-header">
        <button onClick={() => setCurrentScreen('home')}>← Back</button>
        <h2>Mental Health Professionals</h2>
      </div>
      <div className="professionals-list">
        <div className="professional-card">
          <div className="professional-info">
            <h3>Dr. Adaora Okafor</h3>
            <p>Clinical Psychologist</p>
            <p>📍 Lagos, Nigeria</p>
            <p>⭐ 4.8/5 (120 reviews)</p>
          </div>
          <button className="book-btn">Book Appointment</button>
        </div>
        <div className="professional-card">
          <div className="professional-info">
            <h3>Dr. Emeka Nwankwo</h3>
            <p>Psychiatrist</p>
            <p>📍 Abuja, Nigeria</p>
            <p>⭐ 4.9/5 (95 reviews)</p>
          </div>
          <button className="book-btn">Book Appointment</button>
        </div>
        <div className="professional-card">
          <div className="professional-info">
            <h3>Dr. Fatima Abdullahi</h3>
            <p>Counseling Psychologist</p>
            <p>📍 Kano, Nigeria</p>
            <p>⭐ 4.7/5 (78 reviews)</p>
          </div>
          <button className="book-btn">Book Appointment</button>
        </div>
      </div>
    </div>
  );

  const renderSupport = () => (
    <div className="support-screen">
      <div className="screen-header">
        <button onClick={() => setCurrentScreen('home')}>← Back</button>
        <h2>Peer Support Groups</h2>
      </div>
      <div className="support-groups">
        <div className="group-card">
          <h3>🎓 Academic Stress Support</h3>
          <p>Connect with fellow students dealing with academic pressure.</p>
          <p>👥 124 members</p>
          <button className="join-btn">Join Group</button>
        </div>
        <div className="group-card">
          <h3>💪 Anxiety Warriors</h3>
          <p>Support group for students managing anxiety and panic.</p>
          <p>👥 89 members</p>
          <button className="join-btn">Join Group</button>
        </div>
        <div className="group-card">
          <h3>🌟 Self-Care Circle</h3>
          <p>Share self-care tips and motivate each other.</p>
          <p>👥 156 members</p>
          <button className="join-btn">Join Group</button>
        </div>
      </div>
    </div>
  );

  const renderScreen = () => {
    switch (currentScreen) {
      case 'chat': return renderChat();
      case 'resources': return renderResources();
      case 'professionals': return renderProfessionals();
      case 'support': return renderSupport();
      default: return renderHome();
    }
  };

  return (
    <div className="App">
      {renderScreen()}
    </div>
  );
}

export default App;
