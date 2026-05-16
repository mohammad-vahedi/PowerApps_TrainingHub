import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useLearner } from '../../context/LearnerContext';
import { api } from '../../utils/api';
import { CURRICULUM } from '../../utils/curriculum';
import type { TrackKey, Module } from '../../utils/curriculum';

export default function Scenario() {
  const { currentTrack } = useLearner();
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const track = CURRICULUM[currentTrack as TrackKey];

  const startScenario = async (mod: Module) => {
    setSelectedModule(mod);
    setMessages([]);
    setLoading(true);

    try {
      await api.startSession(currentTrack, 'scenario');
      const res = await api.chat({
        mode: 'scenario',
        track: currentTrack,
        topic: mod.title,
        topicKey: mod.key,
        message: 'Present a business scenario for me to solve.',
      });
      setMessages([{ role: 'assistant', content: res.response }]);
    } catch {
      setMessages([{ role: 'assistant', content: 'Failed to connect to Ollama.' }]);
    } finally {
      setLoading(false);
    }
  };

  const sendResponse = async () => {
    if (!input.trim() || !selectedModule) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const res = await api.chat({
        mode: 'chat',
        track: currentTrack,
        topic: selectedModule.title,
        topicKey: selectedModule.key,
        message: userMsg,
        messages,
      });
      setMessages(prev => [...prev, { role: 'assistant', content: res.response }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error connecting to Ollama.' }]);
    } finally {
      setLoading(false);
    }
  };

  if (!selectedModule) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Scenario Builder — {currentTrack}</h1>
        <p className="text-slate-500 mb-6">Get a real-world business problem and propose a Power Platform solution.</p>
        <div className="space-y-3">
          {track?.modules.map((mod) => (
            <button key={mod.key} onClick={() => startScenario(mod)} className="w-full bg-white border border-slate-200 rounded-xl p-4 text-left hover:border-purple-400 hover:shadow-md transition">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 bg-slate-100 rounded-full w-7 h-7 flex items-center justify-center">{mod.number}</span>
                <span className="text-sm font-medium text-slate-700">{mod.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl">
      <button onClick={() => { setSelectedModule(null); setMessages([]); }} className="text-sm text-purple-600 hover:underline mb-4 inline-block">
        &larr; Back to modules
      </button>
      <h1 className="text-xl font-bold text-slate-800 mb-4">Scenario: {selectedModule.title}</h1>

      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-4 max-h-[60vh] overflow-y-auto">
        {messages.map((msg, i) => (
          <div key={i} className={`mb-4 ${msg.role === 'user' ? 'text-right' : ''}`}>
            {msg.role === 'user' ? (
              <div className="inline-block bg-purple-100 text-purple-800 rounded-xl px-4 py-3 text-sm max-w-[80%] text-left">
                {msg.content}
              </div>
            ) : (
              <div className="markdown-content text-sm text-slate-700">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            )}
          </div>
        ))}
        {loading && <p className="text-slate-400 text-sm animate-pulse">Thinking...</p>}
      </div>

      <div className="flex gap-2">
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendResponse(); } }}
          placeholder="Describe your solution approach..."
          rows={3}
          className="flex-1 px-4 py-3 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-400 resize-none"
          disabled={loading}
        />
        <button onClick={sendResponse} disabled={loading || !input.trim()} className="px-6 py-3 bg-purple-600 text-white rounded-xl text-sm font-medium hover:bg-purple-700 disabled:opacity-50 self-end">
          Send
        </button>
      </div>
    </div>
  );
}
