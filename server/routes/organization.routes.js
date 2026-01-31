import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  getOrganizations,
  getOrganization,
  updateOrganization,
  deleteOrganization
} from '../controllers/organization.controller.js';

const router = express.Router();

router.use(protect); // All routes require authentication

router.route('/')
  .get(getOrganizations);

router.route('/:id')
  .get(getOrganization)
  .put(authorize('superadmin'), updateOrganization)
  .delete(authorize('superadmin'), deleteOrganization);

export default router;
