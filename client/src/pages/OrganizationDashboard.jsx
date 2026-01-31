import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, TrendingUp, Award } from 'lucide-react';
import taskService from '../services/taskService';
import Navbar from '../components/Navbar';
import { StatCard, useToast } from '../components';

const OrganizationDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const [stats, setStats] = useState({
    assigned: 0,
    accepted: 0,
    completed: 0,
    impactScore: 0,
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await taskService.getMyTasks();
      setTasks(data.data);
      
      setStats({
        assigned: data.data.filter((t) => t.status === 'assigned').length,
        accepted: data.data.filter((t) => t.status === 'accepted' || t.status === 'in-progress').length,
        completed: data.data.filter((t) => t.status === 'completed').length,
        impactScore: data.data.filter((t) => t.status === 'completed').length * 20,
      });
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (taskId) => {
    try {
      await taskService.acceptTask(taskId);
      toast.success('Task accepted successfully!');
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to accept task');
    }
  };

  const handleReject = async (taskId) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (!reason) return;

    try {
      await taskService.rejectTask(taskId, reason);
      toast.success('Task rejected and reassigned to another organization.');
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject task');
    }
  };

  const filteredTasks = filter === 'all' 
    ? tasks 
    : tasks.filter((t) => t.status === filter);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="pt-28 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="font-serif text-4xl font-medium text-slate-900 mb-2">Organization Dashboard</h1>
            <p className="text-slate-600">Manage cleanup tasks and make an impact</p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={Clock}
              label="New Tasks"
              value={stats.assigned}
              color="yellow"
            />
            <StatCard
              icon={TrendingUp}
              label="In Progress"
              value={stats.accepted}
              color="teal"
            />
            <StatCard
              icon={CheckCircle}
              label="Completed"
              value={stats.completed}
              color="green"
            />
            <StatCard
              icon={Award}
              label="Impact Score"
              value={stats.impactScore}
              color="teal"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            {[
              { value: 'all', label: 'All Tasks' },
              { value: 'assigned', label: 'New' },
              { value: 'accepted', label: 'Accepted' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'completed', label: 'Completed' },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  filter === item.value
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-teal-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Tasks List */}
          <div className="space-y-4">
            {filteredTasks.length === 0 ? (
              <div className="glass-card rounded-3xl p-12 text-center">
                <Clock className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 text-lg">No tasks found</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  key={task._id}
                  className="glass-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">
                        {task.report?.riverName}
                      </h3>
                      <p className="text-slate-600 mb-3">{task.report?.description}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className={`px-3 py-1 rounded-full bg-${task.priority === 'high' ? 'red' : task.priority === 'medium' ? 'yellow' : 'teal'}-100 text-${task.priority === 'high' ? 'red' : task.priority === 'medium' ? 'yellow' : 'teal'}-700 font-medium`}>
                          {task.priority} Priority
                        </span>
                        <span className="text-slate-500 capitalize">
                          {task.report?.pollutionType}
                        </span>
                        <span className="text-slate-500 capitalize">
                          {task.report?.severity} Severity
                        </span>
                      </div>
                    </div>
                    {task.report?.images?.[0] && (
                      <img
                        src={task.report.images[0].url}
                        alt="Pollution"
                        className="w-32 h-32 rounded-xl object-cover ml-4"
                      />
                    )}
                  </div>

                  {task.status === 'assigned' && (
                    <div className="flex space-x-3 mt-4">
                      <button
                        onClick={() => handleAccept(task._id)}
                        className="flex-1 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 hover:shadow-lg transition-all"
                      >
                        <CheckCircle className="w-5 h-5 inline mr-2" />
                        Accept Task
                      </button>
                      <button
                        onClick={() => handleReject(task._id)}
                        className="flex-1 bg-white text-red-600 px-6 py-3 rounded-xl font-semibold border-2 border-red-200 hover:border-red-500 transition-all"
                      >
                        <XCircle className="w-5 h-5 inline mr-2" />
                        Reject
                      </button>
                    </div>
                  )}

                  {(task.status === 'accepted' || task.status === 'in-progress') && (
                    <div className="mt-4">
                      <button className="btn-primary w-full">
                        Update Progress / Complete Task
                      </button>
                    </div>
                  )}

                  {task.status === 'completed' && task.verificationScore && (
                    <div className="mt-4 bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
                      <p className="text-green-800 font-medium">
                        ✅ Completed with {task.verificationScore}% verification score
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationDashboard;
