import Report from '../models/Report.model.js';
import User from '../models/User.model.js';
import Task from '../models/Task.model.js';
import { analyzePolluationWithAI } from '../utils/aiDetection.js';
import { autoAssignTask } from '../utils/smartMatching.js';
import sendEmail from '../utils/sendEmail.js';
import logger from '../utils/logger.js';

// @desc    Create new pollution report
// @route   POST /api/reports
// @access  Private
export const createReport = async (req, res, next) => {
  try {
    const { riverName, location, description } = req.body;

    // Process uploaded files
    const images = [];
    const videos = [];

    if (req.files) {
      req.files.forEach(file => {
        const fileData = {
          filename: file.filename,
          path: file.path,
          url: `/uploads/reports/${file.filename}`
        };

        if (file.mimetype.startsWith('image/')) {
          images.push(fileData);
        } else if (file.mimetype.startsWith('video/')) {
          videos.push(fileData);
        }
      });
    }

    if (images.length === 0 && videos.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least one image or video'
      });
    }

    // AI Analysis
    const aiAnalysis = await analyzePolluationWithAI(images[0]?.path, description);

    if (!aiAnalysis.isGenuine) {
      return res.status(400).json({
        success: false,
        message: 'AI verification failed. Report appears to be invalid or fake.'
      });
    }

    // Create report
    const report = await Report.create({
      riverName,
      location: {
        type: 'Point',
        coordinates: [parseFloat(location.longitude), parseFloat(location.latitude)],
        address: location.address
      },
      description,
      images,
      videos,
      pollutionType: aiAnalysis.pollutionType,
      severity: aiAnalysis.severity,
      aiConfidence: aiAnalysis.confidence,
      isGenuine: aiAnalysis.isGenuine,
      aiAnalysis: aiAnalysis.details,
      reportedBy: req.user.id,
      status: 'pending'
    });

    // Update user statistics
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { reportsSubmitted: 1, impactScore: 10 }
    });

    // Auto-assign to organization using Smart Matching
    const task = await autoAssignTask(report);

    // Send email notification to assigned organization
    if (task) {
      const organization = await User.findById(task.assignedTo);
      if (organization && organization.email) {
        await sendEmail({
          email: organization.email,
          subject: `New Cleanup Task Assigned - ${riverName}`,
          message: `You have been assigned a new cleanup task for ${riverName}. 
          Location: ${location.address || 'See map'}
          Pollution Type: ${aiAnalysis.pollutionType}
          Severity: ${aiAnalysis.severity}
          
          Please login to your dashboard to view details and accept the task.`,
          html: `<h2>New Cleanup Task Assigned</h2>
          <p>You have been assigned a new cleanup task:</p>
          <ul>
            <li><strong>River:</strong> ${riverName}</li>
            <li><strong>Location:</strong> ${location.address || 'See map'}</li>
            <li><strong>Pollution Type:</strong> ${aiAnalysis.pollutionType}</li>
            <li><strong>Severity:</strong> ${aiAnalysis.severity}</li>
            <li><strong>AI Confidence:</strong> ${aiAnalysis.confidence}%</li>
          </ul>
          <p>Please login to your dashboard to view full details and accept the task.</p>`
        });
      }
    }

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully! AI analysis complete and task assigned.',
      data: report,
      task: task,
      aiAnalysis: {
        pollutionType: aiAnalysis.pollutionType,
        severity: aiAnalysis.severity,
        confidence: aiAnalysis.confidence
      }
    });

  } catch (error) {
    logger.error('Create report error:', error);
    next(error);
  }
};

// @desc    Get all reports
// @route   GET /api/reports
// @access  Private
export const getReports = async (req, res, next) => {
  try {
    const { status, severity, pollutionType, riverName, page = 1, limit = 10 } = req.query;

    // Build query
    const query = {};
    if (status) query.status = status;
    if (severity) query.severity = severity;
    if (pollutionType) query.pollutionType = pollutionType;
    if (riverName) query.riverName = new RegExp(riverName, 'i');

    const reports = await Report.find(query)
      .populate('reportedBy', 'name email role')
      .populate('assignedTo', 'name organizationName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Report.countDocuments(query);

    res.status(200).json({
      success: true,
      count: reports.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: reports
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single report
// @route   GET /api/reports/:id
// @access  Private
export const getReport = async (req, res, next) => {
  try {
    const report = await Report.findById(req.params.id)
      .populate('reportedBy', 'name email role phone')
      .populate('assignedTo', 'name organizationName contactInfo');

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.status(200).json({
      success: true,
      data: report
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my reports
// @route   GET /api/reports/my-reports
// @access  Private
export const getMyReports = async (req, res, next) => {
  try {
    const reports = await Report.find({ reportedBy: req.user.id })
      .populate('assignedTo', 'name organizationName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get nearby reports
// @route   GET /api/reports/nearby?longitude=&latitude=&distance=
// @access  Private
export const getNearbyReports = async (req, res, next) => {
  try {
    const { longitude, latitude, distance = 10000 } = req.query; // distance in meters

    if (!longitude || !latitude) {
      return res.status(400).json({
        success: false,
        message: 'Please provide longitude and latitude'
      });
    }

    const reports = await Report.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: parseInt(distance)
        }
      }
    }).populate('reportedBy', 'name');

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update report
// @route   PUT /api/reports/:id
// @access  Private
export const updateReport = async (req, res, next) => {
  try {
    let report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    // Check ownership
    if (report.reportedBy.toString() !== req.user.id && req.user.role !== 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this report'
      });
    }

    report = await Report.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: report
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete report
// @route    DELETE /api/reports/:id
// @access  Private
export const deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    // Check ownership
    if (report.reportedBy.toString() !== req.user.id && req.user.role !== 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this report'
      });
    }

    await report.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Report deleted successfully',
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
