import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useLearner } from '../../context/LearnerContext';
import { api } from '../../utils/api';

export default function Consultant() {
  const { currentTrack } = useLearner();
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);

  const startSimulation = async () => {
    setStarted(true);
    setMessages([]);
    setLoading(true);

    try {
      await api.startSession(currentTrack, 'consultant-sim');
      const res = await api.chat({
        mode: 'consultant-sim',
        track: currentTrack,
        message: 'Start the client meeting. Introduce yourself and your business problem.',
      });
      setMessages([{ role: 'assistant', content: res.response }]);
    } catch {
      setMessages([{ role: 'assistant', content: 'Failed to connect to Ollama.' }]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const res = await api.chat({
        mode: 'chat',
        track: currentTrack,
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

  if (!started) {
    return (
      <div className="p-8 max-w-2xl mx-auto text-center">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">Consultant Simulation</h1>
        <p className="text-slate-500 mb-2">Practice your consulting skills in a realistic client meeting.</p>
        <p className="text-slate-400 text-sm mb-8">
          The AI will play a client with a business problem. Your job is to ask the right questions,
          understand requirements, and propose a Power Platform solution.
        </p>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-6 text-left">
          <h3 className="text-sm font-bold text-purple-700 mb-2">Tips for success:</h3>
          <ul className="text-sm text-purple-600 space-y-1 list-disc pl-5">
            <li>Ask discovery questions before proposing solutions</li>
            <li>Understand their current systems and pain points</li>
            <li>Consider budget, timeline, and user adoption</li>
            <li>Propose solutions within your student account capabilities</li>
            <li>Say "I'm done" when you've proposed your final solution</li>
          </ul>
        </div>
        <button onClick={startSimulation} className="px-8 py-4 bg-purple-600 text-white rounded-xl text-base font-medium hover:bg-purple-700">
          Start Client Meeting
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl">
      <button onClick={() => { setStarted(false); setMessages([]); }} className="text-sm text-purple-600 hover:underline mb-4 inline-block">
        &larr; End meeting
      </button>
      <h1 className="text-xl font-bold text-slate-800 mb-4">Client Meeting — {currentTrack}</h1>

      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-4 max-h-[60vh] overflow-y-auto">
        {messages.map((msg, i) => (
          <div key={i} className={`mb-4 ${msg.role === 'user' ? 'text-right' : ''}`}>
            <div className="text-xs text-slate-400 mb-1">{msg.role === 'user' ? 'You (Consultant)' : 'Client'}</div>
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
        {loading && <p className="text-slate-400 text-sm animate-pulse">Client is responding...</p>}
      </div>

      <div className="flex gap-2">
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
          placeholder="Respond to the client..."
          rows={3}
          className="flex-1 px-4 py-3 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-400 resize-none"
          disabled={loading}
        />
        <button onClick={sendMessage} disabled={loading || !input.trim()} className="px-6 py-3 bg-purple-600 text-white rounded-xl text-sm font-medium hover:bg-purple-700 disabled:opacity-50 self-end">
          Send
        </button>
      </div>
    </div>
  );
}
