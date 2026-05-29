const http = require('http');
const os = require('os');

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';

const server = http.createServer(async (req, res) => {
  if (req.url === '/health') {
    res.writeHead(200);
    res.end('OK');
    return;
  }
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`
    <h1>ShopNow Frontend</h1>
    <p>Host: ${os.hostname()}</p>
    <p>Backend: ${BACKEND_URL}</p>
    <a href="/health">Health Check</a>
  `);
});

server.listen(3000, () => console.log('Frontend running on port 3000'));
