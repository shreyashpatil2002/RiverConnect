import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  role: {
    type: String,
    enum: ['citizen', 'ngo', 'government', 'volunteer', 'ecoclub', 'superadmin'],
    default: 'citizen'
  },
  phone: {
    type: String,
    match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number']
  },
  avatar: {
    type: String,
    default: 'default-avatar.png'
  },
  
  // Organization-specific fields
  organizationName: {
    type: String,
    required: function() {
      return ['ngo', 'government', 'volunteer', 'ecoclub'].includes(this.role);
    }
  },
  areaOfOperation: {
    type: String,
    required: function() {
      return ['ngo', 'government', 'volunteer', 'ecoclub'].includes(this.role);
    }
  },
  pollutionTypesHandled: [{
    type: String,
    enum: ['plastic', 'chemical', 'sewage', 'festival', 'all']
  }],
  contactInfo: {
    type: String
  },
  verificationDocuments: [{
    filename: String,
    path: String,
    uploadedAt: Date
  }],
  
  // Status fields
  verified: {
    type: Boolean,
    default: false
  },
  active: {
    type: Boolean,
    default: false
  },
  
  // Statistics
  reportsSubmitted: {
    type: Number,
    default: 0
  },
  tasksCompleted: {
    type: Number,
    default: 0
  },
  impactScore: {
    type: Number,
    default: 0
  },
  
  // Password reset
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true
});

// Encrypt password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match password
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Generate JWT token
userSchema.methods.getSignedJwtToken = function() {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// Auto-verify citizens
userSchema.pre('save', function(next) {
  if (this.isNew && this.role === 'citizen') {
    this.verified = true;
    this.active = true;
  }
  next();
});

const User = mongoose.model('User', userSchema);

export default User;
