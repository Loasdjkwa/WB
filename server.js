const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({
    ok: true,
    service: 'WB',
    path: req.url,
    method: req.method,
    time: new Date().toISOString()
  }));
});

server.listen(PORT, () => {
  console.log(`WB server running at http://localhost:${PORT}`);
});
