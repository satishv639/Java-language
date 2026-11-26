const http = require("http");

http.createServer(function(req, resp){
    resp.write("<h2>This is my server</h2>");
    resp.end();
}).listen(3800);