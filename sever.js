const http = require("http");



const server = http.createServer((req, res) => {



  res.setHeader("Content-Type", "text/plain");



  if (req.url === "/") {

    res.statusCode = 200;

    return res.end("Home Page");

  }



  if (req.url === "/about") {

    res.statusCode = 200;

    return res.end("About Page");

  }



  if (req.url === "/contact") {

    res.statusCode = 200;

    return res.end("Contact Page");

  }



  res.statusCode = 404;

  res.end("404 Page Not Found");

});



server.listen(4000, () => {

  console.log("Server running at http://localhost:4000");

});