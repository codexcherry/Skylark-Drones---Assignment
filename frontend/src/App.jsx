import { useState } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function App() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I\'m your Monday.com Business Intelligence Agent. Ask me anything about your deals, work orders, pipeline, or business metrics.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/query`, {
        query: input,
      });

      const assistantMessage = {
        role: 'assistant',
        content: response.data.response,
        metadata: response.data.metadata,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.response?.data?.error || error.message}. Please try again.`,
        isError: true,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="app">
      <div className="chat-container">
        <div className="chat-header">
          <h1>📊 Monday.com BI Agent</h1>
          <p>Ask questions about your business data</p>
        </div>

        <div className="messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              <div className="message-content">
                {msg.content}
                {msg.metadata && (
                  <div className="metadata">
                    <small>
                      📈 {msg.metadata.dealsCount} deals • 🔧 {msg.metadata.workOrdersCount} work orders
                    </small>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="message assistant">
              <div className="message-content loading">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="input-container">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about pipeline, revenue, sectors, or any business metric..."
            disabled={loading}
            rows={2}
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()}>
            Send
          </button>
        </div>

        <div className="examples">
          <p>Try asking:</p>
          <button onClick={() => setInput("How's our pipeline looking for energy sector this quarter?")}>
            Energy sector pipeline
          </button>
          <button onClick={() => setInput("What's our total revenue from closed deals?")}>
            Total revenue
          </button>
          <button onClick={() => setInput("Show me work orders by status")}>
            Work orders status
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
