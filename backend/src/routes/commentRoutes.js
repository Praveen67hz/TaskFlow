const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

// Get all comments for a task
router.get('/tasks/:taskId/comments', commentController.getTaskComments);

// Add a comment to a task
router.post('/tasks/:taskId/comments', commentController.addComment);

// Delete a comment
router.delete('/comments/:id', commentController.deleteComment);

module.exports = router;