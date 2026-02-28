const express = require('express');
const Event = require('../models/Event');
const Task = require('../models/Task');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

// GET all events for user
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({ user: req.user.id }).sort({ date: 1 });
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET single event
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    if (event.user.toString() !== req.user.id) return res.status(401).json({ success: false, message: 'Not authorized' });
    const tasks = await Task.find({ event: event._id });
    res.json({ success: true, event, tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST create event
router.post('/', async (req, res) => {
  try {
    req.body.user = req.user.id;
    const event = await Event.create(req.body);
    res.status(201).json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT update event
router.put('/:id', async (req, res) => {
  try {
    let event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    if (event.user.toString() !== req.user.id) return res.status(401).json({ success: false, message: 'Not authorized' });
    event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE event
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    if (event.user.toString() !== req.user.id) return res.status(401).json({ success: false, message: 'Not authorized' });
    await Task.deleteMany({ event: event._id });
    await event.deleteOne();
    res.json({ success: true, message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;