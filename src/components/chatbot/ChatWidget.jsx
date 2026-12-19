import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import {
  X, Key, Check, BookOpen,
  ChevronDown, ChevronUp, RefreshCw, Terminal, ArrowUp
} from 'lucide-react';
import { askRagChatbot } from '../../services/ragService';
import { useAuth } from '../../context/AuthContext';
import { useProgress } from '../../context/ProgressContext';

function renderInlineMarkdown(line, keyPrefix) {
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={`${keyPrefix}-${idx}`} className="font-semibold text-zinc-900 dark:text-zinc-100">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={`${keyPrefix}-${idx}`} className="px-1 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 font-mono text-[11px]">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={`${keyPrefix}-${idx}`} className="italic">{part.slice(1, -1)}</em>;
    }
    return <span key={`${keyPrefix}-${idx}`}>{part}</span>;
  });
}

function FormattedText({ text }) {
  if (!text) return null;
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        if (trimmed === '---') {
          return <hr key={idx} className="border-zinc-200 dark:border-zinc-800 my-1" />;
        }
        if (trimmed.startsWith('### ')) {
          return <div key={idx} className="font-semibold text-zinc-900 dark:text-zinc-100">{renderInlineMarkdown(trimmed.slice(4), idx)}</div>;
        }
        return <p key={idx} className="leading-relaxed">{renderInlineMarkdown(line, idx)}</p>;
      })}
    </div>
  );
}

