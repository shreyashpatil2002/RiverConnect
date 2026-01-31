import express from 'express';
import { protect, superAdminOnly } from '../middleware/auth.js';
import {
  getDashboardStats,
  getPendingVerifications,
  verifyOrganization,
  getAllUsers,
  getAllReports,
  getAllTasks,
  deleteUser,
  deleteReport
} from '../controllers/admin.controller.js';

const router = express.Router();

router.use(protect, superAdminOnly); // All routes require super admin

router.get('/dashboard', getDashboardStats);
router.get('/pending-verifications', getPendingVerifications);
router.put('/verify-organization/:id', verifyOrganization);
router.get('/users', getAllUsers);
router.get('/reports', getAllReports);
router.get('/tasks', getAllTasks);
router.delete('/users/:id', deleteUser);
router.delete('/reports/:id', deleteReport);

export default router;
