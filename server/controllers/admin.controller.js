import User from '../models/User.model.js';
import Report from '../models/Report.model.js';
import Task from '../models/Task.model.js';
import River from '../models/River.model.js';
import Recognition from '../models/Recognition.model.js';
import logger from '../utils/logger.js';

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/SuperAdmin
export const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalOrganizations,
      totalReports,
      totalTasks,
      completedTasks,
      pendingVerifications,
      totalRivers
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: { $in: ['ngo', 'government', 'volunteer', 'ecoclub'] }, active: true }),
      Report.countDocuments(),
      Task.countDocuments(),
      Task.countDocuments({ status: 'completed' }),
      User.countDocuments({ role: { $in: ['ngo', 'government', 'volunteer', 'ecoclub'] }, verified: false }),
      River.countDocuments()
    ]);

    // Get recent activity
    const recentReports = await Report.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('reportedBy', 'name');

    const recentTasks = await Task.find({ status: 'completed' })
      .sort({ completedAt: -1 })
      .limit(5)
      .populate('assignedTo', 'name organizationName');

    // Get pollution type distribution
    const pollutionStats = await Report.aggregate([
      { $group: { _id: '$pollutionType', count: { $sum: 1 } } }
    ]);

    // Get river health stats
    const riverHealthStats = await River.aggregate([
      { $group: { _id: '$currentStatus', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalUsers,
          totalOrganizations,
          totalReports,
          totalTasks,
          completedTasks,
          pendingVerifications,
          totalRivers
        },
        recentActivity: {
          reports: recentReports,
          tasks: recentTasks
        },
        statistics: {
          pollutionTypes: pollutionStats,
          riverHealth: riverHealthStats
        }
      }
    });
  } catch (error) {
    logger.error('Dashboard stats error:', error);
    next(error);
  }
};

// @desc    Get pending organization verifications
// @route   GET /api/admin/pending-verifications
// @access  Private/SuperAdmin
export const getPendingVerifications = async (req, res, next) => {
  try {
    const pendingOrgs = await User.find({
      role: { $in: ['ngo', 'government', 'volunteer', 'ecoclub'] },
      verified: false
    }).select('-password');

    res.status(200).json({
      success: true,
      count: pendingOrgs.length,
      data: pendingOrgs
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify/Reject organization
// @route   PUT /api/admin/verify-organization/:id
// @access  Private/SuperAdmin
export const verifyOrganization = async (req, res, next) => {
  try {
    const { approve } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Organization not found'
      });
    }

    if (!['ngo', 'government', 'volunteer', 'ecoclub'].includes(user.role)) {
      return res.status(400).json({
        success: false,
        message: 'User is not an organization'
      });
    }

    if (approve) {
      user.verified = true;
      user.active = true;
      await user.save();

      res.status(200).json({
        success: true,
        message: 'Organization approved successfully',
        data: user
      });
    } else {
      // Reject and delete
      await user.deleteOne();

      res.status(200).json({
        success: true,
        message: 'Organization rejected and removed',
        data: {}
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/SuperAdmin
export const getAllUsers = async (req, res, next) => {
  try {
    const { role, active, page = 1, limit = 20 } = req.query;

    const query = {};
    if (role) query.role = role;
    if (active !== undefined) query.active = active === 'true';

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      count: users.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reports
// @route   GET /api/admin/reports
// @access  Private/SuperAdmin
export const getAllReports = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const query = {};
    if (status) query.status = status;

    const reports = await Report.find(query)
      .populate('reportedBy', 'name email')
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

// @desc    Get all tasks
// @route   GET /api/admin/tasks
// @access  Private/SuperAdmin
export const getAllTasks = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const query = {};
    if (status) query.status = status;

    const tasks = await Task.find(query)
      .populate('report', 'riverName pollutionType severity')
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

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/SuperAdmin
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent deleting superadmins
    if (user.role === 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Cannot delete super admin'
      });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete report
// @route   DELETE /api/admin/reports/:id
// @access  Private/SuperAdmin
export const deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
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
