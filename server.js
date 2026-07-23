// Import HTTP module
const http = require("http");

// Import route handler
const handleMessRoutes = require("./routes/messRoutes");

// Create HTTP server
const server = http.createServer((req, res) => {

    // Log every incoming request
    console.log(`${req.method} ${req.url}`);

    // Handle all API routes
    handleMessRoutes(req, res);

});

// Use Render port if available, otherwise use 3000
const PORT = process.env.PORT || 3000;

// Start server
server.listen(PORT, () => {

    console.log(` MessMate Info Server running at http://localhost:${PORT}`);

});