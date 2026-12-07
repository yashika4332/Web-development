const http = require("http");

// creating server
const server = http.createServer((req,res)=>{
if (req.url === "/") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Welcome to Our Teaching Journey!");
}else if (req.url === "/about") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("here we provide quality education to students.");
}else if(req.url ==="/courses"){
  res.statusCode = 200;
  res.setHeader("Content-Type","text/plan");
  res.end("Available Courses:\nComputer Science\nSoftware Engineering\nBusiness Administration")
}else if (req.url === "/students") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Student List:\n1. Ali\n2. Ayesha\n3. Ahmed");
}else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("Page Not Found");
}
});

server.listen(3000,()=>{
  console.log("Server running at http://localhost:3000");
});
