const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  topic: { type: String, required: true },
  studyDate: { type: String, required: true },
  duration: { type: Number, required: true },
  reminderTime: { type: String, required: true },
  status: { type: String, default: 'Pending' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('StudySession', sessionSchema);