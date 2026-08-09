const express = require('express')
const app = express();

const port = 6969;

app.use(express.static("."))

app.listen(port, () => {
  console.log('running server');
});

// node.js index.js code
// var http = require("http");
// var fs = require('fs');
// const { NOTIMP } = require("dns");
// var port = 6969;
// var serverUrl = "localhost";

// var server = http.createServer((req, res) => {

//   console.log("Request: " + req.url);
//   fs.readFile('index.html', (readFileError, data) =>{
//       res.setHeader("Content-Type", "text/html");
//       res.end(data);

//   });

//   res.setHeader("Content-Type", "text/plain");
//   var now = new Date();
//   var html = "<p>Hello World, the time is " + now + ".</p>";
//   //res.end(html);

// });

// console.log("Listening at " + serverUrl + ":" + port);
// server.listen(port);
