# N5 Books API

Run `node index.js` in this folder. The base URL is `http://localhost:8001`. Restarting the server resets the three sample books.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/books` | List all books |
| GET | `/api/books/:id` | Retrieve one book by ID |
| POST | `/api/books` | Create a book and return it with status 201 |
| PUT | `/api/books/:id` | Replace the title of an existing book |
| DELETE | `/api/books/:id` | Delete a book and return the deleted record |

For POST and PUT, use a JSON body such as `{"title":"Demo Book"}`. For item routes, replace `:id` with a number. Missing books return a JSON 404 response.
