const express = require('express');
const router = express.Router();
const memory = require('../services/memoryManager');
const sessionManager = require('../services/sessionManager');

router.get('/', (req, res) => {
  res.json(memory.getSessions());
});

router.get('/active', (req, res) => {
  const active = sessionManager.getActiveSession();
  res.json(active || { active: false });
});

router.post('/start', (req, res) => {
  const { track, mode } = req.body;
  const session = sessionManager.startSession(track, mode);
  res.json(session);
});

router.post('/end', (req, res) => {
  const { aiSummary } = req.body;
  const saved = sessionManager.endSession(aiSummary);
  if (!saved) return res.status(400).json({ error: 'No active session' });
  res.json(saved);
});

module.exports = router;
