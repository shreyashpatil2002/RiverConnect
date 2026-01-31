import mongoose from 'mongoose';

const riverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide river name'],
    unique: true,
    trim: true
  },
  alternateNames: [String],
  location: {
    type: {
      type: String,
      enum: ['Polygon', 'LineString'],
      default: 'LineString'
    },
    coordinates: {
      type: [[[Number]]], // For Polygon or [[Number]] for LineString
      required: true
    }
  },
  region: {
    state: String,
    district: String,
    city: String,
    country: {
      type: String,
      default: 'India'
    }
  },
  
  // Health metrics
  healthScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 50
  },
  currentStatus: {
    type: String,
    enum: ['clean', 'moderate', 'severe'],
    default: 'moderate'
  },
  
  // History
  history: [{
    status: {
      type: String,
      enum: ['clean', 'moderate', 'severe']
    },
    score: Number,
    timestamp: {
      type: Date,
      default: Date.now
    },
    notes: String
  }],
  
  // Statistics
  totalReports: {
    type: Number,
    default: 0
  },
  completedCleanups: {
    type: Number,
    default: 0
  },
  pendingReports: {
    type: Number,
    default: 0
  },
  
  // Water quality parameters
  waterQuality: {
    ph: Number,
    dissolvedOxygen: Number,
    biochemicalOxygenDemand: Number,
    temperature: Number,
    turbidity: String,
    lastTested: Date
  },
  
  // Pollution hotspots
  hotspots: [{
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number]
    },
    description: String,
    severity: {
      type: String,
      enum: ['low', 'medium', 'high']
    }
  }],
  
  // Monitoring stations
  monitoringStations: [{
    name: String,
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number]
    },
    active: {
      type: Boolean,
      default: true
    }
  }],
  
  // Additional info
  length: Number, // in kilometers
  tributaries: [String],
  majorCities: [String],
  description: String,
  importance: String,
  
  // Management
  managedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  
  // Images
  images: [{
    filename: String,
    path: String,
    url: String,
    caption: String
  }],
  
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Geospatial indexes
riverSchema.index({ location: '2dsphere' });
riverSchema.index({ 'hotspots.location': '2dsphere' });

// Text index for search
riverSchema.index({ name: 'text', description: 'text' });

const River = mongoose.model('River', riverSchema);

export default River;
