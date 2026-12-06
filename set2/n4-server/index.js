// Full name: Cristopherson T. Domantay
// Section: IV-BSIT-C
'use strict';

const http = require('node:http');

const pages = new Map([
  ['/', ['Home', 'Cristopherson T. Domantay | IV-BSIT-C']],
  ['/about', ['About', 'I am an IT student learning how to build web servers in Node.js.']],
  ['/contact', ['Contact', 'Contact me through Facebook or Messenger.']],
]);

const server = http.createServer((request, response) => {
  const pathname = request.url.split('?')[0];
  const page = pages.get(pathname);
  const [title, description] = page || ['Page not found', 'Check the address and try again.'];
  response.statusCode = page ? 200 : 404;
  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  response.end(`<!doctype html><html lang="en"><head><meta charset="utf-8">
    <title>${title}</title></head><body><h1>${title}</h1><p>${description}</p></body></html>`);
});

server.listen(8000, () => {
  console.log('Server running at http://localhost:8000');
});
