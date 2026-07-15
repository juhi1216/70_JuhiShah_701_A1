const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        fs.readFile("index.html", (err, data) => {
            res.writeHead(200, {
                "Content-Type": "text/html"
            });
            res.write(data);
            res.end();
        });
    }
    else if (req.url === "/gethello" && req.method === "GET") {      
        res.write("Hello NodeJS!!");
        res.end();
    }
    else {
        res.statusCode = 404;
        res.write("Page Not Found");
        res.end();
    }
});
server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});