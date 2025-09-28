const express = require('express');
const router = express.Router();
const dataService = require('../services/dataService');
const calculationService = require('../services/calculationService');

// --- Data Endpoints ---

// GET /api/states
router.get('/states', async (req, res) => {
  try {
    const states = await dataService.getStates();
    res.json(states);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve states.' });
  }
});

// GET /api/cities?state=
router.get('/cities', async (req, res) => {
  const { state } = req.query;
  if (!state) {
    return res.status(400).json({ error: 'State is required.' });
  }
  try {
    const cities = await dataService.getCitiesByState(state);
    res.json(cities);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve cities.' });
  }
});

// GET /api/data/latest?cityId=
// This is a placeholder, as the actual data fetching is complex.
router.get('/data/latest', (req, res) => {
  const { cityId } = req.query;
  res.json({
    message: 'This endpoint will return the latest CPI and rent data.',
    cityId: cityId,
  });
});

// --- Calculation Endpoint ---

// POST /api/calculate
router.post('/calculate', async (req, res) => {
  const { cityId, householdType } = req.body;
  if (!cityId || !householdType) {
    return res.status(400).json({ error: 'cityId and householdType are required.' });
  }

  try {
    const result = await calculationService.calculateCostOfLiving(cityId, householdType);
    res.json(result);
    // Increment the run count asynchronously
    dataService.incrementRunCount().catch(console.error);
  } catch (error) {
    console.error('Calculation error:', error);
    res.status(500).json({ error: 'Failed to perform calculation.' });
  }
});


// --- Metrics Endpoints ---

// GET /api/metrics/run-count
router.get('/metrics/run-count', async (req, res) => {
  try {
    const count = await dataService.getRunCount();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get run count.' });
  }
});

// POST /api/metrics/register-run (Note: this is handled by the /calculate endpoint now)
router.post('/metrics/register-run', (req, res) => {
    res.status(400).json({ message: 'This endpoint is deprecated. The run count is now registered automatically on a successful /calculate request.' });
});

module.exports = router;