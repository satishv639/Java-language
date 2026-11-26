const http = require("http");
const arg = process.argv;
const port = arg[2]
http.createServer(function(req, resp){
    resp.write(`Dynmic port`);
    resp.end();
}).listen(port);