// Import File System module to read JSON files
const fs = require("fs");

// Import Path module to create file paths
const path = require("path");

// Function to handle all MessMate routes
function handleMessRoutes(req, res) {

    // Store request URL
    const url = req.url;

    // Store request method
    const method = req.method;

    // Path of messes.json file
    const dataPath = path.join(__dirname, "../data/messes.json");

    // Allow frontend applications to access this API
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Route: GET /health
    if (url === "/health" && method === "GET") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            status: "ok"
        }));

    }

    // Route: GET /messes
    else if (url === "/messes" && method === "GET") {

        fs.readFile(dataPath, (err, data) => {

            if (err) {

                res.writeHead(500, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Server Error"
                }));

            } else {

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                res.end(data);

            }

        });

    }

    
    // Route: GET /messes/:id
    else if (url.startsWith("/messes/") && method === "GET") {

        // Extract ID from URL
        const id = parseInt(url.split("/")[2]);
         // Check if ID is a valid number
            if (isNaN(id)) {
            res.writeHead(400, {
            "Content-Type": "application/json"
            });

            return res.end(JSON.stringify({
        message: "Invalid mess ID"
    }));
}
        fs.readFile(dataPath, (err, data) => {

            if (err) {

                res.writeHead(500, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Server Error"
                }));

                return;

            }

            // Convert JSON string into JavaScript object
            const messes = JSON.parse(data);

            // Find mess by ID
            const mess = messes.find((m) => m.id === id);

            if (mess) {

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify(mess));

            } else {

                res.writeHead(404, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Mess not found"
                }));

            }

        });

    }

    // Invalid Route

    else {

        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Invalid Route"
        }));

    }

}

// Export function
module.exports = handleMessRoutes;