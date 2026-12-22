const express = require('express');
const jwt = require('jsonwebtoken');
const StudySession = require('../models/studysession');
const router = express.Router();

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Login pannunga' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    next();
  } catch { return res.status(401).json({ message: 'Token sari illa' }); }
}

// Add
router.post('/', auth, async (req, res) => {
  const s = new StudySession({ ...req.body, user: req.user.id });
  await s.save();
  res.json(s);
});

// View - en sessions mattum
router.get('/', auth, async (req, res) => {
  const list = await StudySession.find({ user: req.user.id }).sort({ studyDate: 1 });
  res.json(list);
});

// Edit / Completed maathuradhu
router.put('/:id', auth, async (req, res) => {
  const s = await StudySession.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body, { new: true }
  );
  res.json(s);
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  await StudySession.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ message: 'Deleted' });
});

module.exports = router;