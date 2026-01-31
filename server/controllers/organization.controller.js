import Organization from '../models/Organization.model.js';

// Get all organizations
export const getOrganizations = async (req, res) => {
  try {
    const organizations = await Organization.find();
    res.json(organizations);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get organization by ID
export const getOrganization = async (req, res) => {
  try {
    const org = await Organization.findById(req.params.id);
    if (!org) return res.status(404).json({ error: 'Organization not found' });
    res.json(org);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Create a new organization
export const createOrganization = async (req, res) => {
  try {
    const org = await Organization.create(req.body);
    res.status(201).json(org);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Update organization
export const updateOrganization = async (req, res) => {
  try {
    const org = await Organization.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!org) return res.status(404).json({ error: 'Organization not found' });
    res.json(org);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Delete organization
export const deleteOrganization = async (req, res) => {
  try {
    const org = await Organization.findByIdAndDelete(req.params.id);
    if (!org) return res.status(404).json({ error: 'Organization not found' });
    res.json({ message: 'Organization deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
