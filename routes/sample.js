const express = require('express');
const User = require('../models/User');
const Task = require('../models/Task');

const router = express.Router();

router.post('/create-sample', async (req, res) => {
  try {
    const { user, task } = req.body;

    const createdUser = await User.create({
      name: user.name,
      email: user.email,
    });

    const createdTask = await Task.create({
      title: task.title,
      description: task.description,
      completed: task.completed || false,
      userId: createdUser._id,
    });

    return res.status(201).json({
      user: createdUser,
      task: createdTask,
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.get('/tasks-with-user', async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

module.exports = router;
