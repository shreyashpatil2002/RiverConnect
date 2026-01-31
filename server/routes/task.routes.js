import express from 'express';
import { protect, organizationOnly } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  getTasks,
  getTask,
  acceptTask,
  rejectTask,
  updateTaskProgress,
  completeTask,
  getMyTasks
} from '../controllers/task.controller.js';

const router = express.Router();

router.use(protect); // All routes require authentication

router.get('/my-tasks', organizationOnly, getMyTasks);

router.route('/')
  .get(getTasks);

router.route('/:id')
  .get(getTask);

router.put('/:id/accept', organizationOnly, acceptTask);
router.put('/:id/reject', organizationOnly, rejectTask);
router.put('/:id/progress', organizationOnly, updateTaskProgress);
router.put('/:id/complete', organizationOnly, upload.array('afterImages', 5), completeTask);

export default router;
