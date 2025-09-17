const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = (req, res) => {
  let target = '';
  
  // Your VM's IP address and V2Ray port
  const targetUrl = 'http://165.232.32.186:80';
  
  createProxyMiddleware({
    target: targetUrl,
    changeOrigin: true,
    ws: true, // Enable WebSocket support
    pathRewrite: {
      '^/api/proxy': '/coldplay', // Match the path in V2Ray config
    },
    onError: (err, req, res) => {
      console.error('Proxy error:', err);
      res.status(500).send('Proxy error');
    },
  })(req, res);
};