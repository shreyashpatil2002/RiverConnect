import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Upload, AlertCircle, Send } from 'lucide-react';
import reportService from '../services/reportService';
import Navbar from '../components/Navbar';
import { useToast } from '../components';

const ReportForm = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    riverName: '',
    location: { lat: '', lng: '' },
    description: '',
    pollutionType: '',
    severity: 'moderate',
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const pollutionTypes = [
    { value: 'plastic', label: 'Plastic Waste', icon: '🥤' },
    { value: 'chemical', label: 'Chemical Pollution', icon: '⚗️' },
    { value: 'sewage', label: 'Sewage/Waste Water', icon: '💧' },
    { value: 'festival', label: 'Festival Waste', icon: '🎊' },
    { value: 'industrial', label: 'Industrial Waste', icon: '🏭' },
    { value: 'other', label: 'Other', icon: '📋' },
  ];

  const severityLevels = [
    { value: 'low', label: 'Low', color: 'green' },
    { value: 'moderate', label: 'Moderate', color: 'yellow' },
    { value: 'high', label: 'High', color: 'orange' },
    { value: 'critical', label: 'Critical', color: 'red' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'lat' || name === 'lng') {
      setFormData({ ...formData, location: { ...formData.location, [name]: value } });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages([...images, ...files]);
    
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setPreviews([...previews, ...newPreviews]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            location: {
              lat: position.coords.latitude.toFixed(6),
              lng: position.coords.longitude.toFixed(6),
            },
          });
        },
        (error) => {
          toast.warning('Unable to get your location. Please enter manually.');
        }
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate coordinates as non-empty strings
    const latStr = formData.location.lat?.toString().trim();
    const lngStr = formData.location.lng?.toString().trim();
    if (!latStr || !lngStr) {
      toast.error('Latitude and longitude are required.');
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      data.append('riverName', formData.riverName);
      data.append('description', formData.description);
      data.append('pollutionType', formData.pollutionType);
      data.append('severity', formData.severity);
      data.append('location', JSON.stringify({
        type: 'Point',
        coordinates: [lngStr, latStr],
      }));

      images.forEach((image) => {
        data.append('media', image);
      });

      await reportService.createReport(data);
      toast.success('Report submitted successfully! AI is analyzing your report.');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="pt-28 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl font-medium text-slate-900 mb-2">Report Pollution</h1>
            <p className="text-slate-600">Help us keep our rivers clean by reporting pollution</p>
          </div>

          <div className="glass-card rounded-3xl p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* River Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  River Name *
                </label>
                <input
                  type="text"
                  name="riverName"
                  value={formData.riverName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., Ganga, Yamuna, Narmada"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Location *
                </label>
                <div className="grid md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="lat"
                    value={formData.location.lat}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Latitude"
                    required
                  />
                  <input
                    type="text"
                    name="lng"
                    value={formData.location.lng}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Longitude"
                    required
                  />
                  <button
                    type="button"
                    onClick={getCurrentLocation}
                    className="btn-secondary flex items-center justify-center hover:shadow-md transition-all"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Use My Location
                  </button>
                </div>
              </div>

              {/* Pollution Type */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Pollution Type *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {pollutionTypes.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, pollutionType: type.value })}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
                        formData.pollutionType === type.value
                          ? 'border-primary bg-teal-50 shadow-md'
                          : 'border-slate-200 bg-white hover:border-primary/50'
                      }`}
                    >
                      <div className="text-2xl mb-1">{type.icon}</div>
                      <div className="text-sm font-medium">{type.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Severity */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Severity Level *
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {severityLevels.map((level) => (
                    <button
                      key={level.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, severity: level.value })}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
                        formData.severity === level.value
                          ? `border-${level.color}-500 bg-${level.color}-50`
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="font-medium text-sm">{level.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="input-field resize-none"
                  placeholder="Describe the pollution in detail..."
                  required
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Upload Images *
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-primary transition-colors">
                  <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <label className="cursor-pointer">
                    <span className="btn-primary">Choose Files</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                  <p className="text-sm text-slate-500 mt-2">PNG, JPG up to 10MB each</p>
                </div>

                {/* Image Previews */}
                {previews.length > 0 && (
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    {previews.map((preview, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-32 object-cover rounded-xl"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Info Box */}
              <div className="bg-teal-50 border-l-4 border-primary p-4 rounded-lg">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-primary mr-3 mt-0.5" />
                  <div>
                    <p className="text-sm text-slate-900 font-semibold">AI-Powered Analysis</p>
                    <p className="text-sm text-slate-700 mt-1">
                      Your report will be analyzed by AI and automatically assigned to the most suitable organization for cleanup.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={
                  loading ||
                  !formData.riverName.trim() ||
                  !formData.pollutionType.trim() ||
                  !formData.description.trim() ||
                  !formData.location.lat?.toString().trim() ||
                  !formData.location.lng?.toString().trim()
                }
                className="btn-primary w-full text-lg py-4 disabled:opacity-50 hover:shadow-lg transition-all"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
                ) : (
                  <>
                    Submit Report
                    <Send className="ml-2 w-5 h-5 inline" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportForm;
