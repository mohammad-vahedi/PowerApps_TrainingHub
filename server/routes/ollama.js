const express = require('express');
const router = express.Router();
const { buildPrompt, selectModel } = require('../services/promptBuilder');
const sessionManager = require('../services/sessionManager');

router.post('/chat', async (req, res) => {
  const { mode, track, topic, topicKey, message, messages } = req.body;
  const model = selectModel(mode);

  let systemPrompt;
  if (mode === 'chat') {
    const { buildLearnerContext } = require('../services/promptBuilder');
    const fs = require('fs');
    const path = require('path');
    const ctx = buildLearnerContext();
    const sysTemplate = fs.readFileSync(path.join(__dirname, '..', '..', 'prompts', 'system-context.txt'), 'utf-8');
    systemPrompt = sysTemplate.replace('{{LEARNER_CONTEXT}}', ctx);
  } else {
    systemPrompt = buildPrompt(mode, { track, topic, topicKey });
  }

  if (topicKey) sessionManager.addTopicToSession(topicKey);

  const ollamaMessages = [{ role: 'system', content: systemPrompt }];
  if (messages?.length) {
    ollamaMessages.push(...messages);
  }
  if (message) {
    ollamaMessages.push({ role: 'user', content: message });
  }

  try {
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages: ollamaMessages, stream: true }),
    });

    if (!response.ok) {
      const text = await response.text();
      return res.status(502).json({ error: `Ollama error: ${text}` });
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    let fullContent = '';
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const chunk = JSON.parse(line);
          if (chunk.message?.content) {
            fullContent += chunk.message.content;
            res.write(`data: ${JSON.stringify({ token: chunk.message.content })}\n\n`);
          }
          if (chunk.done) {
            res.write(`data: ${JSON.stringify({ done: true, response: fullContent, model })}\n\n`);
          }
        } catch {}
      }
    }
    res.end();
  } catch (err) {
    res.status(502).json({ error: `Cannot reach Ollama: ${err.message}` });
  }
});

router.post('/evaluate', async (req, res) => {
  const { track, topic, topicKey, question, answer, correctAnswer } = req.body;
  const prompt = buildPrompt('evaluate', { track, topic, topicKey, question, answer, correctAnswer });
  const model = selectModel('learn');

  try {
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'You are an evaluator. Always respond with valid JSON only.' },
          { role: 'user', content: prompt },
        ],
        stream: false,
      }),
    });

    const data = await response.json();
    const content = data.message.content;

    let evaluation;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      evaluation = jsonMatch ? JSON.parse(jsonMatch[0]) : { isCorrect: false, score: 0, feedback: content };
    } catch {
      evaluation = { isCorrect: false, score: 0, feedback: content };
    }

    const memory = require('../services/memoryManager');
    memory.recordQuizResult(track, topicKey, evaluation.isCorrect, evaluation.weakPoints, evaluation.strongPoints);

    sessionManager.recordAnswer(
      evaluation.isCorrect,
      evaluation.weakPoints?.[0],
      evaluation.strongPoints?.[0]
    );

    if (evaluation.weakPoints?.length) {
      for (const wp of evaluation.weakPoints) {
        memory.addToReviewQueue({ topic: topicKey, specificGap: wp, track });
      }
    }

    res.json(evaluation);
  } catch (err) {
    res.status(502).json({ error: `Cannot reach Ollama: ${err.message}` });
  }
});

module.exports = router;
