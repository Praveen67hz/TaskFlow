const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

router.get('/', taskController.getAllTasks);

router.get('/column/:columnId', taskController.getTasksByColumn);

router.get('/:id', taskController.getTaskById);

router.post('/', taskController.createTask);

router.put('/:id', taskController.updateTask);

router.patch('/:id/move', taskController.moveTask);

router.delete('/:id', taskController.deleteTask);

module.exports = router;