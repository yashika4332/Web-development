const os = require("os");
const path = require("path");
const fs = require("fs");

// computer info
console.log("platform:"+os.platform());
console.log("Cpu Architecture:"+os.arch());
console.log("Total Memory:"+os.totalmem());
console.log("Free Memory:"+os.freemem());
console.log("Home Directory:"+os.homedir());

const folderPath = "data";
// if exists
if(!fs.existsSync(folderPath)){
  fs.mkdirSync(folderPath);
  console.log("Data Folder Created Succesfully!");
}else{
  console.log("Data folder already exists !");
}

const filePath = path.join(folderPath,"student-notes.txt");
// file Info
console.log("File Name:"+path.basename(filePath));
console.log("Extension:"+path.extname(filePath));

//creating file
fs.writeFileSync(
  filePath,"I am on my developer Journey \n"+
  "AI Ml excites me\n"+
  "I learned html,css,javascript,node.js,express.js"
);
// reading
let result = fs.readFileSync(filePath,"utf8");
console.log(result);
// appending
fs.appendFileSync(filePath,"There is always more to learn");

// updated read
result = fs.readFileSync(filePath,"utf8");
console.log(result);

// rename
const  newfilePath = path.join(folderPath,"class-notes.txt");
fs.renameSync(filePath,newfilePath);

// creating temp file
const temp = path.join(folderPath,"temp.txt");

fs.writeFileSync(temp,"its the Temp filee");

// removing temp file
fs.unlinkSync(temp);


