const http = require("http");
const fs = require("fs");


const server = http.createServer((req, res) => {
    if (req.url === "/") {
        fs.readFile("public/index.html", (err, data) => {
            res.writeHead(200, {
                "Content-Type": "text/html"
            });
            res.write(data);
            res.end();
        });
    }
    else if (req.url === "/style.css") {
        fs.readFile("public/style.css", (err, data) => {
            res.writeHead(200, {
                "Content-Type": "text/css"
            });
            res.write(data);
            res.end();
        });
    }
    else {
        res.writeHead(404);
        res.write("File Not Found");
        res.end();
    }
});
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});