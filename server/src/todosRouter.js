const express = require('express');
const store = require('./todoStore');

const router = express.Router();

// GET /api/todos - return all todos
router.get('/', (req, res) => {
  // TODO: implement
  res.status(501).json({ error: 'not implemented' });
});

// POST /api/todos - create a todo from { text }
router.post('/', (req, res) => {
  // TODO: implement (validate req.body.text, use store.add, respond 201)
  res.status(501).json({ error: 'not implemented' });
});

// PATCH /api/todos/:id - update { completed } on a todo
router.patch('/:id', (req, res) => {
  // TODO: implement (validate req.body.completed, use store.setCompleted,
  // respond 404 if the todo doesn't exist)
  res.status(501).json({ error: 'not implemented' });
});

module.exports = router;
