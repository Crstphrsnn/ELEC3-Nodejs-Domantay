// Full name: Cristopherson T. Domantay
// Section: IV-BSIT-C
'use strict';

const http = require('node:http');

const books = [
  { id: 1, title: 'Introduction to Programming' },
  { id: 2, title: 'Learning Git' },
  { id: 3, title: 'Working with APIs' },
];
let nextId = 4;

function sendJson(response, status, body) {
  response.statusCode = status;
  response.end(JSON.stringify(body));
}

async function readTitle(request) {
  const chunks = [];
  const limit = 16_384;
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size <= limit) {
      chunks.push(chunk);
    }
  }
  if (size > limit) {
    throw new RangeError('Request body exceeds 16 KB.');
  }
  const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if (typeof body?.title !== 'string' || !body.title.trim()) {
    throw new SyntaxError('A nonempty title is required.');
  }
  return body.title.trim();
}

function logger(request, _response, next) {
  console.log(`${new Date().toLocaleString()} ${request.method} ${request.url}`);
  next();
}

function jsonHeader(_request, response, next) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  next();
}

async function handleRequest(request, response) {
  const pathname = request.url.split('?')[0];
  const item = /^\/api\/books\/(\d+)$/.exec(pathname);
  const isCollection = pathname === '/api/books';
  if (!isCollection && !item) {
    return sendJson(response, 404, { error: 'Route not found.' });
  }

  const method = request.method;
  const allowed = isCollection ? ['GET', 'POST'] : ['GET', 'PUT', 'DELETE'];
  if (!allowed.includes(method)) {
    response.setHeader('Allow', allowed.join(', '));
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }

  // Validate a write body before checking or changing the shared collection.
  let title;
  if (method === 'POST' || method === 'PUT') {
    try {
      title = await readTitle(request);
    } catch (error) {
      if (error instanceof RangeError) {
        return sendJson(response, 413, { error: error.message });
      }
      if (error instanceof SyntaxError) {
        return sendJson(response, 400, { error: 'Send valid JSON with a nonempty title.' });
      }
      throw error;
    }
  }

  if (isCollection) {
    if (method === 'GET') {
      return sendJson(response, 200, books);
    }
    const book = { id: nextId++, title };
    books.push(book);
    return sendJson(response, 201, book);
  }

  const id = Number(item[1]);
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) {
    return sendJson(response, 404, { error: 'Book not found.' });
  }
  if (method === 'GET') {
    return sendJson(response, 200, books[index]);
  }
  if (method === 'PUT') {
    books[index] = { id, title };
    return sendJson(response, 200, books[index]);
  }
  const [deleted] = books.splice(index, 1);
  return sendJson(response, 200, { deleted });
}

http.createServer((request, response) => {
  logger(request, response, () => {
    jsonHeader(request, response, () => {
      handleRequest(request, response).catch((error) => {
        console.error(error.message);

        if (!response.destroyed && !response.writableEnded) {
          sendJson(response, 500, {
            error: 'Unable to process the request.'
          });
        }
      });
    });
  });
}).listen(8002, () => {
  console.log('Books API with middleware at http://localhost:8002');
});