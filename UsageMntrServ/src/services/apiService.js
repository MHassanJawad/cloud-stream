const axios = require('axios');

// Track usage by calling Storage API
const updateUsage = async (userId, change) => {
  try {
    const res = await axios.post(`${process.env.STORAGE_API}/${userId}`, { change });
    return res.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`Storage API error: ${error.response.status} - ${error.response.data?.error || error.message}`);
    } else if (error.request) {
      throw new Error('Storage API is not reachable. Make sure the service is running.');
    } else {
      throw new Error(`Request setup error: ${error.message}`);
    }
  }
};

// Check if user is within daily bandwidth
const isWithinDailyLimit = async (userId) => {
  try {
    const res = await axios.get(`${process.env.STORAGE_API}/${userId}`);
    const dailyLimit = 100; // MB/day
    return res.data.usedToday < dailyLimit;
  } catch (error) {
    if (error.response) {
      throw new Error(`Storage API error: ${error.response.status} - ${error.response.data?.error || error.message}`);
    } else if (error.request) {
      throw new Error('Storage API is not reachable. Make sure the service is running.');
    } else {
      throw new Error(`Request setup error: ${error.message}`);
    }
  }
};

module.exports = { updateUsage, isWithinDailyLimit };

