const s1 = require("./student");

console.log(s1.formatIntro("Ali", "Web Development"));
console.log("Percentage:", s1.calculatePerc(425, 500) + "%");
console.log("Node version:", process.version);