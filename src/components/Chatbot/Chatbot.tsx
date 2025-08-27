import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import './Chatbot.css';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type: 'text' | 'quick_reply';
  quickReplies?: string[];
}

interface ChatbotProps {
  onBack: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: `Hello! I'm GENIBI, your AI mental health companion. I'm here to provide support, guidance, and resources for your mental wellness journey. How are you feeling today?`,
      sender: 'bot',
      timestamp: new Date(),
      type: 'quick_reply',
      quickReplies: ['Great!', 'Okay', 'Not so good', 'Stressed', 'Anxious']
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { userProfile } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    let response = '';
    let quickReplies: string[] = [];

    // Mental health responses
    if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety')) {
      response = `I understand you're feeling anxious. Anxiety is very common among students. Here are some techniques that can help:

• Deep breathing exercises (4-7-8 technique)
• Progressive muscle relaxation
• Grounding techniques (5-4-3-2-1 method)
• Regular exercise and sleep schedule

Would you like me to guide you through a breathing exercise or provide more resources?`;
      quickReplies = ['Breathing exercise', 'More resources', 'Talk to someone'];
    } else if (lowerMessage.includes('stressed') || lowerMessage.includes('stress')) {
      response = `Stress is a normal part of student life, but it's important to manage it effectively. Here are some strategies:

• Break large tasks into smaller, manageable steps
• Use time management techniques like the Pomodoro method
• Take regular breaks and practice self-care
• Connect with friends and family for support

What's causing you the most stress right now?`;
      quickReplies = ['Academic pressure', 'Financial concerns', 'Social issues', 'Future uncertainty'];
    } else if (lowerMessage.includes('depressed') || lowerMessage.includes('sad') || lowerMessage.includes('down')) {
      response = `I'm sorry you're feeling this way. Your feelings are valid, and it's brave of you to reach out. Remember:

• You're not alone in this
• These feelings are temporary
• Professional help is available
• Small steps can make a big difference

If you're having thoughts of self-harm, please reach out to a crisis helpline immediately. Would you like me to connect you with professional support?`;
      quickReplies = ['Find professional help', 'Crisis resources', 'Self-care tips'];
    } else if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia')) {
      response = `Sleep is crucial for mental health. Here are some tips for better sleep:

• Maintain a consistent sleep schedule
• Create a relaxing bedtime routine
• Limit screen time before bed
• Keep your bedroom cool and dark
• Avoid caffeine late in the day

How many hours of sleep are you typically getting?`;
      quickReplies = ['Less than 5 hours', '5-6 hours', '6-7 hours', '7+ hours'];
    } else if (lowerMessage.includes('study') || lowerMessage.includes('exam') || lowerMessage.includes('academic')) {
      response = `Academic pressure can be overwhelming. Here are some strategies to help:

• Create a study schedule and stick to it
• Use active learning techniques
• Form study groups with classmates
• Take regular breaks to avoid burnout
• Practice self-compassion

What specific academic challenge are you facing?`;
      quickReplies = ['Time management', 'Concentration issues', 'Exam anxiety', 'Motivation'];
    } else if (lowerMessage.includes('great') || lowerMessage.includes('good') || lowerMessage.includes('fine')) {
      response = `That's wonderful to hear! It's great that you're feeling positive. Maintaining good mental health is just as important as addressing challenges. 

Here are some ways to keep feeling great:
• Practice gratitude daily
• Stay connected with loved ones
• Maintain healthy habits
• Continue learning and growing

Is there anything specific you'd like to explore or learn about today?`;
      quickReplies = ['Mental health tips', 'Stress prevention', 'Resources', 'Talk to professional'];
    } else {
      response = `Thank you for sharing that with me. I'm here to listen and support you. Mental health is important, and taking care of yourself should be a priority.

Some general wellness tips:
• Practice mindfulness and meditation
• Stay physically active
• Maintain social connections
• Seek help when needed

What would you like to explore today?`;
      quickReplies = ['Mental health resources', 'Coping strategies', 'Professional help', 'Peer support'];
    }

    return {
      id: Date.now().toString(),
      content: response,
      sender: 'bot',
      timestamp: new Date(),
      type: 'quick_reply',
      quickReplies
    };
  };

  const handleSendMessage = (messageContent?: string) => {
    const content = messageContent || inputMessage.trim();
    if (!content) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(content);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <button onClick={onBack} className="back-button">
          ← Back
        </button>
        <div className="chatbot-info">
          <h2>🧠 GENIBI AI</h2>
          <span className="status">Online • Mental Health Support</span>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-content">
              <p>{message.content}</p>
              {message.quickReplies && (
                <div className="quick-replies">
                  {message.quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="quick-reply-button"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="message-time">
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message bot">
            <div className="message-content typing">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chatbot-input">
        <div className="input-container">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            rows={1}
            disabled={isTyping}
          />
          <button 
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim() || isTyping}
            className="send-button"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
        <div className="input-footer">
          <p>GENIBI AI provides mental health support. For emergencies, contact local crisis services.</p>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
