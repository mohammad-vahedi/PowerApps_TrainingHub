import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useLearner } from '../../context/LearnerContext';
import { api } from '../../utils/api';
import { CURRICULUM } from '../../utils/curriculum';
import type { TrackKey, Module } from '../../utils/curriculum';

interface Challenge {
  title: string;
  description: string;
  brokenCode: string;
  language: string;
  hints: string[];
  solution: string;
  explanation: string;
}

export default function CodeChallenge() {
  const { currentTrack } = useLearner();
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [userCode, setUserCode] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  const track = CURRICULUM[currentTrack as TrackKey];

  const generateChallenge = async (mod: Module) => {
    setSelectedModule(mod);
    setChallenge(null);
    setUserCode('');
    setShowHints(false);
    setShowSolution(false);
    setFeedback('');
    setLoading(true);

    try {
      await api.startSession(currentTrack, 'code-challenge');
      const res = await api.chat({
        mode: 'code-challenge',
        track: currentTrack,
        topic: mod.title,
        topicKey: mod.key,
        message: 'Generate a code challenge.',
      });

      try {
        const jsonMatch = res.response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          setChallenge(parsed);
          setUserCode(parsed.brokenCode || '');
        } else {
          setFeedback(res.response);
        }
      } catch {
        setFeedback(res.response);
      }
    } catch {
      setFeedback('Failed to connect to Ollama.');
    } finally {
      setLoading(false);
    }
  };

  const submitFix = async () => {
    if (!userCode.trim() || !challenge || !selectedModule) return;
    setLoading(true);

    try {
      const res = await api.chat({
        mode: 'chat',
        track: currentTrack,
        topic: selectedModule.title,
        topicKey: selectedModule.key,
        message: `I was given this broken code:\n\`\`\`\n${challenge.brokenCode}\n\`\`\`\n\nMy fix:\n\`\`\`\n${userCode}\n\`\`\`\n\nThe correct solution is:\n\`\`\`\n${challenge.solution}\n\`\`\`\n\nEvaluate my fix. Was I correct? What did I miss?`,
        messages: [],
      });
      setFeedback(res.response);
    } catch {
      setFeedback('Error evaluating your code.');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedModule) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Code Challenge — {currentTrack}</h1>
        <p className="text-slate-500 mb-6">Fix broken code: Power Fx, JavaScript, or JSON.</p>
        <div className="space-y-3">
          {track?.modules.map((mod) => (
            <button key={mod.key} onClick={() => generateChallenge(mod)} className="w-full bg-white border border-slate-200 rounded-xl p-4 text-left hover:border-purple-400 hover:shadow-md transition">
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
      <button onClick={() => { setSelectedModule(null); setChallenge(null); }} className="text-sm text-purple-600 hover:underline mb-4 inline-block">
        &larr; Back to modules
      </button>

      {loading && !challenge && (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <p className="text-slate-400 animate-pulse">Generating challenge...</p>
        </div>
      )}

      {challenge && (
        <>
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-slate-800">{challenge.title}</h2>
              <span className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-500">{challenge.language}</span>
            </div>
            <p className="text-sm text-slate-600 mb-4">{challenge.description}</p>

            <label className="text-xs font-medium text-slate-500 uppercase mb-1 block">Fix the code below:</label>
            <textarea
              value={userCode}
              onChange={e => setUserCode(e.target.value)}
              rows={12}
              className="w-full px-4 py-3 bg-slate-900 text-green-400 font-mono text-sm rounded-xl outline-none focus:ring-2 focus:ring-purple-400 resize-none"
              disabled={loading}
            />

            <div className="flex gap-2 mt-4">
              <button onClick={submitFix} disabled={loading} className="px-6 py-3 bg-purple-600 text-white rounded-xl text-sm font-medium hover:bg-purple-700 disabled:opacity-50">
                {loading ? 'Checking...' : 'Submit Fix'}
              </button>
              <button onClick={() => setShowHints(!showHints)} className="px-4 py-3 border border-slate-300 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
                {showHints ? 'Hide Hints' : 'Show Hints'}
              </button>
              <button onClick={() => setShowSolution(!showSolution)} className="px-4 py-3 border border-amber-300 rounded-xl text-sm text-amber-600 hover:bg-amber-50">
                {showSolution ? 'Hide Solution' : 'Show Solution'}
              </button>
            </div>
          </div>

          {showHints && challenge.hints.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
              <p className="text-sm font-medium text-blue-700 mb-2">Hints:</p>
              <ul className="text-sm text-blue-600 list-disc pl-5">
                {challenge.hints.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          )}

          {showSolution && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
              <p className="text-sm font-medium text-amber-700 mb-2">Solution:</p>
              <pre className="bg-slate-900 text-green-400 p-4 rounded-xl text-sm font-mono overflow-x-auto">{challenge.solution}</pre>
              <p className="text-sm text-slate-600 mt-3">{challenge.explanation}</p>
            </div>
          )}

          {feedback && (
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-sm font-bold text-slate-700 mb-2">Feedback</h3>
              <div className="markdown-content text-sm text-slate-600">
                <ReactMarkdown>{feedback}</ReactMarkdown>
              </div>
              <button onClick={() => generateChallenge(selectedModule!)} className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700">
                Next Challenge
              </button>
            </div>
          )}
        </>
      )}

      {!challenge && feedback && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="markdown-content text-sm text-slate-600">
            <ReactMarkdown>{feedback}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
