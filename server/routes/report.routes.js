import express from 'express';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  createReport,
  getReports,
  getReport,
  updateReport,
  deleteReport,
  getMyReports,
  getNearbyReports
} from '../controllers/report.controller.js';

const router = express.Router();

router.use(protect); // All routes require authentication

router.route('/')
  .get(getReports)
  .post(upload.array('media', 5), createReport);

router.get('/my-reports', getMyReports);
router.get('/nearby', getNearbyReports);

router.route('/:id')
  .get(getReport)
  .put(updateReport)
  .delete(deleteReport);

export default router;
