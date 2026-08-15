import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from  'react-hot-toast';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/tasks/${id}`);
      setTask(res.data);
    } catch (error) {
      console.error('Error fetching task:', error);
      toast.error('Failed to load task');
      navigate('/tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      setDeleting(true);
      await api.delete(`/tasks/${id}`);
      toast.success('Task deleted successfully!');
      navigate('/tasks');
    } catch (error) {
      console.error('Error deleting task:', error);
        toast.error('Failed to delete task');
      setDeleting(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    try {
      setSubmittingComment(true);
      await api.post(`/tasks/${id}/comments`, {
        user_id: 1,
        comment: newComment.trim(),
      });
      setNewComment('');
      toast.success('Comment added successfully!');
      fetchTask(); 
    } catch (error) {
      console.error('Error adding comment:', error);
      toast.error('Failed to add comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading task details...</p>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">Task not found</p>
        <Link to="/tasks" className="text-blue-600 hover:text-blue-800 mt-4 inline-block">
          ← Back to Tasks
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link
        to="/tasks"
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        ← Back to Tasks
      </Link>

      {/* Task Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              {task.assignee && (
                <span className="text-sm text-gray-600">
                  👤 Assigned to: <span className="font-medium">{task.assignee.name}</span>
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/tasks/${task.id}/edit`}
              className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>

      {/* Task Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Task Information</h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-400">Status</p>
              <p className="text-sm font-medium text-gray-900 capitalize">
                {task.status?.replace('_', ' ') || 'Not set'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Priority</p>
              <p className="text-sm font-medium text-gray-900 capitalize">
                {task.priority || 'Not set'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Due Date</p>
              <p className="text-sm font-medium text-gray-900">
                {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'Not set'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Created</p>
              <p className="text-sm font-medium text-gray-900">
                {new Date(task.created_at).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Last Updated</p>
              <p className="text-sm font-medium text-gray-900">
                {new Date(task.updated_at).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Description</h3>
          <p className="text-gray-700 whitespace-pre-wrap">
            {task.description || 'No description provided'}
          </p>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-4">
          Comments ({task.comments?.length || 0})
        </h3>

        {/*  Comment Form */}
        <form onSubmit={handleAddComment} className="mb-6">
          <div className="flex gap-3">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
              rows="2"
            />
            <button
              type="submit"
              disabled={submittingComment || !newComment.trim()}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-end"
            >
              {submittingComment ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>

        {/* Comments List */}
        {task.comments && task.comments.length > 0 ? (
          <div className="space-y-4">
            {task.comments.map((comment) => (
              <div key={comment.id} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {comment.user?.name || 'Unknown User'}
                    </p>
                    <p className="text-sm text-gray-700 mt-1">{comment.comment}</p>
                  </div>
                  <p className="text-xs text-gray-400 whitespace-nowrap ml-4">
                    {new Date(comment.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">No comments yet. Be the first to comment!</p>
        )}
      </div>
    </div>
  );
}

export default TaskDetail;