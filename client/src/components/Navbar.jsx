import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Droplets, Menu, X, LogOut, User, LayoutDashboard, MapPin, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinks = user
    ? [
        { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { to: '/reports', label: 'Reports', icon: <MapPin className="w-4 h-4" /> },
        { to: '/recognition', label: 'Recognition', icon: <Award className="w-4 h-4" /> },
      ]
    : [];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to={user ? '/dashboard' : '/'}>
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="bg-primary p-2 rounded-xl transition-transform group-hover:rotate-12">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">River<span className="text-primary">Connect</span></span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <div className="flex items-center space-x-2 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
                  {link.icon}
                  <span>{link.label}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* User Menu / Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-3 bg-white px-4 py-2 rounded-xl border-2 border-slate-200 hover:border-primary hover:shadow-md transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-semibold text-slate-800">{user.name}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 glass-card rounded-xl shadow-xl py-2">
                      <Link to="/profile" onClick={() => setShowUserMenu(false)}>
                        <div className="px-4 py-2 hover:bg-teal-50 flex items-center space-x-2 cursor-pointer text-slate-700 hover:text-primary">
                          <User className="w-4 h-4" />
                          <span>Profile</span>
                        </div>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 hover:bg-red-50 flex items-center space-x-2 text-red-600"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
              </div>
            ) : (
              <>
                <Link to="/login">
                  <button className="btn-secondary hover:shadow-md transition-all">
                    Sign In
                  </button>
                </Link>
                <Link to="/register">
                  <button className="btn-primary hover:shadow-md transition-all">
                    Get Started
                  </button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-700 hover:text-primary transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-100">
            <div className="py-4 space-y-2">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} onClick={() => setIsOpen(false)}>
                  <div className="flex items-center space-x-2 px-4 py-2 hover:bg-teal-50 rounded-lg text-slate-700 hover:text-primary">
                    {link.icon}
                    <span>{link.label}</span>
                  </div>
                </Link>
              ))}
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setIsOpen(false)}>
                    <div className="flex items-center space-x-2 px-4 py-2 hover:bg-teal-50 rounded-lg text-slate-700 hover:text-primary">
                      <User className="w-4 h-4" />
                      <span>Profile</span>
                    </div>
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-red-50 rounded-lg text-red-600"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <div className="space-y-2 pt-2 px-4">
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <button className="btn-secondary w-full">Sign In</button>
                  </Link>
                  <Link to="/register" onClick={() => setIsOpen(false)}>
                    <button className="btn-primary w-full">Get Started</button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
