const http = require('http');
http.createServer((req, res) => {
  res.end('Product service OK\n');
}).listen(8082, () => console.log('Product service on 8082'));
