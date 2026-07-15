const http = require("http");
const server = http.createServer(async (req, res) => {
    if (req.url === "/google") {
        try {
            const response = await fetch("https://www.google.com");
            const data = await response.text();
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        } catch (err) {
            res.writeHead(500);
            res.end("Error fetching Google page.");
        }
    } else {
        res.writeHead(404);
        res.end("Page Not Found");
    }
});
server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});