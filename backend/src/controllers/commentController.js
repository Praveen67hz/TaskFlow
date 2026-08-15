const { Comment, User } = require('../models');

// Get all comments for a task
exports.getTaskComments = async (req, res) => {
  try {
    const { taskId } = req.params;
    const comments = await Comment.findAll({
      where: { task_id: taskId },
      include: [
        { model: User, as: 'user', attributes: ['id', 'name'] }
      ],
      order: [['created_at', 'ASC']],
    });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add a comment to a task
exports.addComment = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { user_id, comment } = req.body;

    if (!comment || comment.trim() === '') {
      return res.status(400).json({ error: 'Comment cannot be empty' });
    }

    const newComment = await Comment.create({
      task_id: taskId,
      user_id: user_id || 1, // Default to first user if not specified
      comment: comment.trim(),
    });

    // Fetch the comment with user details
    const commentWithUser = await Comment.findByPk(newComment.id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'name'] }
      ],
    });

    res.status(201).json(commentWithUser);
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ error: error.message });
  }
};

// Delete a comment
exports.deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findByPk(id);
    
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    await comment.destroy();
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};