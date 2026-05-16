const express = require('express');
const router = express.Router();
const memory = require('../services/memoryManager');

router.get('/readiness', (req, res) => {
  const mastery = memory.getTopicMastery();
  const result = {};

  for (const [track, topics] of Object.entries(mastery)) {
    const topicEntries = Object.values(topics);
    const totalTopics = topicEntries.length;
    const avgConfidence = totalTopics > 0
      ? Math.round(topicEntries.reduce((sum, t) => sum + t.confidence, 0) / totalTopics)
      : 0;
    const mastered = topicEntries.filter(t => t.status === 'mastered').length;
    const inProgress = topicEntries.filter(t => t.status === 'in-progress').length;
    const notStarted = topicEntries.filter(t => t.status === 'not-started').length;

    const weakTopics = topicEntries
      .filter(t => t.status === 'in-progress' && t.confidence < 50)
      .map(t => t.label);

    result[track] = { avgConfidence, mastered, inProgress, notStarted, totalTopics, weakTopics };
  }

  res.json(result);
});

router.get('/stats', (req, res) => {
  const profile = memory.getLearnerProfile();
  const sessions = memory.getSessions();
  const mastery = memory.getTopicMastery();
  const reviewQueue = memory.getReviewQueue();

  const last7Days = sessions.filter(s => {
    const d = new Date(s.date);
    return (Date.now() - d.getTime()) < 7 * 24 * 60 * 60 * 1000;
  });

  const streak = calculateStreak(sessions);

  res.json({
    totalSessions: profile.totalSessions,
    totalStudyMinutes: profile.totalStudyMinutes,
    currentTrack: profile.currentTrack,
    overallConfidence: profile.overallConfidence,
    sessionsThisWeek: last7Days.length,
    studyStreak: streak,
    unresolvedGaps: reviewQueue.filter(r => !r.resolved).length,
  });
});

function calculateStreak(sessions) {
  if (!sessions.length) return 0;
  const dates = [...new Set(sessions.map(s => s.date))].sort().reverse();
  let streak = 0;
  const today = new Date().toISOString().split('T')[0];

  for (let i = 0; i < dates.length; i++) {
    const expected = new Date();
    expected.setDate(expected.getDate() - i);
    const expectedStr = expected.toISOString().split('T')[0];
    if (dates[i] === expectedStr || (i === 0 && dates[i] === today)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

module.exports = router;
