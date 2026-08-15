const { Task, User, Comment } = require('../models');
const { Op } = require('sequelize');


// Get all tasks with filters
exports.getAllTasks = async (req, res) => {
  try {
    const { status, priority, assignee, search, page = 1, limit = 10 } = req.query;
    
    const where = {};
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (assignee) where.assigned_to = parseInt(assignee);
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);
    
    const { count, rows } = await Task.findAndCountAll({
      where,
      include: [
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
      ],
      limit: parseInt(limit),
      offset: offset,
      order: [['created_at', 'DESC']],
    });

    res.json({
      tasks: rows,
      total: count,
      page: parseInt(page),
      totalPages: Math.ceil(count / parseInt(limit)),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Get single task
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id, {
      include: [
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
        { model: Comment, as: 'comments', include: [{ model: User, as: 'user', attributes: ['id', 'name'] }] },
      ],
    });
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Create Task 
exports.createTask = async(req, res) => {
   try {
    const { title, description, status, priority, assigned_to, due_date } =req.body;
    const task = await Task.create({
        title,
        description,
        status: status || "pending",
        priority: priority || "medium",
        assigned_to,
        due_date,
    });
    res.status(201).json(task);
   } catch (error) {
       res.status(400).json({error: error.message});
   }
}


// Update task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    const { title, description, status, priority, assigned_to, due_date } = req.body;
    await task.update({ title, description, status, priority, assigned_to, due_date });
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


// Delete Tasks
exports.deleteTask = async(req,res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if(!task){
            return res.status(404).json({error: "Task not found"});
        }
        await task.destroy();
        res.json({message: 'Task deleted successfully'});
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};