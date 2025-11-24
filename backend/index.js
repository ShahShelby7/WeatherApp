const express = require('express');
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));
const rateLimit = require('express-rate-limit');
const cors = require('cors');  //to use it from frontend port no
require("dotenv").config();

const app = express();
const PORT = process.env.PORT;
const OPENWEATHER_KEY = process.env.OPENWEATHERMAP_KEY;
app.use(cors())
const cache = new Map();

const CACHE_TTL = Number(process.env.CACHE_TTL_SECONDS || 600);

const limiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000),
  max: Number(process.env.RATE_LIMIT_MAX || 100),
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

app.get("/", (req, res) => {
  res.send("root api call");
})
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/weather', async (req, res) => {
  // console.log(OPENWEATHER_KEY);
  const q = (req.query.q || '').trim();
  if (!q || q.length === 0 || q.length > 100) {
    return res.status(400).json({ error: { code: 400, message: 'Invalid city parameter' } });
  }
  const key = q.toLowerCase();
  const now = Date.now();
  if (cache.has(key)) {
    const item = cache.get(key);
    if (item.expires > now) {
      const out = Object.assign({}, item.data, { source: 'cache' });
      return res.json(out);
    } else {
      cache.delete(key);
    }
  }
  if (!OPENWEATHER_KEY) {
    return res.status(500).json({ error: { code: 500, message: 'Server needs OPENWEATHERMAP_KEY in .env' } });
  }
  try {
    const resp = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&appid=${OPENWEATHER_KEY}&units=metric`);
    if (!resp.ok) {
      if (resp.status === 404) {
        return res.status(404).json({ error: { code: 404, message: 'City not found' } });
      }
      return res.status(502).json({ error: { code: 502, message: 'Upstream API error' } });
    }
    const json = await resp.json();
    const data = {
      city: json.name || q,
      temp: json?.main?.temp ?? null,
      temp_min: json?.main?.temp_min ?? null,
      temp_max: json?.main?.temp_max ?? null,
      feelsLike: json?.main?.feels_like ?? null,
      weather: (json?.weather && json.weather[0] && json.weather[0].description) ? json.weather[0].description : null,
      fetchedAt: new Date().toISOString()
    };
    cache.set(key, { expires: now + CACHE_TTL * 1000, data });
    res.json(Object.assign({}, data, { source: 'api' }));
  } catch (err) {
    console.error('Fetch error', err);
    res.status(500).json({ error: { code: 500, message: 'Failed to fetch weather' } });
  }
});

app.listen(PORT, () => {
  console.log(`server is listening on port no ${PORT}`);
});
