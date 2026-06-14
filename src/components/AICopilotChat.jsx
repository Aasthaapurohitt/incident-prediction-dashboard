import React, { useState, useEffect, useRef } from 'react';
import { aiPresets, generateDynamicAIResponse } from '../data/mockData';
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User,
  MessageSquare
} from 'lucide-react';

export default function AICopilotChat({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([
    {
      id: "init",
      sender: "bot",
      text: "Hello! I am your AI Incident Prevention Copilot. I can analyze code changes for potential bugs, identify hotspots in your repo, or suggest refactoring priorities.",
      time: "Now"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      time: "Now"
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI thinking and typing delay
    setTimeout(() => {
      setIsTyping(false);
      const aiResponseText = generateDynamicAIResponse(textToSend);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: aiResponseText,
        time: "Now"
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend(inputText);
    }
  };

  // Helper to render bot message with basic markdown-like syntax (newlines and bullet points)
  const formatBotMessage = (text) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      // Bold items
      let content = line;
      
      // Parse markdown-style lists * or -
      if (line.trim().startsWith('*') || line.trim().startsWith('-')) {
        const itemText = line.replace(/^[\s*-]+/, '');
        return (
          <li key={index} style={{ marginLeft: '1.25rem', marginBottom: '0.25rem' }}>
            {parseBoldText(itemText)}
          </li>
        );
      }
      
      // Parse markdown headers
      if (line.trim().startsWith('###')) {
        return (
          <h5 key={index} style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff', marginTop: '0.75rem', marginBottom: '0.4rem' }}>
            {line.replace(/^###\s*/, '')}
          </h5>
        );
      }
      if (line.trim().startsWith('**') && line.trim().endsWith('**')) {
        return (
          <h5 key={index} style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
            {line.replace(/^\*\*\s*|\s*\*\*$/g, '')}
          </h5>
        );
      }

      return (
        <p key={index} style={{ marginBottom: '0.4rem' }}>
          {parseBoldText(content)}
        </p>
      );
    });
  };

  const parseBoldText = (text) => {
    // Basic bold replacement: **text** -> <strong>text</strong>
    const parts = text.split(/\*\*([^*]+)\*\*/g);
    return parts.map((part, i) => {
      // Odd indexes are wrapped in **
      if (i % 2 === 1) {
        // Check if it's code block like `payment_gateway.js`
        return <strong key={i} style={{ color: '#c084fc', fontWeight: 600 }}>{part}</strong>;
      }
      
      // Handle code tags inside normal text: `code` -> <code>code</code>
      const codeParts = part.split(/`([^`]+)`/g);
      return codeParts.map((subPart, j) => {
        if (j % 2 === 1) {
          return <code key={j} style={{ background: 'rgba(0,0,0,0.3)', padding: '0.1rem 0.25rem', borderRadius: '4px', color: '#c084fc', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>{subPart}</code>;
        }
        return subPart;
      });
    });
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <div 
        className="ai-copilot-toggle" 
        onClick={() => setIsOpen(!isOpen)}
        title="Open AI Incident Copilot Chat"
      >
        <MessageSquare size={22} />
      </div>

      {/* Slide-out Drawer */}
      <div className={`chat-drawer ${isOpen ? 'open' : ''}`}>
        {/* Chat Header */}
        <div className="chat-header">
          <div className="chat-header-title">
            <Sparkles size={18} />
            <span>Incident Prevention AI</span>
          </div>
          <button className="chat-close-btn" onClick={() => setIsOpen(false)}>
            <X size={18} />
          </button>
        </div>

        {/* Messages Feed */}
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end', width: '100%', marginBottom: '0.25rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end', marginBottom: '0.25rem', fontSize: '0.675rem', color: 'rgba(255,255,255,0.3)' }}>
                {msg.sender === 'bot' ? (
                  <>
                    <Bot size={12} style={{ color: 'hsl(var(--accent-purple))' }} />
                    <span>AI Copilot</span>
                  </>
                ) : (
                  <>
                    <span>You</span>
                    <User size={12} style={{ color: 'hsl(var(--accent-cyan))' }} />
                  </>
                )}
              </div>
              <div className={`chat-bubble ${msg.sender}`}>
                {msg.sender === 'bot' ? formatBotMessage(msg.text) : msg.text}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div style={{ alignSelf: 'flex-start', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.25rem', fontSize: '0.675rem', color: 'rgba(255,255,255,0.3)' }}>
                <Bot size={12} style={{ color: 'hsl(var(--accent-purple))' }} />
                <span>AI is typing...</span>
              </div>
              <div className="typing-dots">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Preset suggestions */}
        <div className="chat-presets">
          <span className="chat-preset-title">Ask AI Copilot</span>
          {aiPresets.map((preset, index) => (
            <button
              key={index}
              className="chat-preset-btn"
              onClick={() => handleSend(preset.question)}
              disabled={isTyping}
            >
              {preset.question}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <div className="chat-input-area">
          <input
            type="text"
            className="chat-input"
            placeholder="Type a question (e.g. 'refactor targets')"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={isTyping}
          />
          <button 
            className="chat-send-btn"
            onClick={() => handleSend(inputText)}
            disabled={isTyping || !inputText.trim()}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
