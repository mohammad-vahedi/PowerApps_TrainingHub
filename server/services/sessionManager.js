const memory = require('./memoryManager');

let activeSession = null;

function startSession(track, mode) {
  activeSession = {
    date: new Date().toISOString().split('T')[0],
    startTime: Date.now(),
    track,
    mode,
    topicsCovered: [],
    questionsAttempted: 0,
    questionsCorrect: 0,
    keyMistakes: [],
    keyInsights: [],
    aiSummary: '',
  };
  return activeSession;
}

function addTopicToSession(topicKey) {
  if (activeSession && !activeSession.topicsCovered.includes(topicKey)) {
    activeSession.topicsCovered.push(topicKey);
  }
}

function recordAnswer(isCorrect, mistake, insight) {
  if (!activeSession) return;
  activeSession.questionsAttempted++;
  if (isCorrect) activeSession.questionsCorrect++;
  if (mistake) activeSession.keyMistakes.push(mistake);
  if (insight) activeSession.keyInsights.push(insight);
}

function endSession(aiSummary) {
  if (!activeSession) return null;

  const duration = Math.round((Date.now() - activeSession.startTime) / 60000);
  const score = activeSession.questionsAttempted > 0
    ? Math.round((activeSession.questionsCorrect / activeSession.questionsAttempted) * 100)
    : 0;

  const sessionData = {
    date: activeSession.date,
    duration,
    track: activeSession.track,
    mode: activeSession.mode,
    topicsCovered: activeSession.topicsCovered,
    score,
    keyMistakes: activeSession.keyMistakes.slice(0, 5),
    keyInsights: activeSession.keyInsights.slice(0, 5),
    aiSummary: aiSummary || '',
  };

  const saved = memory.addSession(sessionData);

  const profile = memory.getLearnerProfile();
  memory.updateLearnerProfile({
    totalSessions: profile.totalSessions + 1,
    totalStudyMinutes: profile.totalStudyMinutes + duration,
    lastSessionDate: activeSession.date,
    lastSessionSummary: aiSummary || `${activeSession.mode} session on ${activeSession.topicsCovered.join(', ')}`,
  });

  activeSession = null;
  return saved;
}

function getActiveSession() {
  return activeSession;
}

module.exports = { startSession, addTopicToSession, recordAnswer, endSession, getActiveSession };
