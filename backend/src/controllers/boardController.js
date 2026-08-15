const { Board, Column, Task } = require('../models');

// Get all boards
exports.getAllBoards = async (req, res) => {
  try {
    const boards = await Board.findAll({
      include: [{ model: Column, as: 'columns' }],
    });
    res.json(boards);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single board with columns and tasks
exports.getBoardById = async (req, res) => {
  try {
    const board = await Board.findByPk(req.params.id, {
      include: [
        {
          model: Column,
          as: 'columns',
          include: [{ model: Task, as: 'tasks' }],
          order: [['order', 'ASC']],
        },
      ],
    });

    if (!board) {
      return res.status(404).json({ error: 'Board not found' });
    }

    res.json(board);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create board
exports.createBoard = async (req, res) => {
  try {
    const { name } = req.body;
    const board = await Board.create({ name: name || 'My Board' });
    res.status(201).json(board);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};