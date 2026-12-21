const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const mongoose = require('mongoose');

const STATUSES = ['Todo', 'In Progress', 'Done'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const MAX_TITLE_LENGTH = 100;
const MAX_DESCRIPTION_LENGTH = 1000;
const MAX_SEARCH_LENGTH = 100;

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const validateTaskFields = (body, { requireTitle = false } = {}) => {
  const task = {};

  if (requireTitle || Object.prototype.hasOwnProperty.call(body, 'title')) {
    if (typeof body.title !== 'string') {
      return { error: 'Title must be a string' };
    }

    const title = body.title.trim();
    if (!title) {
      return { error: 'Title is required' };
    }
    if (title.length > MAX_TITLE_LENGTH) {
      return { error: `Title cannot exceed ${MAX_TITLE_LENGTH} characters` };
    }
    task.title = title;
  }

  if (Object.prototype.hasOwnProperty.call(body, 'description')) {
    if (typeof body.description !== 'string') {
      return { error: 'Description must be a string' };
    }

    const description = body.description.trim();
    if (description.length > MAX_DESCRIPTION_LENGTH) {
      return {
        error: `Description cannot exceed ${MAX_DESCRIPTION_LENGTH} characters`,
      };
    }
    task.description = description;
  }

  if (Object.prototype.hasOwnProperty.call(body, 'status')) {
    if (!STATUSES.includes(body.status)) {
      return { error: 'Invalid status' };
    }
    task.status = body.status;
  }

  if (Object.prototype.hasOwnProperty.call(body, 'priority')) {
    if (!PRIORITIES.includes(body.priority)) {
      return { error: 'Invalid priority' };
    }
    task.priority = body.priority;
  }

  return { task };
};

const isValidObjectId = (id) =>
  typeof id === 'string' && mongoose.Types.ObjectId.isValid(id);

const logError = (operation, err) => {
  console.error(`[${operation}]`, err);
};

// GET all tasks (with optional status filter & search)
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status !== undefined) {
      if (typeof status !== 'string') {
        return res.status(400).json({ message: 'Invalid status' });
      }
      if (status !== 'All' && !STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      if (status !== 'All') filter.status = status;
    }

    if (search !== undefined) {
      if (typeof search !== 'string') {
        return res.status(400).json({ message: 'Invalid search query parameter' });
      }

      const trimmedSearch = search.trim();
      if (trimmedSearch.length > MAX_SEARCH_LENGTH) {
        return res
          .status(400)
          .json({ message: `Search cannot exceed ${MAX_SEARCH_LENGTH} characters` });
      }
      if (trimmedSearch) {
        filter.title = { $regex: escapeRegex(trimmedSearch), $options: 'i' };
      }
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    logError('Failed to fetch tasks', err);
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
});

// POST create a task
router.post('/', async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Request body must be a JSON object' });
    }

    const validation = validateTaskFields(req.body, { requireTitle: true });
    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }

    const newTask = await Task.create(validation.task);
    res.status(201).json(newTask);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid task data' });
    }

    logError('Failed to create task', err);
    res.status(500).json({ message: 'Failed to create task' });
  }
});

// PUT update a task
router.put('/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Request body must be a JSON object' });
    }

    const allowedFields = ['title', 'description', 'status', 'priority'];
    const unsupportedFields = Object.keys(req.body).filter(
      (field) => !allowedFields.includes(field)
    );
    if (unsupportedFields.length > 0) {
      return res.status(400).json({ message: 'Unsupported update fields' });
    }

    const validation = validateTaskFields(req.body);
    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }
    if (Object.keys(validation.task).length === 0) {
      return res.status(400).json({ message: 'At least one field is required' });
    }

    const updated = await Task.findByIdAndUpdate(req.params.id, validation.task, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: 'Task not found' });
    res.json(updated);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid task data' });
    }

    logError('Failed to update task', err);
    res.status(500).json({ message: 'Failed to update task' });
  }
});

// DELETE a task
router.delete('/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }

    const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    logError('Failed to delete task', err);
    res.status(500).json({ message: 'Failed to delete task' });
  }
});

module.exports = router;