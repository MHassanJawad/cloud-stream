const apiService = require('../services/apiService');

// Track upload or delete usage
const trackUsage = async (req, res) => {
  const { userId, change } = req.body; // + for upload, - for delete
  
  try {
    const updated = await apiService.updateUsage(userId, change);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Check if daily bandwidth limit exceeded
const checkDailyLimit = async (req, res) => {
  const { userId } = req.params;
  
  try {
    const allowed = await apiService.isWithinDailyLimit(userId);
    res.json({ allowed });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { trackUsage, checkDailyLimit };

