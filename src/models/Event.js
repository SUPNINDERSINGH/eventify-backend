const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  description: String,
  date: { type: Date, required: true },
  location: String,
  status: { type: String, enum: ['planned', 'ongoing', 'completed', 'cancelled'], default: 'planned' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);