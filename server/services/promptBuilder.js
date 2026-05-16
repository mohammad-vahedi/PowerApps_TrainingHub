const fs = require('fs');
const path = require('path');
const memory = require('./memoryManager');

const PROMPTS_DIR = path.join(__dirname, '..', '..', 'prompts');

function readPromptTemplate(filename) {
  return fs.readFileSync(path.join(PROMPTS_DIR, filename), 'utf-8');
}

function buildLearnerContext() {
  const profile = memory.getLearnerProfile();
  const mastery = memory.getTopicMastery();
  const sessions = memory.getSessions();
  const reviewQueue = memory.getReviewQueue();

  const lastSession = sessions[sessions.length - 1];
  const daysSinceLastSession = lastSession
    ? Math.floor((Date.now() - new Date(lastSession.date).getTime()) / (1000 * 60 * 60 * 24))
    : null;

  let welcomeContext = '';
  if (daysSinceLastSession === null) {
    welcomeContext = 'This is their FIRST session ever. Be welcoming and set expectations.';
  } else if (daysSinceLastSession < 1) {
    welcomeContext = 'Continuing from earlier today. Pick up where you left off.';
  } else if (daysSinceLastSession <= 3) {
    welcomeContext = `Last session was ${daysSinceLastSession} day(s) ago. Brief recap then continue.`;
  } else if (daysSinceLastSession <= 7) {
    welcomeContext = `It's been ${daysSinceLastSession} days. Do a quick warm-up review before new material.`;
  } else {
    welcomeContext = `It's been ${daysSinceLastSession} days since last session. Start with a gentle review to rebuild momentum.`;
  }

  const trackMastery = mastery[profile.currentTrack] || {};
  const topicSummaries = Object.entries(trackMastery)
    .filter(([, t]) => t.status !== 'not-started')
    .map(([key, t]) => `  - ${t.label}: ${t.confidence}% confidence (${t.status})${t.weakPoints.length ? ` | Weak: ${t.weakPoints.join(', ')}` : ''}`)
    .join('\n');

  const unresolvedGaps = reviewQueue
    .filter(r => !r.resolved)
    .map(r => `  - ${r.specificGap} (${r.topic})`)
    .join('\n');

  const lastSessionSummary = lastSession
    ? `Last session: ${lastSession.mode} mode on ${lastSession.topicsCovered?.join(', ')} — ${lastSession.aiSummary || 'No summary'}`
    : 'No previous sessions.';

  return `
Name: ${profile.name || 'Learner'}
Current track: ${profile.currentTrack}
Total sessions: ${profile.totalSessions}
Total study time: ${profile.totalStudyMinutes} minutes
Overall confidence: ${profile.overallConfidence}%
${welcomeContext}

${lastSessionSummary}

Topic progress (${profile.currentTrack}):
${topicSummaries || '  No topics started yet.'}

Unresolved weak areas:
${unresolvedGaps || '  None yet.'}
`.trim();
}

function getDifficulty(confidence) {
  if (confidence >= 70) return 'hard';
  if (confidence >= 40) return 'medium';
  return 'easy';
}

function buildPrompt(mode, { track, topic, topicKey, question, answer, correctAnswer } = {}) {
  const systemContext = readPromptTemplate('system-context.txt');
  const learnerContext = buildLearnerContext();
  const filledSystem = systemContext.replace('{{LEARNER_CONTEXT}}', learnerContext);

  const mastery = memory.getTopicMastery();
  const topicData = mastery[track]?.[topicKey];
  const confidence = topicData?.confidence || 0;
  const difficulty = getDifficulty(confidence);

  let template;
  switch (mode) {
    case 'learn':
      template = readPromptTemplate('learn.txt');
      break;
    case 'quiz':
      template = readPromptTemplate('quiz.txt');
      break;
    case 'scenario':
      template = readPromptTemplate('scenario.txt');
      break;
    case 'code-challenge':
      template = readPromptTemplate('code-challenge.txt');
      break;
    case 'consultant-sim':
      template = readPromptTemplate('consultant-sim.txt');
      break;
    case 'evaluate':
      template = readPromptTemplate('evaluate-answer.txt');
      break;
    default:
      template = '{{SYSTEM_CONTEXT}}\n\n{{MESSAGE}}';
  }

  return template
    .replace('{{SYSTEM_CONTEXT}}', filledSystem)
    .replace('{{TOPIC}}', topic || '')
    .replace(/\{\{TRACK\}\}/g, track || '')
    .replace('{{DIFFICULTY}}', difficulty)
    .replace('{{QUESTION}}', question || '')
    .replace('{{ANSWER}}', answer || '')
    .replace('{{CORRECT_ANSWER}}', correctAnswer || '')
    .replace('{{MESSAGE}}', '');
}

function selectModel(mode) {
  if (mode === 'code-challenge') return 'qwen2.5-coder:7b';
  return 'qwen3.5:9b';
}

module.exports = { buildPrompt, buildLearnerContext, selectModel };
