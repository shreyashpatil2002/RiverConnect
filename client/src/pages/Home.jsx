import { Link } from 'react-router-dom';
import { Droplets, Waves, TrendingUp, Award, ArrowRight, Sparkles, Shield, Users, MapPin } from 'lucide-react';
import Footer from '../components/Footer';

const Home = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'AI Detection',
      desc: 'Advanced AI analyzes pollution severity and type automatically from your photos.',
      color: 'bg-teal-500',
    },
    {
      icon: TrendingUp,
      title: 'Smart Matching',
      desc: 'Intelligent algorithm matches reports with the right organizations for quick action.',
      color: 'bg-blue-500',
    },
    {
      icon: Award,
      title: 'Recognition',
      desc: 'Earn badges and recognition for your environmental contributions.',
      color: 'bg-green-500',
    },
    {
      icon: Shield,
      title: 'Verified Reports',
      desc: 'Multi-step verification ensures accurate and actionable pollution reports.',
      color: 'bg-purple-500',
    },
    {
      icon: Users,
      title: 'Community',
      desc: 'Connect with volunteers, NGOs, and government bodies working for clean rivers.',
      color: 'bg-orange-500',
    },
    {
      icon: MapPin,
      title: 'Real-time Tracking',
      desc: 'Track cleanup progress in real-time with GPS-enabled monitoring.',
      color: 'bg-pink-500',
    },
  ];

  const stats = [
    { value: '15,000+', label: 'Reports Submitted', icon: '📊' },
    { value: '3,200+', label: 'Cleanups Completed', icon: '✅' },
    { value: '500+', label: 'Rivers Monitored', icon: '🌊' },
    { value: '50+', label: 'Partner Organizations', icon: '🤝' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-primary p-2 rounded-xl transition-transform group-hover:scale-105">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                River<span className="text-primary">Connect</span>
              </span>
            </Link>

            <div className="hidden md:flex space-x-8">
              {['Features', 'About', 'Impact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="flex space-x-3">
              <Link to="/login">
                <button className="btn-secondary">Sign In</button>
              </Link>
              <Link to="/register">
                <button className="btn-primary">Get Started</button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-teal-50 border border-teal-100 text-primary px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">AI-Powered River Protection</span>
              </div>

              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium mb-6 leading-tight text-slate-900">
                Clean Rivers,
                <br />
                <span className="text-primary">Bright Future</span>
              </h1>

              <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
                Join thousands making a difference. Report pollution, coordinate cleanups, 
                and restore our rivers with AI-powered detection and smart matching.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link to="/register">
                  <button className="btn-primary text-lg px-8 py-4 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-shadow">
                    Start Your Impact
                    <ArrowRight className="ml-2 w-5 h-5 inline" />
                  </button>
                </Link>
                <button className="btn-secondary text-lg px-8 py-4">
                  Watch Demo
                </button>
              </div>

              {/* Inline Stats */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { value: '15K+', label: 'Reports' },
                  { value: '3K+', label: 'Cleanups' },
                  { value: '98%', label: 'Success' },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-slate-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative hidden lg:block">
              <div className="glass-card rounded-3xl p-8 shadow-2xl">
                <div className="space-y-4">
                  {/* Dashboard Preview */}
                  <div className="bg-primary rounded-2xl p-6 text-white">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-sm opacity-80">Active Cleanups</div>
                        <div className="text-4xl font-bold">247</div>
                      </div>
                      <Waves className="w-12 h-12 opacity-80" />
                    </div>
                    <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-white rounded-full" />
                    </div>
                  </div>

                  {/* Activity Items */}
                  {[
                    { icon: '🌊', title: 'Ganga Cleanup', status: 'In Progress', color: 'text-blue-500' },
                    { icon: '✅', title: 'Yamuna Report', status: 'Verified', color: 'text-green-500' },
                    { icon: '🎯', title: 'Narmada Task', status: 'Assigned', color: 'text-purple-500' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-slate-100"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{item.icon}</div>
                        <div>
                          <div className="font-semibold text-slate-900">{item.title}</div>
                          <div className={`text-sm ${item.color}`}>{item.status}</div>
                        </div>
                      </div>
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/20 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-teal-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-slate-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Everything you need to report pollution and coordinate cleanups effectively
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 hover:shadow-xl transition-shadow group"
              >
                <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="about" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-600">
              Three simple steps to make an impact
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Report Pollution',
                desc: 'Spot pollution? Snap a photo, mark the location, and submit your report in seconds.',
                icon: '📸',
              },
              {
                step: '02',
                title: 'AI Analysis',
                desc: 'Our AI analyzes the pollution type and severity, then matches it with the right organization.',
                icon: '🤖',
              },
              {
                step: '03',
                title: 'Cleanup & Verify',
                desc: 'Organizations take action, complete the cleanup, and you get recognized for your contribution.',
                icon: '🏆',
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-6xl mb-4">{item.icon}</div>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="impact" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-cyan-50 opacity-50"></div>
          
          <div className="relative z-10">
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-slate-900 mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Join our community of river protectors and start making an impact today. It's free to get started.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register">
                <button className="btn-primary text-lg px-10 py-4">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5 inline" />
                </button>
              </Link>
              <Link to="/login">
                <button className="btn-secondary text-lg px-10 py-4">
                  Sign In
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
