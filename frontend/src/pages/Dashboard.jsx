import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quote, setQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(false);

  // Fetch dashboard data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, tasksRes, usersRes] = await Promise.all([
          api.get('/dashboard'),
          api.get('/tasks?page=1&limit=5'),
          api.get('/users'),
        ]);
        setStats(statsRes.data);
        setTasks(tasksRes.data.tasks || []);
        setUsers(usersRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    fetchQuote();
  }, []);

  // Fetch quote from backend (which proxies to ZenQuotes)
  const fetchQuote = async () => {
    try {
      setQuoteLoading(true);
      const response = await api.get('/quote/random');
      setQuote({
        content: response.data.content || 'No quote available',
        author: response.data.author || 'Unknown'
      });
    } catch (error) {
      console.error('Error fetching quote:', error);
      toast.error('Failed to load quote');
      setQuote({
        content: 'The only way to do great work is to love what you do.',
        author: 'Steve Jobs'
      });
    } finally {
      setQuoteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard label="Total" value={stats.total} color="blue" />
          <StatCard label="Pending" value={stats.pending} color="yellow" />
          <StatCard label="In Progress" value={stats.inProgress} color="purple" />
          <StatCard label="Completed" value={stats.completed} color="green" />
          <StatCard label="Blocked" value={stats.blocked} color="red" />
          <StatCard label="Overdue" value={stats.overdue} color="orange" />
        </div>
      )}

      {/* Quote Section - External API via Backend */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl shadow-sm border border-blue-100 p-6 mb-8">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💡</span>
              <h2 className="text-lg font-semibold text-gray-800">Quote of the Day</h2>
            </div>
            {quoteLoading ? (
              <div className="flex items-center gap-2 text-gray-500">
                <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span>Loading quote...</span>
              </div>
            ) : quote ? (
              <div>
                <p className="text-xl text-gray-800 italic leading-relaxed">
                  "{quote.content}"
                </p>
                <p className="text-sm text-gray-600 mt-2 font-medium">
                  — {quote.author}
                </p>
              </div>
            ) : (
              <p className="text-gray-500">Unable to load quote</p>
            )}
          </div>
          <button
            onClick={fetchQuote}
            disabled={quoteLoading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 whitespace-nowrap ml-4"
          >
            🔄 New Quote
          </button>
        </div>
      </div>

      {/* Team Members */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Team Members</h2>
        <div className="flex flex-wrap gap-2">
          {users.map((user) => (
            <span key={user.id} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
              {user.name}
            </span>
          ))}
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Recent Tasks</h2>
          <Link to="/tasks" className="text-blue-600 hover:text-blue-800 text-sm">
            View All →
          </Link>
        </div>
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Create your first task!</p>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div key={task.id} className="p-3 border rounded-lg hover:bg-gray-50">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{task.title}</span>
                  <StatusBadge status={task.status} />
                </div>
                {task.assignee && (
                  <p className="text-sm text-gray-500 mt-1">Assigned to: {task.assignee.name}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  const colors = {
    blue: 'bg-blue-100 text-blue-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    purple: 'bg-purple-100 text-purple-800',
    green: 'bg-green-100 text-green-800',
    red: 'bg-red-100 text-red-800',
    orange: 'bg-orange-100 text-orange-800',
  };
  return (
    <div className="bg-white rounded-lg shadow p-4 text-center">
      <div className={`text-2xl font-bold ${colors[color] || 'bg-gray-100 text-gray-800'}`}>
        {value}
      </div>
      <div className="text-sm text-gray-600 mt-1">{label}</div>
    </div>
  );
}

export default Dashboard;