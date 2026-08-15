const { Task, Column } = require('../models');

// Get all tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({
      include: [{ model: Column, as: 'column' }],
      order: [['created_at', 'DESC']],
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get tasks by column
exports.getTasksByColumn = async (req, res) => {
  try {
    const { columnId } = req.params;
    const tasks = await Task.findAll({
      where: { column_id: columnId },
      order: [['created_at', 'DESC']],
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single task
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id, {
      include: [{ model: Column, as: 'column' }],
    });
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create task
exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, column_id } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Task title is required' });
    }

    const column = await Column.findByPk(column_id);
    if (!column) {
      return res.status(400).json({ error: 'Invalid column' });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || null,
      priority: priority || 'Medium',
      column_id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const { title, description, priority } = req.body;

    if (title !== undefined && title.trim() === '') {
      return res.status(400).json({ error: 'Task title cannot be empty' });
    }

    await task.update({
      title: title !== undefined ? title.trim() : task.title,
      description: description !== undefined ? description : task.description,
      priority: priority || task.priority,
    });

    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Move task to different column
exports.moveTask = async (req, res) => {
  try {
    const { column_id } = req.body;
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const column = await Column.findByPk(column_id);
    if (!column) {
      return res.status(400).json({ error: 'Invalid column' });
    }

    await task.update({ column_id });
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await task.destroy();
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};