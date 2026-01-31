import User from '../models/User.model.js';
import Task from '../models/Task.model.js';
import { getDistance } from 'geolib';
import logger from './logger.js';

// Smart Matching Algorithm
export const autoAssignTask = async (report) => {
  try {
    // Get all active and verified organizations
    const organizations = await User.find({
      role: { $in: ['ngo', 'government', 'volunteer', 'ecoclub'] },
      active: true,
      verified: true
    });

    if (organizations.length === 0) {
      logger.warn('No organizations available for task assignment');
      return null;
    }

    // Step 1: Filter by pollution type handled
    let matchingOrgs = organizations.filter(org => 
      org.pollutionTypesHandled && 
      (org.pollutionTypesHandled.includes(report.pollutionType) || 
       org.pollutionTypesHandled.includes('all'))
    );

    // If no specific match, use all organizations
    if (matchingOrgs.length === 0) {
      matchingOrgs = organizations;
    }

    // Step 2: Prioritize by severity and organization type
    let selectedOrg;
    
    if (report.severity === 'high' && ['chemical', 'sewage'].includes(report.pollutionType)) {
      // High priority pollution → Government bodies first
      selectedOrg = matchingOrgs.find(org => org.role === 'government');
      if (!selectedOrg) {
        // Fallback to NGOs for high severity
        selectedOrg = matchingOrgs.find(org => org.role === 'ngo');
      }
    } else if (report.pollutionType === 'plastic') {
      // Plastic waste → Prefer NGOs and Eco Clubs
      selectedOrg = matchingOrgs.find(org => ['ngo', 'ecoclub'].includes(org.role));
    } else if (report.pollutionType === 'festival') {
      // Festival waste → Volunteer groups and Eco Clubs
      selectedOrg = matchingOrgs.find(org => ['volunteer', 'ecoclub'].includes(org.role));
    }

    // Step 3: If still no match, use distance-based selection
    if (!selectedOrg) {
      // Calculate distances (simplified - in production use actual geolocation data)
      const orgsWithDistance = matchingOrgs.map(org => ({
        org,
        distance: Math.random() * 50 // Simulated distance in km
      }));

      // Sort by distance
      orgsWithDistance.sort((a, b) => a.distance - b.distance);
      selectedOrg = orgsWithDistance[0]?.org;
    }

    // Step 4: Final fallback - any available organization
    if (!selectedOrg) {
      selectedOrg = matchingOrgs[0];
    }

    if (!selectedOrg) {
      logger.error('Could not find any organization for task assignment');
      return null;
    }

    // Determine priority based on severity
    const priorityMap = {
      'low': 'low',
      'medium': 'medium',
      'high': 'urgent'
    };

    // Create task
    const task = await Task.create({
      report: report._id,
      assignedTo: selectedOrg._id,
      status: 'assigned',
      priority: priorityMap[report.severity] || 'medium',
      beforeImages: report.images,
      assignedAt: new Date()
    });

    // Update report with assignment
    report.status = 'assigned';
    report.assignedTo = selectedOrg._id;
    report.assignedAt = new Date();
    await report.save();

    logger.info(`Task ${task._id} assigned to ${selectedOrg.name} (${selectedOrg.role}) for report ${report._id}`);

    return task;

  } catch (error) {
    logger.error('Auto-assign task error:', error);
    return null;
  }
};

// Calculate matching score for an organization
const calculateMatchScore = (report, organization) => {
  let score = 0;

  // Pollution type match (40 points)
  if (organization.pollutionTypesHandled?.includes(report.pollutionType)) {
    score += 40;
  } else if (organization.pollutionTypesHandled?.includes('all')) {
    score += 30;
  }

  // Role-based match (30 points)
  if (report.severity === 'high' && organization.role === 'government') {
    score += 30;
  } else if (report.pollutionType === 'plastic' && ['ngo', 'ecoclub'].includes(organization.role)) {
    score += 25;
  } else if (report.pollutionType === 'festival' && ['volunteer', 'ecoclub'].includes(organization.role)) {
    score += 25;
  }

  // Availability (check recent task load)
  // This would be calculated based on pending tasks in production
  score += Math.random() * 30; // Simulated availability score

  return score;
};

// Reassign task to another organization (when rejected)
export const reassignTask = async (taskId) => {
  try {
    const task = await Task.findById(taskId).populate('report');
    
    if (!task) {
      return null;
    }

    // Get organizations excluding the one who rejected
    const organizations = await User.find({
      role: { $in: ['ngo', 'government', 'volunteer', 'ecoclub'] },
      active: true,
      verified: true,
      _id: { $ne: task.assignedTo } // Exclude current organization
    });

    if (organizations.length === 0) {
      logger.warn('No other organizations available for reassignment');
      return null;
    }

    // Score and sort organizations
    const scoredOrgs = organizations.map(org => ({
      org,
      score: calculateMatchScore(task.report, org)
    })).sort((a, b) => b.score - a.score);

    const newOrg = scoredOrgs[0].org;

    // Update task
    task.assignedTo = newOrg._id;
    task.status = 'assigned';
    task.assignedAt = new Date();
    await task.save();

    logger.info(`Task ${taskId} reassigned to ${newOrg.name}`);

    return task;

  } catch (error) {
    logger.error('Reassign task error:', error);
    return null;
  }
};
