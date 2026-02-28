const express = require('express');
const cors = require('cors');
const auth = require('./routes/auth');
const events = require('./routes/events');
const tasks = require('./routes/tasks');

const app = express();
app.use(express.json());
app.use(cors());

app.use('/api/auth', auth);
app.use('/api/events', events);
app.use('/api', tasks);

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Eventify API',
    version: '1.0.0',
    endpoints: {
      auth: { 
        register: 'POST /api/auth/register', 
        login: 'POST /api/auth/login', 
        me: 'GET /api/auth/me' 
      },
      events: { 
        getAll: 'GET /api/events', 
        getOne: 'GET /api/events/:id', 
        create: 'POST /api/events', 
        update: 'PUT /api/events/:id', 
        delete: 'DELETE /api/events/:id' 
      },
      tasks: { 
        getByEvent: 'GET /api/events/:eventId/tasks', 
        create: 'POST /api/tasks', 
        update: 'PUT /api/tasks/:id', 
        delete: 'DELETE /api/tasks/:id', 
        toggle: 'PATCH /api/tasks/:id/toggle' 
      }
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: `Cannot ${req.method} ${req.url}` 
  });
});

// Error handler - FIXED with all 4 parameters
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    success: false, 
    message: err.message || 'Server Error' 
  });
});

module.exports = app;