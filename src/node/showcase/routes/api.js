const express = require('express');
const { fetchWeather } = require('../services/weatherService');
const { palette } = require('../services/colorService');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

router.get('/palette', (req, res) => {
  const seed = parseInt(req.query.seed, 10) || 210;
  res.json(palette(seed));
});

router.get('/weather', async (req, res, next) => {
  try {
    const { lat = 37.7749, lon = -122.4194 } = req.query; // default SF
    const data = await fetchWeather(lat, lon);
    res.json(data);
  } catch (e) {
    next(e);
  }
});

module.exports = router;
