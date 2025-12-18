require('dotenv').config({ override: true }); //.env file overrides system set vars. should be turned off for prod
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3009;

// Proxy middleware configuration
const proxyMiddleware = createProxyMiddleware({
  target: 'http://localhost:7766',
  changeOrigin: true,
  onProxyReq: (proxyReq, req, res) => {
    // Inject Authorization header
    const authHeader = `Bearer ${process.env.PERMIT_API_KEY}`;
    proxyReq.setHeader('Authorization', authHeader);
  },
  logLevel: 'debug', // Optional: set to 'silent' to reduce logs
});

// Apply proxy to all routes
app.use('/', proxyMiddleware);

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
  console.log(`Forwarding all requests to http://localhost:7766`);
});
