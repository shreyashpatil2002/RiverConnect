import mongoose from 'mongoose';

const recognitionSchema = new mongoose.Schema({
  task: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task',
    required: true
  },
  report: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Report',
    required: true
  },
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // River information
  riverName: {
    type: String,
    required: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: [Number],
    address: String
  },
  
  // Cleanup details
  pollutionType: {
    type: String,
    enum: ['plastic', 'chemical', 'sewage', 'festival', 'mixed']
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high']
  },
  
  // Images
  beforeImages: [{
    filename: String,
    path: String,
    url: String
  }],
  afterImages: [{
    filename: String,
    path: String,
    url: String
  }],
  
  // AI Verification
  verificationScore: {
    type: Number,
    min: 0,
    max: 100
  },
  pollutionReduction: {
    type: Number,
    min: 0,
    max: 100
  },
  
  // Impact metrics
  wasteCollected: {
    amount: Number,
    unit: String
  },
  teamSize: Number,
  hoursSpent: Number,
  
  // Recognition details
  completedAt: {
    type: Date,
    required: true
  },
  recognizedAt: {
    type: Date,
    default: Date.now
  },
  
  // Public visibility
  isPublic: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  
  // Social engagement
  likes: {
    type: Number,
    default: 0
  },
  shares: {
    type: Number,
    default: 0
  },
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    message: String,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Awards/Badges
  badges: [{
    type: String,
    enum: ['first-cleanup', 'speed-demon', 'eco-warrior', 'river-guardian', 'cleanup-champion']
  }],
  
  // Additional notes
  organizationNote: String,
  adminNote: String
}, {
  timestamps: true
});

// Indexes
recognitionSchema.index({ organization: 1, completedAt: -1 });
recognitionSchema.index({ riverName: 1 });
recognitionSchema.index({ completedAt: -1 });
recognitionSchema.index({ featured: 1, likes: -1 });

const Recognition = mongoose.model('Recognition', recognitionSchema);

export default Recognition;
