const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const TARGET = 'https://anidb.app';

// CORS headers for all requests
app.use(function(req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') { res.sendStatus(200); return; }
  next();
});

// Serve the frontend HTML at root
app.use(express.static(path.join(__dirname, 'public')));

// Proxy /search and /api to anidb.app
app.use('/search', createProxyMiddleware({
  target: TARGET,
  changeOrigin: true,
  logLevel: 'warn',
  on: {
    error: function(err, req, res) {
      console.error('[Proxy error]', err.message);
      res.status(502).json({ error: 'Proxy error', detail: err.message });
    }
  }
}));

app.use('/api', createProxyMiddleware({
  target: TARGET,
  changeOrigin: true,
  logLevel: 'warn',
  on: {
    error: function(err, req, res) {
      console.error('[Proxy error]', err.message);
      res.status(502).json({ error: 'Proxy error', detail: err.message });
    }
  }
}));

app.listen(PORT, function() {
  console.log('AniDB proxy + frontend running on port ' + PORT);
});
