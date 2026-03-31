import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

export default function Chatbot({ inPatientContext = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    if (isOpen) setShowToast(false);
  }, [isOpen]);


  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const initialGreeting = inPatientContext 
    ? `${getGreeting()}! Welcome to your MedCore AI Health Tracker. I can help report symptoms, side effects, or check medications.`
    : `${getGreeting()}! Welcome to the MedCore AI Copilot. I am your advanced clinical assistant for doctors. How can I help you today?`;

  const [messages, setMessages] = useState([
    { id: 1, text: initialGreeting, sender: "bot" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('http://localhost:8000/api/v1/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.text, is_patient: inPatientContext })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { id: Date.now()+1, text: data.reply, sender: "bot" }]);
    } catch(e) {
      setMessages(prev => [...prev, { id: Date.now()+1, text: "Connection error to the backend AI module.", sender: "bot" }]);
    }
    setIsTyping(false);
  };

  return (
    <>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--primary)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 10px 15px -3px rgba(82, 0, 255, 0.4)',
          zIndex: 1000,
          transition: 'transform 0.2s',
          transform: isOpen ? 'scale(0.9)' : 'scale(1)'
        }}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </div>

      {!isOpen && showToast && (
        <div 
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed', bottom: '95px', right: '24px',
            background: 'var(--primary)', color: 'white',
            padding: '1rem', borderRadius: '1rem 1rem 0 1rem',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.2)',
            cursor: 'pointer', zIndex: 999,
            maxWidth: '240px', fontSize: '0.9rem', lineHeight: 1.4,
            animation: 'slideInRight 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }}
        >
          {initialGreeting}
          <div onClick={(e) => { e.stopPropagation(); setShowToast(false); }} style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'white', color: '#1e293b', borderRadius: '50%', padding: '2px', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}><X size={12}/></div>
        </div>
      )}

      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          right: '24px',
          width: '380px',
          height: '550px',
          background: 'var(--bg-card)',
          borderRadius: '1rem',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid var(--border-color)',
          overflow: 'hidden'
        }}>
          <div style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontWeight: 700,
            fontSize: '1.1rem'
          }}>
            <Bot size={24} /> AI Copilot for Doctors
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '4px' }}>
              <span style={{ width: 8, height: 8, background: '#4ade80', borderRadius: '50%', display: 'inline-block' }}></span>
              <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>Online</span>
            </div>
          </div>

          <div style={{
            flex: 1,
            padding: '1rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            background: 'var(--bg-main)'
          }}>
            {messages.map(msg => (
              <div key={msg.id} style={{
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start',
                flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
              }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: msg.sender === 'user' ? 'var(--primary-light)' : 'var(--bg-card)',
                  color: msg.sender === 'user' ? 'var(--primary)' : 'var(--text-main)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid var(--border-color)',
                  flexShrink: 0
                }}>
                  {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div style={{
                  background: msg.sender === 'user' ? 'var(--primary)' : 'var(--bg-card)',
                  color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                  padding: '0.75rem 1rem',
                  borderRadius: msg.sender === 'user' ? '1rem 0.25rem 1rem 1rem' : '0.25rem 1rem 1rem 1rem',
                  fontSize: '0.95rem',
                  maxWidth: '75%',
                  lineHeight: 1.5,
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                 <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-card)', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
                  <Bot size={16} />
                </div>
                <div style={{ background: 'var(--bg-card)', padding: '0.75rem 1rem', borderRadius: '0.25rem 1rem 1rem 1rem', border: '1px solid var(--border-color)', display: 'flex', gap: '4px', alignItems: 'center' }}>
                  <span className="dot-typing" style={{ width: 6, height: 6, background: 'var(--text-muted)', borderRadius: '50%' }}></span>
                  <span className="dot-typing" style={{ width: 6, height: 6, background: 'var(--text-muted)', borderRadius: '50%', animationDelay: '0.2s' }}></span>
                  <span className="dot-typing" style={{ width: 6, height: 6, background: 'var(--text-muted)', borderRadius: '50%', animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: '1rem', background: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              style={{
                flex: 1, padding: '0.75rem 1rem', borderRadius: '2rem', border: '1px solid var(--border-color)',
                outline: 'none', background: 'var(--bg-input)', color: 'var(--text-main)', fontSize: '0.95rem'
              }}
            />
            <button 
              onClick={handleSend}
              style={{
                width: '42px', height: '42px', borderRadius: '50%', background: 'var(--primary)', color: 'white',
                border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0
              }}
            >
              <Send size={18} style={{ marginLeft: '-2px' }} />
            </button>
          </div>
        </div>
      )}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(100px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .dot-typing { animation: bounce 1s infinite; }
      `}</style>
    </>
  );
}
