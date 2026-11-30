const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET' && req.url === '/api/test') {
    res.end(JSON.stringify({ message: 'API OK' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ erreur: 'Introuvable' }));
  }
});

server.listen(3001, () => console.log('API sur http://localhost:3001'));