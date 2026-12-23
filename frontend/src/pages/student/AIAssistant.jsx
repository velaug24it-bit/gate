import { useState, useRef, useEffect } from 'react';
import { aiService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { Bot, Send, User, Sparkles, RotateCcw } from 'lucide-react';
import MarkdownContent from '../../components/common/MarkdownContent';

const suggestedPrompts = [
  "Explain SQL JOIN in simple terms with an example.",
  "What is the difference between B-Tree and B+ Tree?",
  "How to calculate the number of subnets in CIDR notation?",
  "Explain Belady's Anomaly with an example.",
  "Give me 3 practice questions on Dijkstra's Algorithm."
];

const AIAssistant = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hello ${user?.name?.split(' ')[0] || 'there'}! 👋 I am **GATEPrep AI**, your personal GATE CSE study mentor.

I can help you:
- 💡 Explain complex concepts simply
- 📝 Generate practice questions and hints
- 🔍 Break down difficult formulas and theorems
- 🚀 Provide preparation tips and revision strategies

Ask me any GATE CSE question or pick a suggested topic below!`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg = { id: Date.now().toString(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await aiService.chat(text);
      const botResponse = res.data?.data?.response || 'I am ready to help you with your GATE CSE preparation!';
      setMessages(prev => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', text: botResponse }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: '⚠️ An error occurred while communicating with GATEPrep AI. Please try again in a moment.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container h-[calc(100vh-6rem)] flex flex-col animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-surface-200 dark:border-surface-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
              GATEPrep AI <span className="badge bg-indigo-500/10 text-indigo-500 text-[10px]">Beta</span>
            </h1>
            <p className="text-xs text-surface-500">Your AI-powered 24/7 GATE CSE learning assistant</p>
          </div>
        </div>
        <button
          onClick={() => setMessages([messages[0]])}
          className="btn-secondary btn-sm"
          title="Reset chat"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-xs ${
                m.role === 'user' ? 'bg-primary-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'
              }`}
            >
              {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div
              className={`max-w-2xl p-4 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-primary-600 text-white rounded-tr-none'
                  : 'bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 text-surface-800 dark:text-surface-100 rounded-tl-none shadow-sm'
              }`}
            >
              {m.role === 'user' ? (
                <div className="whitespace-pre-wrap font-sans">{m.text}</div>
              ) : (
                <MarkdownContent content={m.text} />
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white flex-shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="card p-4 rounded-2xl rounded-tl-none">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts */}
      {messages.length === 1 && (
        <div className="py-2">
          <p className="text-xs text-surface-400 font-medium mb-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Suggested topics:
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                className="text-xs bg-surface-100 dark:bg-surface-800/60 hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300 px-3 py-1.5 rounded-full border border-surface-200 dark:border-surface-700 transition-all text-left"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="pt-2"
      >
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask GATEPrep AI about any GATE CSE subject, question, or concept..."
            className="input pr-12 py-3.5 shadow-sm"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 p-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-40 text-white rounded-lg transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default AIAssistant;
