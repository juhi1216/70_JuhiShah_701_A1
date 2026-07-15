const fs = require("fs");
const { ZipArchive } = require("archiver");
const output = fs.createWriteStream("myFolder.zip");
const archive = new ZipArchive({
    zlib: { level: 9 }
});

output.on("close", function () {
    console.log("ZIP file created successfully");
    console.log("Total bytes:", archive.pointer());
});

archive.pipe(output);
archive.directory("samplefiles", false);
archive.finalize();