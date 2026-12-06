import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Bot, Send, Sparkles, X } from 'lucide-react';
import { CHAT_SUGGESTIONS, generateLocalPortfolioReply } from '../data/portfolioData';

export default function AIAssistant({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! I am Nivedita’s AI Portfolio Assistant. Ask me about her MCA/BCA education, verified skills, projects (SecureHeal-AI, Athlete Performance Portal, EquiLens RAG, VIT Bus Tracker), resume, or contact options.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiMode, setApiMode] = useState('checking'); // 'checking' | 'gemini' | 'fallback'
  const [errorMsg, setErrorMsg] = useState(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const sendQuestion = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const nextMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-6),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Backend chat endpoint is not active in static preview.');
      }

      const data = await response.json();

      if (response.ok && data.configured && data.reply) {
        setApiMode('gemini');
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      } else if (data && data.configured === false) {
        setApiMode('fallback');
        const fallbackReply = generateLocalPortfolioReply(trimmed);
        setMessages((prev) => [...prev, { role: 'assistant', content: fallbackReply }]);
      } else {
        throw new Error(data?.error || 'AI service returned an error.');
      }
    } catch (err) {
      setApiMode('fallback');
      setErrorMsg(
        'Gemini backend is unconfigured or unreachable — answering from verified local portfolio data instead.'
      );
      const fallbackReply = generateLocalPortfolioReply(trimmed);
      setMessages((prev) => [...prev, { role: 'assistant', content: fallbackReply }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="ai-launcher-btn"
          onClick={onToggle}
          aria-label="Open AI Portfolio Assistant"
        >
          <Bot size={22} />
          <span>AI Assistant</span>
        </button>
      )}

      {isOpen && (
        <aside
          className="ai-chat-drawer"
          role="dialog"
          aria-label="AI Portfolio Assistant"
        >
          <div className="ai-chat-header">
            <div className="ai-chat-title-group">
              <div className="ai-chat-avatar">
                <Bot size={20} />
              </div>
              <div>
                <div className="ai-chat-title">AI Portfolio Assistant</div>
                <div className="ai-chat-status">
                  {apiMode === 'gemini'
                    ? 'Connected • Gemini API'
                    : apiMode === 'fallback'
                    ? 'Knowledge-Base Mode (Set GEMINI_API_KEY for live LLM)'
                    : 'Ready • Verified Portfolio Context'}
                </div>
              </div>
            </div>
            <button
              type="button"
              className="icon-btn ai-close-btn"
              onClick={onToggle}
              aria-label="Close AI Portfolio Assistant"
            >
              <X size={18} />
            </button>
          </div>

          {apiMode === 'fallback' && (
            <div className="ai-mode-banner">
              <AlertTriangle size={14} />
              <span>
                {errorMsg ||
                  'Gemini API key not configured on server. Using verified portfolio knowledge base.'}
              </span>
            </div>
          )}

          <div className="ai-chat-messages">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`ai-message ${msg.role === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}`}
              >
                {msg.content}
              </div>
            ))}

            {isLoading && (
              <div className="ai-message ai-msg-bot ai-typing-bubble" aria-label="Assistant typing">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="ai-suggestions">
            {CHAT_SUGGESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                className="ai-suggestion-chip"
                onClick={() => sendQuestion(q)}
                disabled={isLoading}
              >
                <Sparkles size={12} />
                <span>{q}</span>
              </button>
            ))}
          </div>

          <form className="ai-chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="ai-chat-input"
              placeholder="Ask about projects, skills, education..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="ai-send-btn"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
