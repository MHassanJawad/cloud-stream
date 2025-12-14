require('dotenv').config();
const express = require('express');
const cors = require('cors');
const usageRoutes = require('./routes/usageRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/usage', usageRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'UsageMntrServ' });
});

const PORT = process.env.PORT || 3004;

app.listen(PORT, () => {
  console.log(`UsageMntrServ running on port ${PORT}`);
});

module.exports = app;

