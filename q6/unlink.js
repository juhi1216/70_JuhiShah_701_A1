const fs = require("fs");
const util = require("util");

// Convert fs.unlink into a Promise-based function
const unlinkFile = util.promisify(fs.unlink);

// Call the promisified function
unlinkFile("delete.txt")
    .then(() => {
        console.log("File deleted successfully.");
    })
    .catch((err) => {
        console.log("Error:", err);
    });