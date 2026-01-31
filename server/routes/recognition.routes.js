import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getRecognitions,
  getRecognition,
  getFeaturedRecognitions
} from '../controllers/recognition.controller.js';

const router = express.Router();

router.use(protect);

router.get('/featured', getFeaturedRecognitions);

router.route('/')
  .get(getRecognitions);

router.route('/:id')
  .get(getRecognition);

export default router;
