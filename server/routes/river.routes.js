import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getRivers,
  getRiver,
  createRiver,
  updateRiver,
  deleteRiver,
  getRiverHealth
} from '../controllers/river.controller.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getRivers)
  .post(createRiver);

router.get('/:id/health', getRiverHealth);

router.route('/:id')
  .get(getRiver)
  .put(updateRiver)
  .delete(deleteRiver);

export default router;
