import http from 'node:http';

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ 
    message: "Hello from a 100% vanilla Node.js + JavaScript server!" 
  }));
});

server.listen(PORT, () => {
  console.log(`🚀 JavaScript server is running at http://localhost:${PORT}`);
});