export const ChatWidget = () => {
  const location = useLocation();
  const { user } = useAuth();
  const { completedTopics, weakTopicIds, selectedCompanyType, levels, assessmentHistory } = useProgress();

  const [isSuppressed, setIsSuppressed] = useState(() => Boolean(window.__prepAiChatSuppressed));
  const [isOpen, setIsOpen] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      isBot: true,
      text: "Hi! Ask me any question on **OS, DBMS, CN, or OOPs**, or ask **\"What should I study next?\"**. Add \"with sources\" anytime if you want textbook citations.",
      grounded: true,
      sources: []
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedSources, setExpandedSources] = useState({});
  const [expandedDetails, setExpandedDetails] = useState({});
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(() => localStorage.getItem('prep_ai_gemini_key') || '');
  const [apiKeySaved, setApiKeySaved] = useState(false);

  const messagesEndRef = useRef(null);

  const studentContext = useMemo(() => ({
    userName: user?.name || null,
    targetCompany: selectedCompanyType || user?.targetCompany || 'product',
    completedTopicIds: Object.keys(completedTopics || {}),
    weakTopicIds: Object.values(weakTopicIds || {}).flat(),
    levels,
    latestPercentage: assessmentHistory?.[0]?.percentage ?? null
  }), [user, selectedCompanyType, completedTopics, weakTopicIds, levels, assessmentHistory]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const handleToggle = (e) => {
      const { visible } = e.detail || {};
      const shouldSuppress = !visible;
      setIsSuppressed(shouldSuppress);
      if (shouldSuppress) {
        setIsOpen(false);
      }
    };
    window.addEventListener('prep-ai-toggle-chat-visibility', handleToggle);
    return () => window.removeEventListener('prep-ai-toggle-chat-visibility', handleToggle);
  }, []);

  useEffect(() => {
    if (!location.pathname.includes('/assessment')) {
      setIsSuppressed(false);
      window.__prepAiChatSuppressed = false;
    }
  }, [location.pathname]);

  const executeSend = useCallback(async (questionText, filter) => {
    const textToSend = (questionText !== undefined ? questionText : input).trim();
    if (!textToSend || isLoading) return;

    const activeFilter = filter || subjectFilter;
    const userMsgId = Date.now().toString();

    setMessages(prev => [
      ...prev,
      { id: userMsgId, text: textToSend, isBot: false }
    ]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await askRagChatbot(textToSend, activeFilter, studentContext);
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: result.text,
          details: result.details || null,
          isBot: true,
          grounded: result.grounded,
          sources: result.sources || []
        }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: 'Something went wrong while fetching your answer. Please try again.',
          isBot: true,
          grounded: false,
          sources: []
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, subjectFilter, studentContext]);

  const handleSend = (e) => {
    if (e) e.preventDefault();
    executeSend();
  };

  useEffect(() => {
    const handleOpenChatWithPrompt = (event) => {
      if (isSuppressed || window.__prepAiChatSuppressed) return;
      const { prompt, subject, autoSend } = event.detail || {};
      setIsOpen(true);
      const targetSubject = subject || subjectFilter;
      if (subject) setSubjectFilter(subject);
      if (prompt) {
        if (autoSend) {
          executeSend(prompt, targetSubject);
        } else {
          setInput(prompt);
        }
      }
    };
    window.addEventListener('prep-ai-open-chat', handleOpenChatWithPrompt);
    return () => window.removeEventListener('prep-ai-open-chat', handleOpenChatWithPrompt);
  }, [subjectFilter, isSuppressed, executeSend]);

  const handleSaveApiKey = () => {
    if (apiKeyInput.trim()) {
      localStorage.setItem('prep_ai_gemini_key', apiKeyInput.trim());
    } else {
      localStorage.removeItem('prep_ai_gemini_key');
    }
    setApiKeySaved(true);
    setTimeout(() => {
      setApiKeySaved(false);
      setShowApiKeyModal(false);
    }, 600);
  };

  const toggleSources = (msgId) => {
    setExpandedSources(prev => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  const toggleDetails = (msgId) => {
    setExpandedDetails(prev => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  const suggestionChips = [
    { label: 'What should I study next?', query: 'What should I study next?', sub: 'os' },
    { label: 'What is CPU scheduling?', query: 'What is CPU scheduling?', sub: 'os' },
    { label: 'Mutex vs Semaphore', query: 'What is the difference between a Mutex and a Binary Semaphore?', sub: 'os' },
    { label: 'ACID in DBMS', query: 'What are ACID properties in DBMS?', sub: 'dbms' },
    { label: 'TCP 3-Way Handshake', query: 'How does TCP 3-way handshake work?', sub: 'cn' }
  ];

  if (isSuppressed) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 shadow-md hover:opacity-90 transition-all active:scale-[0.98] text-xs font-medium"
          aria-label="Open PrepAI Assistant"
        >
          <Terminal className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Ask PrepAI</span>
        </button>
      )}

      {isOpen && (
        <div className="w-[92vw] sm:w-[400px] h-[520px] max-h-[82vh] bg-white dark:bg-zinc-950 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">

          {/* Header */}
          <div className="px-3.5 py-2.5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                PrepAI Assistant
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowApiKeyModal(!showApiKeyModal)}
                title="Optional: Gemini API Key"
                className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 rounded transition-colors"
              >
                <Key className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setMessages([messages[0]])}
                title="Clear chat"
                className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 rounded transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {showApiKeyModal && (
            <div className="p-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-xs space-y-1.5 animate-in slide-in-from-top-1 duration-150">
              <span className="font-medium text-zinc-800 dark:text-zinc-200 text-[11px]">Optional: Live Gemini Key</span>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Provide a Gemini API key to enable live LLM responses when offline:
              </p>
              <div className="flex gap-1.5 pt-0.5">
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={e => setApiKeyInput(e.target.value)}
                  placeholder="AIzaSy..."
                  className="flex-1 px-2.5 py-1 text-xs rounded border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-900"
                />
                <button
                  onClick={handleSaveApiKey}
                  className="px-2.5 py-1 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded text-xs font-medium"
                >
                  {apiKeySaved ? <Check className="w-3.5 h-3.5" /> : 'Save'}
                </button>
              </div>
            </div>
          )}

          {/* Scope Filters */}
          <div className="px-3 py-1.5 bg-zinc-50/50 dark:bg-zinc-900/40 border-b border-zinc-100 dark:border-zinc-850 flex items-center gap-1 text-[11px] overflow-x-auto">
            <span className="text-zinc-400 mr-1 text-[10px] font-mono uppercase">Scope:</span>
            {['all', 'os', 'dbms', 'cn', 'oops'].map(sub => (
              <button
                key={sub}
                onClick={() => setSubjectFilter(sub)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono uppercase transition-colors ${
                  subjectFilter === sub
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 text-xs">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.isBot ? 'items-start' : 'items-end'}`}>
                <div
                  className={`max-w-[90%] leading-relaxed ${
                    msg.isBot
                      ? 'text-zinc-800 dark:text-zinc-200 space-y-1.5'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-lg px-3 py-2'
                  }`}
                >
                  {msg.isBot ? <FormattedText text={msg.text} /> : <div>{msg.text}</div>}

                  {msg.isBot && msg.details && (
                    <div className="pt-1">
                      <button
                        onClick={() => toggleDetails(msg.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <span>{expandedDetails[msg.id] ? 'Hide deeper context' : 'Show deeper context'}</span>
                        {expandedDetails[msg.id] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>

                      {expandedDetails[msg.id] && (
                        <div className="mt-1.5 p-2.5 rounded-md border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          <FormattedText text={msg.details} />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* RAG Sources (only shown when RAG/sources mode was requested) */}
                {msg.isBot && msg.sources && msg.sources.length > 0 && (
                  <div className="mt-1">
                    <button
                      onClick={() => toggleSources(msg.id)}
                      className="inline-flex items-center gap-1 text-[11px] text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 font-mono py-0.5 transition-colors"
                    >
                      <BookOpen className="w-3 h-3 text-zinc-400" />
                      <span>{msg.sources.length} Verified {msg.sources.length === 1 ? 'Source' : 'Sources'}</span>
                      {expandedSources[msg.id] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>

                    {expandedSources[msg.id] && (
                      <div className="mt-1 p-2 rounded border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 space-y-1.5 text-[10px]">
                        {msg.sources.map((src, idx) => (
                          <div key={idx} className="flex flex-col gap-0.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                                [{String(src.subject || 'CS').toUpperCase()}] {src.title}
                              </span>
                              <span className="font-mono text-zinc-400">{src.confidence}%</span>
                            </div>
                            {src.section && (
                              <span className="text-zinc-500 dark:text-zinc-400">{src.section}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="text-zinc-400 text-xs font-mono flex items-center gap-1.5 py-1">
                <span className="w-1 h-1 bg-zinc-400 rounded-full animate-pulse" />
                <span>Thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestion Chips */}
          {messages.length <= 2 && (
            <div className="px-3 py-1.5 border-t border-zinc-100 dark:border-zinc-850 bg-zinc-50/50 dark:bg-zinc-900/30 flex gap-1.5 overflow-x-auto">
              {suggestionChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSubjectFilter(chip.sub);
                    setInput(chip.query);
                  }}
                  className="flex-shrink-0 px-2 py-0.5 rounded border border-zinc-200/70 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[10px] text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 transition-colors whitespace-nowrap"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          )}

          {/* Input Box */}
          <form
            onSubmit={handleSend}
            className="p-2.5 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center gap-1.5"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={`Ask on ${subjectFilter === 'all' ? 'OS, DBMS, CN, OOPs...' : subjectFilter.toUpperCase()}...`}
              className="flex-1 px-3 py-2 text-xs rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="h-8 w-8 rounded-md bg-zinc-900 dark:bg-zinc-100 disabled:opacity-30 text-white dark:text-zinc-900 flex items-center justify-center transition-opacity flex-shrink-0"
            >
              <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
