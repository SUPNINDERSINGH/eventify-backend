const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  title: { type: String, required: true },
  description: String,
  dueDate: Date,
  completed: { type: Boolean, default: false },
  completedAt: Date,
  createdAt: { type: Date, default: Date.now }
});

taskSchema.pre('save', function(next) {
  if (this.completed && !this.completedAt) this.completedAt = Date.now();
  else if (!this.completed) this.completedAt = undefined;
  next();
});

module.exports = mongoose.model('Task', taskSchema);