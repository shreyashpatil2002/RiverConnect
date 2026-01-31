import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, Mail, Lock, Building, MapPin, Phone, 
  Droplets, ChevronRight, Eye, EyeOff, Check, ChevronLeft 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components';

const roles = [
  { value: 'citizen', label: 'Citizen', icon: '👤', desc: 'Report pollution' },
  { value: 'ngo', label: 'NGO', icon: '🤝', desc: 'Lead cleanups' },
  { value: 'government', label: 'Government', icon: '🏛️', desc: 'Official action' },
  { value: 'volunteer', label: 'Volunteer', icon: '💪', desc: 'Join efforts' },
  { value: 'ecoclub', label: 'Eco Club', icon: '🌱', desc: 'Student groups' },
];

const Register = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    organizationName: '',
    address: '',
    contactInfo: '',
  });
  const navigate = useNavigate();
  const { register } = useAuth();
  const toast = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: role,
      };
      
      if (isOrganization) {
        userData.organizationName = formData.organizationName;
        userData.address = formData.address;
        userData.contactInfo = formData.contactInfo;
      }
      
      await register(userData);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const isOrganization = ['ngo', 'government', 'volunteer', 'ecoclub'].includes(role);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-slate-50">
      {/* Hero Gradient Background */}
      <div className="absolute inset-0 -z-10 hero-gradient"></div>

      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="bg-primary rounded-xl p-4 shadow-2xl">
            <Droplets className="w-10 h-10 text-white" />
          </div>
        </div>

        <div className="text-center mb-6">
          <h1 className="font-serif text-4xl font-medium text-slate-900 mb-2">
            Join RiverConnect
          </h1>
          <p className="text-slate-600">Start making a difference today</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-lg transition-all duration-300 ${
                    step >= s 
                      ? 'bg-primary text-white scale-110' 
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 2 && (
                  <div
                    className={`h-1 mx-2 transition-all duration-300 ${
                      step > s ? 'w-20 bg-primary' : 'w-10 bg-slate-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Registration Form */}
        <div className="glass-card rounded-3xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Choose Your Role</h2>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {roles.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setRole(r.value)}
                      className={`p-4 rounded-2xl border-2 transition-all duration-200 hover:shadow-md ${
                        role === r.value
                          ? 'border-primary bg-teal-50 shadow-lg'
                          : 'border-slate-200 bg-white hover:border-primary/50'
                      }`}
                    >
                      <div className="text-3xl mb-2">{r.icon}</div>
                      <div className="font-semibold text-slate-800">{r.label}</div>
                      <div className="text-xs text-slate-500 mt-1">{r.desc}</div>
                      {role === r.value && (
                        <div className="mt-2">
                          <Check className="w-5 h-5 text-primary mx-auto" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => role && setStep(2)}
                  disabled={!role}
                  className="btn-primary w-full mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ChevronRight className="ml-2 w-5 h-5 inline" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Details</h2>

                <div className="grid md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input-field pl-11"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field pl-11"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="input-field pl-11 pr-11"
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="input-field pl-11"
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>

                  {/* Organization Fields */}
                  {isOrganization && (
                    <>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Organization Name
                        </label>
                        <div className="relative">
                          <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                          <input
                            type="text"
                            name="organizationName"
                            value={formData.organizationName}
                            onChange={handleChange}
                            className="input-field pl-11"
                            placeholder="Your Organization"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Address
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="input-field pl-11"
                            placeholder="City, State"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Contact Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                          <input
                            type="tel"
                            name="contactInfo"
                            value={formData.contactInfo}
                            onChange={handleChange}
                            className="input-field pl-11"
                            placeholder="+91 1234567890"
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary flex-1 flex items-center justify-center"
                  >
                    <ChevronLeft className="mr-2 w-5 h-5" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary flex-1"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
                    ) : (
                      <>
                        Create Account
                        <ChevronRight className="ml-2 w-5 h-5 inline" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Login Link */}
        <p className="text-center mt-6 text-slate-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-primary hover:text-teal-700 font-semibold hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
