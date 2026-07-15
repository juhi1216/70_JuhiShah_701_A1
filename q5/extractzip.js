const fs = require("fs");
const unzipper = require("unzipper");

fs.createReadStream("myFolder.zip")
    .pipe(unzipper.Extract({ path: "ExtractedFiles" }))
    .on("close", function () {
        console.log("ZIP file extracted successfully.");
    })
    .on("error", function (err) {
        console.log(err);
    });