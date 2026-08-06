const express = require('express');
const cors = require('cors');
const todosRouter = require('./todosRouter');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/todos', todosRouter);

app.get('/health', (req, res) => res.json({ ok: true }));

module.exports = app;
