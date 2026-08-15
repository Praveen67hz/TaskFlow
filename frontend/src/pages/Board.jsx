import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import PriorityBadge from '../components/PriorityBadge';

function Board() {
  const [board, setBoard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('Medium');
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [showAddTask, setShowAddTask] = useState(false);

  useEffect(() => {
    fetchBoard();
  }, []);

  const fetchBoard = async () => {
    try {
      setLoading(true);
      const res = await api.get('/boards/1');
      setBoard(res.data);
    } catch (error) {
      console.error('Error fetching board:', error);
      toast.error('Failed to load board');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (columnId) => {
    if (!newTaskTitle.trim()) {
      toast.error('Task title is required');
      return;
    }

    try {
      await api.post('/tasks', {
        title: newTaskTitle.trim(),
        column_id: columnId,
        priority: newTaskPriority,
      });
      toast.success('Task created successfully!');
      setNewTaskTitle('');
      setNewTaskPriority('Medium');
      setShowAddTask(false);
      fetchBoard();
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error('Failed to create task');
    }
  };

  const handleMoveTask = async (taskId, newColumnId) => {
    try {
      await api.patch(`/tasks/${taskId}/move`, { column_id: newColumnId });
      toast.success('Task moved successfully!');
      fetchBoard();
    } catch (error) {
      console.error('Error moving task:', error);
      toast.error('Failed to move task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      toast.success('Task deleted successfully!');
      fetchBoard();
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Failed to delete task');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading board...</p>
        </div>
      </div>
    );
  }

  if (!board) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">No board found</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {board.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            {board.columns?.length || 0} columns
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {board.columns?.map((column) => (
          <div
            key={column.id}
            className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 min-h-[300px]"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-700 dark:text-gray-300">
                {column.name}
              </h2>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {column.tasks?.length || 0} tasks
              </span>
            </div>

            <div className="space-y-2">
              {column.tasks?.map((task) => (
                <div
                  key={task.id}
                  className="bg-white dark:bg-gray-700 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 dark:text-white text-sm">
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 ">
                          {task.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <PriorityBadge priority={task.priority || 'Medium'} />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 ml-2">
                      <Link
                        to={`/tasks/${task.id}/edit`}
                        className="text-xs text-blue-500 hover:text-blue-700"
                      >
                        Edit
                      </Link>
                      <select
                        value={task.column_id}
                        onChange={(e) => handleMoveTask(task.id, parseInt(e.target.value))}
                        className="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-0.5 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                      >
                        {board.columns?.map((col) => (
                          <option key={col.id} value={col.id}>
                            {col.name}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="text-xs text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setSelectedColumn(column.id);
                setShowAddTask(true);
              }}
              className="mt-4 w-full text-left text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              + Add Task
            </button>

            {showAddTask && selectedColumn === column.id && (
              <div className="mt-3 bg-white dark:bg-gray-700 rounded-lg p-3">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Task title..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none dark:bg-gray-600 dark:text-white"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAddTask(selectedColumn);
                    }
                    if (e.key === 'Escape') {
                      setShowAddTask(false);
                      setNewTaskTitle('');
                    }
                  }}
                />
                <select
                  value={newTaskPriority}
                  onChange={(e) => setNewTaskPriority(e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none dark:bg-gray-600 dark:text-white"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleAddTask(selectedColumn)}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg transition-colors"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => {
                      setShowAddTask(false);
                      setNewTaskTitle('');
                      setNewTaskPriority('Medium');
                    }}
                    className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Board;