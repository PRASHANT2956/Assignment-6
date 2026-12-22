// Assignment 6: Simple Web Server using Node.js http module
// Run with: node server.js

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const pagesDirectory = path.join(__dirname, "pages");
const publicDirectory = path.join(__dirname, "public");

// Routes map URL paths to their HTML files.
const routes = {
  "/": "home.html",
  "/home": "home.html",
  "/about": "about.html",
  "/contact": "contact.html"
};

// Create the HTTP server.
const server = http.createServer((req, res) => {
  const requestedPath = new URL(req.url, `http://${req.headers.host}`).pathname;

  // Serve the CSS file.
  if (requestedPath === "/style.css") {
    const cssPath = path.join(publicDirectory, "style.css");
    fs.readFile(cssPath, (error, data) => {
      if (error) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("500 - Could not load stylesheet.");
      }
      res.writeHead(200, { "Content-Type": "text/css; charset=utf-8" });
      res.end(data);
    });
    return;
  }

  // Find the HTML file for the requested route.
  const pageName = routes[requestedPath];

  // If the route does not exist, return a custom 404 page.
  if (!pageName) {
    const notFoundPath = path.join(pagesDirectory, "404.html");
    fs.readFile(notFoundPath, (error, data) => {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      if (error) return res.end("<h1>404 - Page Not Found</h1>");
      res.end(data);
    });
    return;
  }

  // Read and serve the requested HTML page asynchronously.
  const filePath = path.join(pagesDirectory, pageName);
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("500 - Internal Server Error");
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(data);
  });
});

// Start listening for browser requests.
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log("Available routes: /home, /about, /contact");
});
