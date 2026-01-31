import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  riverName: {
    type: String,
    required: [true, 'Please provide river name'],
    trim: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: [true, 'Please provide location coordinates']
    },
    address: {
      type: String
    }
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  images: [{
    filename: String,
    path: String,
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  videos: [{
    filename: String,
    path: String,
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // AI Detection Results
  pollutionType: {
    type: String,
    enum: ['plastic', 'chemical', 'sewage', 'festival', 'mixed', 'unknown'],
    required: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high'],
    required: true
  },
  aiConfidence: {
    type: Number,
    min: 0,
    max: 100
  },
  isGenuine: {
    type: Boolean,
    default: true
  },
  aiAnalysis: {
    detectedObjects: [String],
    colorAnalysis: String,
    analysisTimestamp: Date
  },
  
  // Reporter information
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'assigned', 'in-progress', 'completed', 'rejected'],
    default: 'pending'
  },
  
  // Assignment
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  assignedAt: {
    type: Date
  },
  
  // Visibility
  isPublic: {
    type: Boolean,
    default: true
  },
  
  // Additional metadata
  weatherConditions: String,
  waterQuality: {
    ph: Number,
    temperature: Number,
    turbidity: String
  }
}, {
  timestamps: true
});

// Create geospatial index
reportSchema.index({ location: '2dsphere' });

// Index for faster queries
reportSchema.index({ status: 1, createdAt: -1 });
reportSchema.index({ reportedBy: 1 });
reportSchema.index({ riverName: 1 });

const Report = mongoose.model('Report', reportSchema);

export default Report;
