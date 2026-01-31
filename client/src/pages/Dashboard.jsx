import { motion } from 'framer-motion';
import { TrendingUp, Award, MapPin, Bell } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen p-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-4xl font-medium text-slate-900 mb-8"
        >
          Welcome to Dashboard
        </motion.h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: <TrendingUp />, title: 'Reports', value: '24', color: 'teal' },
            { icon: <Award />, title: 'Impact Score', value: '1,250', color: 'green' },
            { icon: <MapPin />, title: 'Active Tasks', value: '5', color: 'primary' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 shadow-lg"
            >
              <div className={`w-12 h-12 ${stat.color === 'primary' || stat.color === 'teal' ? 'bg-teal-100 text-primary' : `bg-${stat.color}-100 text-${stat.color}-600`} rounded-xl flex items-center justify-center mb-4`}>
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-slate-600">{stat.title}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-3xl p-8"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-4 shadow-md flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <Bell className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">New report submitted</div>
                    <div className="text-sm text-slate-500">2 hours ago</div>
                  </div>
                </div>
                <button className="text-primary hover:text-teal-700 font-medium">
                  View
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
