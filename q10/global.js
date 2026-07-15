console.log("File Name:", __filename);

console.log("Directory Name:", __dirname);

console.log("Node Version:", process.version);

console.log("\nCommand Line Arguments:");

for (let i = 2; i < process.argv.length; i++) {
    console.log(process.argv[i]);
}