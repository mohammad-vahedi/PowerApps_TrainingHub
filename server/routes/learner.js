const express = require('express');
const router = express.Router();
const memory = require('../services/memoryManager');

router.get('/profile', (req, res) => {
  res.json(memory.getLearnerProfile());
});

router.put('/profile', (req, res) => {
  const updated = memory.updateLearnerProfile(req.body);
  res.json(updated);
});

router.get('/mastery', (req, res) => {
  res.json(memory.getTopicMastery());
});

router.get('/mastery/:track', (req, res) => {
  const mastery = memory.getTopicMastery();
  res.json(mastery[req.params.track] || {});
});

router.post('/mastery/:track/:moduleKey/complete-subtopic', (req, res) => {
  const { track, moduleKey } = req.params;
  const { subtopicKey } = req.body;
  const mastery = memory.completeSubtopic(track, moduleKey, subtopicKey);
  res.json(mastery[track]?.[moduleKey] || {});
});

router.get('/review-queue', (req, res) => {
  res.json(memory.getReviewQueue());
});

router.get('/flashcards', (req, res) => {
  res.json(memory.getFlashcards());
});

router.post('/flashcards', (req, res) => {
  const cards = memory.addFlashcard(req.body);
  res.json(cards);
});

module.exports = router;
