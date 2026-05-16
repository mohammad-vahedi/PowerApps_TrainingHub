const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');

function readJSON(filename) {
  const filepath = path.join(DATA_DIR, filename);
  return JSON.parse(fs.readFileSync(filepath, 'utf-8'));
}

function writeJSON(filename, data) {
  const filepath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

function getLearnerProfile() {
  return readJSON('learner-profile.json');
}

function updateLearnerProfile(updates) {
  const profile = getLearnerProfile();
  Object.assign(profile, updates);
  writeJSON('learner-profile.json', profile);
  return profile;
}

function getTopicMastery() {
  return readJSON('topic-mastery.json');
}

function updateTopicMastery(track, topicKey, updates) {
  const mastery = getTopicMastery();
  if (mastery[track] && mastery[track][topicKey]) {
    Object.assign(mastery[track][topicKey], updates);
    writeJSON('topic-mastery.json', mastery);
  }
  return mastery;
}

function getSessions() {
  return readJSON('sessions.json');
}

function addSession(session) {
  const sessions = getSessions();
  session.id = `session-${String(sessions.length + 1).padStart(3, '0')}`;
  sessions.push(session);
  writeJSON('sessions.json', sessions);
  return session;
}

function getReviewQueue() {
  return readJSON('review-queue.json');
}

function addToReviewQueue(item) {
  const queue = getReviewQueue();
  const exists = queue.find(q => q.topic === item.topic && q.specificGap === item.specificGap);
  if (!exists) {
    queue.push({ ...item, addedDate: new Date().toISOString().split('T')[0], reviewCount: 0, resolved: false });
    writeJSON('review-queue.json', queue);
  }
  return queue;
}

function resolveReviewItem(topic, specificGap) {
  const queue = getReviewQueue();
  const item = queue.find(q => q.topic === topic && q.specificGap === specificGap);
  if (item) {
    item.resolved = true;
    item.reviewCount++;
    writeJSON('review-queue.json', queue);
  }
  return queue;
}

function completeSubtopic(track, moduleKey, subtopicKey) {
  const mastery = getTopicMastery();
  const mod = mastery[track]?.[moduleKey];
  if (!mod) return mastery;

  if (!mod.completedSubtopics) mod.completedSubtopics = [];
  if (!mod.completedSubtopics.includes(subtopicKey)) {
    mod.completedSubtopics.push(subtopicKey);
  }

  mod.lastPracticed = new Date().toISOString().split('T')[0];
  mod.status = mod.completedSubtopics.length >= mod.totalSubtopics ? 'mastered' : 'in-progress';

  const learnProgress = Math.round((mod.completedSubtopics.length / mod.totalSubtopics) * 100);
  const quizScore = mod.questionsAttempted > 0
    ? Math.round((mod.questionsCorrect / mod.questionsAttempted) * 100)
    : 0;
  mod.confidence = mod.questionsAttempted > 0
    ? Math.round(learnProgress * 0.6 + quizScore * 0.4)
    : learnProgress;

  writeJSON('topic-mastery.json', mastery);
  return mastery;
}

function recordQuizResult(track, topicKey, isCorrect, weakPoints, strongPoints) {
  const mastery = getTopicMastery();
  const topic = mastery[track]?.[topicKey];
  if (!topic) return mastery;

  topic.questionsAttempted++;
  if (isCorrect) topic.questionsCorrect++;
  topic.lastPracticed = new Date().toISOString().split('T')[0];
  if (topic.status === 'not-started') topic.status = 'in-progress';

  const learnProgress = topic.totalSubtopics > 0
    ? Math.round(((topic.completedSubtopics || []).length / topic.totalSubtopics) * 100)
    : 0;
  const quizScore = Math.round((topic.questionsCorrect / topic.questionsAttempted) * 100);
  topic.confidence = learnProgress > 0
    ? Math.round(learnProgress * 0.6 + quizScore * 0.4)
    : quizScore;

  if (weakPoints?.length) {
    topic.weakPoints = [...new Set([...topic.weakPoints, ...weakPoints])].slice(-5);
  }
  if (strongPoints?.length) {
    topic.strongPoints = [...new Set([...topic.strongPoints, ...strongPoints])].slice(-5);
  }

  const daysUntilReview = topic.confidence > 70 ? 7 : topic.confidence > 40 ? 3 : 1;
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + daysUntilReview);
  topic.nextReviewDate = nextDate.toISOString().split('T')[0];

  if (topic.confidence >= 80 && topic.questionsAttempted >= 5 &&
      (topic.completedSubtopics || []).length >= topic.totalSubtopics) {
    topic.status = 'mastered';
  }

  writeJSON('topic-mastery.json', mastery);
  return mastery;
}

function getFlashcards() {
  return readJSON('flashcards.json');
}

function addFlashcard(card) {
  const cards = getFlashcards();
  cards.push({ ...card, id: cards.length + 1, createdDate: new Date().toISOString().split('T')[0], confidence: 0, lastReviewed: null });
  writeJSON('flashcards.json', cards);
  return cards;
}

module.exports = {
  getLearnerProfile,
  updateLearnerProfile,
  getTopicMastery,
  updateTopicMastery,
  completeSubtopic,
  getSessions,
  addSession,
  getReviewQueue,
  addToReviewQueue,
  resolveReviewItem,
  recordQuizResult,
  getFlashcards,
  addFlashcard,
};
