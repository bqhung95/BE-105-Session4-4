const http = require('http');
http.createServer((req, res) => {
  res.end('User service OK\n');
}).listen(8081, () => console.log('User service on 8081'));
