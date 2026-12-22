# Assignment 6 - Simple Web Server with Node.js

## Requirements
- Install Node.js.
- Open this folder in VS Code or a terminal.

## Run the project
```bash
node server.js
```
Open these URLs in your browser:
- http://localhost:3000/home
- http://localhost:3000/about
- http://localhost:3000/contact
- http://localhost:3000/unknown (custom 404 test)

## Project structure
- `server.js` - creates the HTTP server and handles routes.
- `pages/` - contains the HTML pages and custom 404 page.
- `public/style.css` - styles all pages.

## How it works
The built-in `http` module creates the server. The server checks the requested URL path against a routes object. It reads the matching HTML file asynchronously using `fs.readFile()` and sends it with HTTP status 200. Unknown paths receive the custom 404 page and status 404. File-reading failures return status 500. The CSS file is served separately with the correct content type.
