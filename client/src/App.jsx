import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import CitizenDashboard from './pages/CitizenDashboard';
import OrganizationDashboard from './pages/OrganizationDashboard';
import ReportForm from './pages/ReportForm';
import NotFound from './pages/NotFound';

const DashboardRouter = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  // Route based on user role
  if (user.role === 'citizen') {
    return <CitizenDashboard />;
  } else if (['ngo', 'government', 'volunteer', 'ecoclub'].includes(user.role)) {
    return <OrganizationDashboard />;
  }
  
  return <CitizenDashboard />;
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <div className="min-h-screen relative overflow-hidden bg-slate-50">
            {/* Animated Background Gradient */}
            <div className="fixed inset-0 -z-10 hero-gradient"></div>

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardRouter />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/report" 
              element={
                <ProtectedRoute roles={['citizen']}>
                  <ReportForm />
                </ProtectedRoute>
              } 
            />

            {/* 404 Not Found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
