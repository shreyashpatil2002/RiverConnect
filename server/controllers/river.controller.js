import River from '../models/River.model.js';

// Get all rivers
export const getRivers = async (req, res) => {
  try {
    const rivers = await River.find();
    res.json(rivers);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get river by ID
export const getRiver = async (req, res) => {
  try {
    const river = await River.findById(req.params.id);
    if (!river) return res.status(404).json({ error: 'River not found' });
    res.json(river);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Create a new river
export const createRiver = async (req, res) => {
  try {
    const river = await River.create(req.body);
    res.status(201).json(river);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Update river
export const updateRiver = async (req, res) => {
  try {
    const river = await River.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!river) return res.status(404).json({ error: 'River not found' });
    res.json(river);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};


// Delete river
export const deleteRiver = async (req, res) => {
  try {
    const river = await River.findByIdAndDelete(req.params.id);
    if (!river) return res.status(404).json({ error: 'River not found' });
    res.json({ message: 'River deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get river health (stub implementation)
export const getRiverHealth = async (req, res) => {
  try {
    // Placeholder: Replace with real health logic if available
    res.json({ riverId: req.params.id, health: 'Good', lastChecked: new Date() });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
