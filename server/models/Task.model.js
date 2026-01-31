import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  report: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Report',
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['assigned', 'accepted', 'in-progress', 'completed', 'rejected'],
    default: 'assigned'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  
  // Timeline
  assignedAt: {
    type: Date,
    default: Date.now
  },
  acceptedAt: {
    type: Date
  },
  startedAt: {
    type: Date
  },
  completedAt: {
    type: Date
  },
  rejectedAt: {
    type: Date
  },
  
  // Progress updates
  progressUpdates: [{
    message: String,
    images: [{
      filename: String,
      path: String,
      url: String
    }],
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Completion details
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
  completionNotes: String,
  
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
  aiVerified: {
    type: Boolean,
    default: false
  },
  
  // Resources
  teamSize: Number,
  hoursSpent: Number,
  wasteCollected: {
    amount: Number,
    unit: {
      type: String,
      enum: ['kg', 'tons', 'bags']
    }
  },
  
  // Rejection reason
  rejectionReason: String,
  
  // Feedback
  feedback: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }
}, {
  timestamps: true
});

// Indexes
taskSchema.index({ assignedTo: 1, status: 1 });
taskSchema.index({ report: 1 });
taskSchema.index({ status: 1, priority: -1 });

const Task = mongoose.model('Task', taskSchema);

export default Task;
