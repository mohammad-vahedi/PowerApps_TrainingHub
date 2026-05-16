import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useLearner } from '../../context/LearnerContext';
import { api } from '../../utils/api';
import { CURRICULUM } from '../../utils/curriculum';
import type { TrackKey, Module } from '../../utils/curriculum';

interface QuizQuestion {
  question: string;
  type: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  relatedConcepts: string[];
}

export default function Quiz() {
  const { mastery, currentTrack, refreshData } = useLearner();
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<{ isCorrect: boolean; score: number; feedback: string; followUpTip: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);

  const track = CURRICULUM[currentTrack as TrackKey];
  const trackMastery = mastery?.[currentTrack] || {};

  const generateQuestion = async (mod: Module) => {
    setSelectedModule(mod);
    setSelectedAnswer(null);
    setEvaluation(null);
    setLoading(true);

    try {
      if (questionCount === 0) await api.startSession(currentTrack, 'quiz');
      const res = await api.chat({
        mode: 'quiz',
        track: currentTrack,
        topic: mod.title,
        topicKey: mod.key,
        message: 'Generate a quiz question.',
      });

      try {
        const jsonMatch = res.response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          setQuestion(JSON.parse(jsonMatch[0]));
        } else {
          setQuestion({ question: res.response, type: 'scenario', options: [], correctAnswer: '', explanation: '', relatedConcepts: [] });
        }
      } catch {
        setQuestion({ question: res.response, type: 'scenario', options: [], correctAnswer: '', explanation: '', relatedConcepts: [] });
      }
    } catch {
      setQuestion({ question: 'Failed to connect to Ollama.', type: 'error', options: [], correctAnswer: '', explanation: '', relatedConcepts: [] });
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!selectedAnswer || !question || !selectedModule) return;
    setLoading(true);

    try {
      const res = await api.evaluate({
        track: currentTrack,
        topic: selectedModule.title,
        topicKey: selectedModule.key,
        question: question.question,
        answer: selectedAnswer,
        correctAnswer: question.correctAnswer + ': ' + question.explanation,
      });
      setEvaluation(res);
      setQuestionCount(c => c + 1);
      await refreshData();
    } catch {
      setEvaluation({ isCorrect: false, score: 0, feedback: 'Error evaluating answer.', followUpTip: '' });
    } finally {
      setLoading(false);
    }
  };

  if (!selectedModule) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Quiz — {currentTrack}</h1>
        <p className="text-slate-500 mb-6">Select a module to test yourself. Difficulty adapts to your level.</p>
        <div className="space-y-3">
          {track?.modules.map((mod) => {
            const modData = trackMastery[mod.key];
            const completed = (modData?.completedSubtopics || []).length;
            const total = modData?.totalSubtopics || 0;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

            return (
              <button
                key={mod.key}
                onClick={() => generateQuestion(mod)}
                className="w-full bg-white border border-slate-200 rounded-xl p-4 text-left hover:border-purple-400 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 rounded-full w-7 h-7 flex items-center justify-center">
                      {mod.number}
                    </span>
                    <span className="text-sm font-medium text-slate-700">{mod.title}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-16 bg-slate-200 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-purple-500" style={{ width: `${modData?.confidence || 0}%` }} />
                    </div>
                    <span className="text-xs text-slate-400 w-8 text-right">{modData?.confidence || 0}%</span>
                  </div>
                </div>
                {pct > 0 && (
                  <p className="text-xs text-slate-400 mt-1 ml-10">
                    {modData?.questionsAttempted || 0} questions attempted &middot; {completed}/{total} learned
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl">
      <button onClick={() => { setSelectedModule(null); setQuestion(null); setQuestionCount(0); }} className="text-sm text-purple-600 hover:underline mb-4 inline-block">
        &larr; Back to modules
      </button>

      <h1 className="text-xl font-bold text-slate-800 mb-4">
        Quiz: Module {selectedModule.number} — {selectedModule.title}
      </h1>

      {loading && !question && (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <p className="text-slate-400 animate-pulse">Generating question...</p>
        </div>
      )}

      {question && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-purple-600 uppercase">{question.type}</span>
            <span className="text-xs text-slate-400">Q#{questionCount + 1}</span>
          </div>

          <div className="markdown-content text-sm text-slate-700 mb-6">
            <ReactMarkdown>{question.question}</ReactMarkdown>
          </div>

          {question.options.length > 0 && (
            <div className="space-y-2 mb-6">
              {question.options.map((opt, i) => {
                const letter = opt.charAt(0);
                const isSelected = selectedAnswer === letter;
                return (
                  <button
                    key={i}
                    onClick={() => !evaluation && setSelectedAnswer(letter)}
                    disabled={!!evaluation}
                    className={`w-full text-left p-3 rounded-lg border text-sm transition ${
                      isSelected
                        ? evaluation
                          ? evaluation.isCorrect ? 'border-green-400 bg-green-50' : 'border-red-400 bg-red-50'
                          : 'border-purple-400 bg-purple-50'
                        : 'border-slate-200 hover:border-slate-300'
                    } ${evaluation ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {question.options.length === 0 && !evaluation && (
            <div className="mb-4">
              <textarea
                value={selectedAnswer || ''}
                onChange={e => setSelectedAnswer(e.target.value)}
                placeholder="Type your answer..."
                rows={4}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>
          )}

          {!evaluation && (
            <button
              onClick={submitAnswer}
              disabled={!selectedAnswer || loading}
              className="w-full py-3 bg-purple-600 text-white rounded-xl text-sm font-medium hover:bg-purple-700 disabled:opacity-50"
            >
              {loading ? 'Evaluating...' : 'Submit Answer'}
            </button>
          )}

          {evaluation && (
            <div className={`mt-4 p-4 rounded-xl ${evaluation.isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-bold text-sm mb-2 ${evaluation.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                {evaluation.isCorrect ? 'Correct!' : 'Not quite right'}
              </p>
              <p className="text-sm text-slate-600 mb-3">{evaluation.feedback}</p>
              {evaluation.followUpTip && (
                <p className="text-xs text-slate-500 italic">Tip: {evaluation.followUpTip}</p>
              )}
              <button
                onClick={() => generateQuestion(selectedModule!)}
                className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700"
              >
                Next Question
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
