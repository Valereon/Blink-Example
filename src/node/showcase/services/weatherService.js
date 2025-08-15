// Very small in-memory cache + fetch wrapper. Uses open-meteo (no key) as demo.
const axios = require('axios');

const CACHE_TTL_MS = 60_000; // 1 minute
const cache = new Map(); // key -> { ts, data }

function cacheKey(lat, lon) {
  return `${lat},${lon}`;
}

async function fetchWeather(lat, lon) {
  const key = cacheKey(lat, lon);
  const now = Date.now();
  const existing = cache.get(key);
  if (existing && now - existing.ts < CACHE_TTL_MS) {
    return { ...existing.data, _cached: true };
  }
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current_weather=true`;
  const { data } = await axios.get(url, { timeout: 5000 });
  const simplified = {
    lat,
    lon,
    temperatureC: data?.current_weather?.temperature,
    windSpeed: data?.current_weather?.windspeed,
    code: data?.current_weather?.weathercode,
    time: data?.current_weather?.time
  };
  cache.set(key, { ts: now, data: simplified });
  return { ...simplified, _cached: false };
}

module.exports = { fetchWeather };
