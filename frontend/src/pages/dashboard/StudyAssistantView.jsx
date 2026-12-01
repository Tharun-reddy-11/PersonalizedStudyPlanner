import React, { useState, useEffect, useRef } from 'react';
import { assistantApi } from '../../services/api';
import { MessageSquare, Send, Sparkles, BookOpen, Bot, User } from 'lucide-react';

export default function StudyAssistantView() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hello! I am your Learnova AI Study Assistant. Ask me questions about your course syllabus, difficult concepts, or previous quiz mistakes, and I will explain them using grounded academic course materials.',
      sources: [],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);

    setLoading(true);
    try {
      const res = await assistantApi.sendMessage(userMsg);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res.answer || 'I have analyzed your query against the course material.',
          sources: res.sources || [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Unable to reach the study assistant service right now. Please verify backend connections.',
          sources: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '880px', margin: '0 auto', height: 'calc(100vh - 140px)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '1.2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>AI Study Assistant</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Context-aware AI tutor grounded in your enrolled courses, syllabus topics, and weak areas
        </p>
      </div>

      <div className="panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', margin: 0, padding: 0, overflow: 'hidden' }}>
        {/* Messages Stream */}
        <div style={{ flex: 1, padding: '1.8rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
              }}
            >
              {m.role === 'assistant' && (
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--primary-soft)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Bot size={20} />
                </div>
              )}

              <div
                style={{
                  background: m.role === 'user' ? 'var(--primary)' : 'var(--bg-cream)',
                  color: m.role === 'user' ? '#ffffff' : 'var(--text-primary)',
                  padding: '12px 18px',
                  borderRadius: '16px',
                  borderTopLeftRadius: m.role === 'assistant' ? '4px' : '16px',
                  borderTopRightRadius: m.role === 'user' ? '4px' : '16px',
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                }}
              >
                <div style={{ whiteSpace: 'pre-wrap' }}>{m.content}</div>

                {m.sources && m.sources.length > 0 && (
                  <div
                    style={{
                      marginTop: '0.8rem',
                      paddingTop: '0.5rem',
                      borderTop: '1px solid rgba(0,0,0,0.08)',
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <strong>Sources:</strong> {m.sources.join(', ')}
                  </div>
                )}
              </div>

              {m.role === 'user' && (
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--accent-cyan)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <User size={18} />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <Bot size={20} color="var(--primary)" />
              <span>Learnova AI is retrieving course references and formulating answer...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSend}
          style={{
            padding: '1.2rem 1.6rem',
            borderTop: '1.5px solid var(--border-light)',
            display: 'flex',
            gap: '10px',
            background: '#ffffff',
          }}
        >
          <input
            type="text"
            className="form-input"
            placeholder="Ask about syllabus topics, e.g. 'Explain BFS vs DFS in simple terms'..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            className="btn-primary"
            style={{ padding: '0 22px', flexShrink: 0 }}
            disabled={loading || !input.trim()}
          >
            <Send size={17} />
          </button>
        </form>
      </div>
    </div>
  );
}
