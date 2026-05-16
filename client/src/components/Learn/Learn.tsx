import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useLearner } from '../../context/LearnerContext';
import { api } from '../../utils/api';
import { CURRICULUM, getModuleSubtopics } from '../../utils/curriculum';
import type { TrackKey, Module } from '../../utils/curriculum';

export default function Learn() {
  const { mastery, currentTrack, refreshData } = useLearner();
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);

  const track = CURRICULUM[currentTrack as TrackKey];
  const trackMastery = mastery?.[currentTrack] || {};

  const subtopics = selectedModule ? getModuleSubtopics(currentTrack as TrackKey, selectedModule.key) : [];
  const currentSubtopic = subtopics[currentStep];
  const moduleMastery = selectedModule ? trackMastery[selectedModule.key] : null;
  const completedSet = new Set(moduleMastery?.completedSubtopics || []);

  const loadLesson = async (module: Module, stepIndex: number) => {
    const subs = getModuleSubtopics(currentTrack as TrackKey, module.key);
    const sub = subs[stepIndex];
    if (!sub) return;

    setLoading(true);
    setContent('');

    try {
      if (!sessionStarted) {
        await api.startSession(currentTrack, 'learn');
        setSessionStarted(true);
      }

      let accumulated = '';
      await api.chatStream(
        {
          mode: 'learn',
          track: currentTrack,
          topic: `${module.title} — ${sub.label}`,
          topicKey: module.key,
          message: `Teach me about: ${sub.label}. This is part of the module "${module.title}" in the ${currentTrack} certification. Give a focused lesson on this specific subtopic with examples and key points to remember.`,
        },
        (token) => {
          accumulated += token;
          setContent(accumulated);
        },
      );
    } catch {
      setContent('Failed to connect to Ollama. Make sure it is running.');
    } finally {
      setLoading(false);
    }
  };

  const enterModule = (module: Module) => {
    const subs = getModuleSubtopics(currentTrack as TrackKey, module.key);
    const completed = new Set(trackMastery[module.key]?.completedSubtopics || []);
    const firstIncomplete = subs.findIndex(s => !completed.has(s.key));
    const step = firstIncomplete >= 0 ? firstIncomplete : 0;

    setSelectedModule(module);
    setCurrentStep(step);
    loadLesson(module, step);
  };

  const goToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
    loadLesson(selectedModule!, stepIndex);
  };

  const markCompleteAndNext = async () => {
    if (!selectedModule || !currentSubtopic) return;

    await api.completeSubtopic(currentTrack, selectedModule.key, currentSubtopic.key);
    await refreshData();

    if (currentStep < subtopics.length - 1) {
      goToStep(currentStep + 1);
    }
  };

  if (!selectedModule) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Learn — {currentTrack}</h1>
        <p className="text-slate-500 mb-6">Work through each module step by step. Your progress is saved automatically.</p>
        <div className="space-y-3">
          {track?.modules.map((mod) => {
            const modMastery = trackMastery[mod.key];
            const completed = (modMastery?.completedSubtopics || []).length;
            const total = modMastery?.totalSubtopics || getModuleSubtopics(currentTrack as TrackKey, mod.key).length;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

            return (
              <button
                key={mod.key}
                onClick={() => enterModule(mod)}
                className="w-full bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-purple-400 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 rounded-full w-7 h-7 flex items-center justify-center">
                      {mod.number}
                    </span>
                    <span className="font-medium text-slate-700">{mod.title}</span>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    pct === 100 ? 'bg-green-100 text-green-700'
                      : pct > 0 ? 'bg-amber-100 text-amber-700'
                        : 'bg-slate-100 text-slate-500'
                  }`}>
                    {pct === 100 ? 'Complete' : pct > 0 ? `${pct}%` : 'Not started'}
                  </span>
                </div>
                <div className="ml-10">
                  <div className="w-full bg-slate-200 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all ${pct === 100 ? 'bg-green-500' : 'bg-purple-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5">{completed}/{total} subtopics</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const completedCount = completedSet.has(currentSubtopic?.key) ? completedSet.size : completedSet.size;
  const totalCount = subtopics.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);
  const isCurrentCompleted = currentSubtopic && completedSet.has(currentSubtopic.key);
  const isLastStep = currentStep === subtopics.length - 1;

  return (
    <div className="p-8 max-w-4xl">
      <button
        onClick={() => { setSelectedModule(null); setContent(''); setSessionStarted(false); }}
        className="text-sm text-purple-600 hover:underline mb-4 inline-block"
      >
        &larr; Back to modules
      </button>

      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-800 mb-1">
          Module {selectedModule.number}: {selectedModule.title}
        </h1>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex-1 bg-slate-200 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-purple-500 transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">{completedCount}/{totalCount}</span>
        </div>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {subtopics.map((sub, i) => {
          const done = completedSet.has(sub.key);
          const isCurrent = i === currentStep;
          return (
            <button
              key={sub.key}
              onClick={() => goToStep(i)}
              className={`w-8 h-8 rounded-full text-xs font-medium transition ${
                isCurrent
                  ? 'bg-purple-600 text-white ring-2 ring-purple-300'
                  : done
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
              }`}
              title={sub.label}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-4">
        <h2 className="text-sm font-bold text-purple-600 uppercase tracking-wider mb-4">
          {currentSubtopic?.label}
        </h2>
        {content ? (
          <div className="markdown-content text-sm text-slate-700">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        ) : loading ? (
          <div className="flex items-center gap-2 text-sm text-slate-400 py-8 justify-center">
            <span className="animate-pulse">Loading lesson...</span>
          </div>
        ) : null}
      </div>

      {!loading && content && (
        <div className="flex justify-between items-center">
          <button
            onClick={() => goToStep(currentStep - 1)}
            disabled={currentStep === 0}
            className="px-5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <div className="flex gap-2">
            {!isCurrentCompleted && (
              <button
                onClick={markCompleteAndNext}
                className="px-5 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-medium hover:bg-purple-700"
              >
                {isLastStep ? 'Complete Module' : 'Complete & Next'}
              </button>
            )}
            {isCurrentCompleted && !isLastStep && (
              <button
                onClick={() => goToStep(currentStep + 1)}
                className="px-5 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-medium hover:bg-purple-700"
              >
                Next
              </button>
            )}
            {isCurrentCompleted && isLastStep && (
              <span className="px-5 py-2.5 bg-green-100 text-green-700 rounded-xl text-sm font-medium">
                Module Complete
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
