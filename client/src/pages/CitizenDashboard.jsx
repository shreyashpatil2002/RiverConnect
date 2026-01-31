import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, MapPin, Clock, CheckCircle, Award } from 'lucide-react';
import reportService from '../services/reportService';
import Navbar from '../components/Navbar';
import { StatCard, ReportCard } from '../components';

const CitizenDashboard = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    impactScore: 0,
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const data = await reportService.getMyReports();
      setReports(data.data);
      
      // Calculate stats
      setStats({
        total: data.data.length,
        pending: data.data.filter((r) => r.status === 'pending' || r.status === 'assigned').length,
        completed: data.data.filter((r) => r.status === 'completed').length,
        impactScore: data.data.filter((r) => r.status === 'completed').length * 10,
      });
    } catch (error) {
      console.error('Failed to fetch reports:', error);
    } finally {
      setLoading(false);
    }
  };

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
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="font-serif text-4xl font-medium text-slate-900 mb-2">My Dashboard</h1>
              <p className="text-slate-600">Track your environmental impact</p>
            </div>
            <Link to="/report">
              <button className="btn-primary">
                <Plus className="w-5 h-5 mr-2 inline" />
                New Report
              </button>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={MapPin}
              label="Total Reports"
              value={stats.total}
              color="teal"
            />
            <StatCard
              icon={Clock}
              label="Pending"
              value={stats.pending}
              color="yellow"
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

          {/* Reports List */}
          <div className="glass-card rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">My Reports</h2>

            {reports.length === 0 ? (
              <div className="text-center py-12">
                <MapPin className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 text-lg mb-4">No reports yet</p>
                <Link to="/report">
                  <button className="btn-primary">Submit Your First Report</button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {reports.map((report) => (
                  <ReportCard key={report._id} report={report} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
