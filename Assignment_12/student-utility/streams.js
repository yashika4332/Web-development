
const fs = require("fs");

// Readable stream
const readStream = fs.createReadStream("large.txt");

readStream.on("data", (chunk) => {
    console.log("New chunk received:");
    console.log(chunk.toString());
});

readStream.on("end", () => {
    console.log("File reading completed!");
});

readStream.on("error", (err) => {
    console.log("Reading error:", err.message);
});

// Copy file using streams
const source = fs.createReadStream("large.txt");
const destination = fs.createWriteStream("copy.txt");

source.on("error", (err) => {
    console.log("Copy reading error:", err.message);
});

destination.on("error", (err) => {
    console.log("Copy writing error:", err.message);
});

destination.on("finish", () => {
    console.log("File copied successfully!");
});

source.pipe(destination);
