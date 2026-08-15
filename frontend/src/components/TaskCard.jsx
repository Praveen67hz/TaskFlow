import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

function TaskCard({ task }) {
  return (
    <Link to={`/tasks/${task.id}`}>
      <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium text-gray-900">{task.title}</h3>
            <div className="flex items-center gap-3 mt-2">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              {task.assignee && (
                <span className="text-sm text-gray-500">
                  👤 {task.assignee.name}
                </span>
              )}
            </div>
          </div>
          <span className="text-gray-400">→</span>
        </div>
        {task.due_date && (
          <p className="text-sm text-gray-500 mt-2">
            📅 Due: {new Date(task.due_date).toLocaleDateString()}
          </p>
        )}
      </div>
    </Link>
  );
}

export default TaskCard;