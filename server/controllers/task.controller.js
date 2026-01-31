import Task from '../models/Task.model.js';
import Report from '../models/Report.model.js';
import Recognition from '../models/Recognition.model.js';
import User from '../models/User.model.js';
import River from '../models/River.model.js';
import { verifyCleanupWithAI } from '../utils/aiDetection.js';
import { reassignTask } from '../utils/smartMatching.js';
import sendEmail from '../utils/sendEmail.js';
import logger from '../utils/logger.js';

// @desc    Get tasks for organization
// @route   GET /api/tasks/my-tasks
// @access  Private (Organizations only)
export const getMyTasks = async (req, res, next) => {
  try {
    const { status } = req.query;

    const query = { assignedTo: req.user.id };
    if (status) query.status = status;

    const tasks = await Task.find(query)
      .populate('report', 'riverName location description pollutionType severity images')
      .sort({ priority: -1, assignedAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
export const getTasks = async (req, res, next) => {
  try {
    const { status, priority, page = 1, limit = 10 } = req.query;

    const query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const tasks = await Task.find(query)
      .populate('report', 'riverName location pollutionType severity')
      .populate('assignedTo', 'name organizationName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Task.countDocuments(query);

    res.status(200).json({
      success: true,
      count: tasks.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('report')
      .populate('assignedTo', 'name organizationName contactInfo')
      .populate('progressUpdates.updatedBy', 'name');

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Accept task
// @route   PUT /api/tasks/:id/accept
// @access  Private (Organizations only)
export const acceptTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Verify ownership
    if (task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to accept this task'
      });
    }

    if (task.status !== 'assigned') {
      return res.status(400).json({
        success: false,
        message: 'Task already accepted or completed'
      });
    }

    task.status = 'accepted';
    task.acceptedAt = new Date();
    await task.save();

    // Update report status
    await Report.findByIdAndUpdate(task.report, {
      status: 'in-progress'
    });

    res.status(200).json({
      success: true,
      message: 'Task accepted successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Reject task
// @route   PUT /api/tasks/:id/reject
// @access  Private (Organizations only)
export const rejectTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Verify ownership
    if (task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to reject this task'
      });
    }

    task.status = 'rejected';
    task.rejectedAt = new Date();
    task.rejectionReason = req.body.reason || 'Not specified';
    await task.save();

    // Reassign to another organization
    const reassignedTask = await reassignTask(task._id);

    res.status(200).json({
      success: true,
      message: 'Task rejected and reassigned to another organization',
      data: task,
      reassignedTo: reassignedTask?.assignedTo
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update task progress
// @route   PUT /api/tasks/:id/progress
// @access  Private (Organizations only)
export const updateTaskProgress = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Verify ownership
    if (task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this task'
      });
    }

    const progressUpdate = {
      message: req.body.message,
      updatedBy: req.user.id,
      timestamp: new Date()
    };

    task.progressUpdates.push(progressUpdate);
    
    if (task.status === 'accepted') {
      task.status = 'in-progress';
      task.startedAt = new Date();
    }

    await task.save();

    res.status(200).json({
      success: true,
      message: 'Progress updated successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Complete task with after images
// @route   PUT /api/tasks/:id/complete
// @access  Private (Organizations only)
export const completeTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('report');

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Verify ownership
    if (task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to complete this task'
      });
    }

    if (task.status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Task already completed'
      });
    }

    // Process uploaded after images
    const afterImages = [];
    if (req.files) {
      req.files.forEach(file => {
        afterImages.push({
          filename: file.filename,
          path: file.path,
          url: `/uploads/reports/${file.filename}`
        });
      });
    }

    if (afterImages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least one after-cleanup image'
      });
    }

    // AI Verification of cleanup
    const beforeImage = task.beforeImages[0]?.path;
    const afterImage = afterImages[0]?.path;
    
    const verification = await verifyCleanupWithAI(beforeImage, afterImage);

    if (!verification.isClean) {
      return res.status(400).json({
        success: false,
        message: 'AI verification shows pollution still present. Please ensure complete cleanup.',
        verificationScore: verification.verificationScore
      });
    }

    // Update task
    task.status = 'completed';
    task.completedAt = new Date();
    task.afterImages = afterImages;
    task.completionNotes = req.body.completionNotes;
    task.verificationScore = verification.verificationScore;
    task.pollutionReduction = verification.pollutionReduction;
    task.aiVerified = true;
    task.teamSize = req.body.teamSize;
    task.hoursSpent = req.body.hoursSpent;
    task.wasteCollected = {
      amount: req.body.wasteAmount,
      unit: req.body.wasteUnit
    };
    await task.save();

    // Update report status
    await Report.findByIdAndUpdate(task.report._id, {
      status: 'completed'
    });

    // Update user statistics
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { tasksCompleted: 1, impactScore: 20 }
    });

    // Create recognition
    const recognition = await Recognition.create({
      task: task._id,
      report: task.report._id,
      organization: req.user.id,
      riverName: task.report.riverName,
      location: task.report.location,
      pollutionType: task.report.pollutionType,
      severity: task.report.severity,
      beforeImages: task.beforeImages,
      afterImages: afterImages,
      verificationScore: verification.verificationScore,
      pollutionReduction: verification.pollutionReduction,
      wasteCollected: task.wasteCollected,
      teamSize: task.teamSize,
      hoursSpent: task.hoursSpent,
      completedAt: task.completedAt
    });

    // Update river health
    await updateRiverHealth(task.report.riverName, 'improvement');

    // Send success email to reporter
    const reporter = await User.findById(task.report.reportedBy);
    if (reporter && reporter.email) {
      await sendEmail({
        email: reporter.email,
        subject: `Cleanup Completed - ${task.report.riverName}`,
        message: `Great news! The pollution you reported at ${task.report.riverName} has been cleaned by ${req.user.organizationName}.
        
        Verification Score: ${verification.verificationScore}%
        Pollution Reduction: ${verification.pollutionReduction}%
        
        Thank you for making a difference!`,
        html: `<h2>Cleanup Completed!</h2>
        <p>Great news! The pollution you reported has been successfully cleaned.</p>
        <ul>
          <li><strong>River:</strong> ${task.report.riverName}</li>
          <li><strong>Cleaned by:</strong> ${req.user.organizationName}</li>
          <li><strong>Verification Score:</strong> ${verification.verificationScore}%</li>
          <li><strong>Pollution Reduction:</strong> ${verification.pollutionReduction}%</li>
        </ul>
        <p>Thank you for reporting and helping keep our rivers clean!</p>`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task completed successfully! Recognition created.',
      data: task,
      recognition: recognition,
      verification: {
        score: verification.verificationScore,
        pollutionReduction: verification.pollutionReduction
      }
    });
  } catch (error) {
    logger.error('Complete task error:', error);
    next(error);
  }
};

// Helper function to update river health
const updateRiverHealth = async (riverName, action) => {
  try {
    let river = await River.findOne({ name: riverName });
    
    if (!river) {
      // Create new river entry
      river = await River.create({
        name: riverName,
        location: { type: 'LineString', coordinates: [[0, 0]] },
        healthScore: 50,
        currentStatus: 'moderate'
      });
    }

    // Update health score
    if (action === 'improvement') {
      river.healthScore = Math.min(100, river.healthScore + 15);
      river.completedCleanups += 1;
    } else if (action === 'pollution') {
      river.healthScore = Math.max(0, river.healthScore - 10);
      river.totalReports += 1;
    }

    // Update status based on score
    if (river.healthScore >= 70) {
      river.currentStatus = 'clean';
    } else if (river.healthScore >= 40) {
      river.currentStatus = 'moderate';
    } else {
      river.currentStatus = 'severe';
    }

    // Add to history
    river.history.push({
      status: river.currentStatus,
      score: river.healthScore,
      timestamp: new Date()
    });

    await river.save();
  } catch (error) {
    logger.error('Update river health error:', error);
  }
};
