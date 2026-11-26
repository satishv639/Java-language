const http = require("http");
const fs = require("fs");
http.createServer(function(req, resp){
    fs.readFile("html/web.html", "utf-8", function(err, data){
        if(err){
            resp.writeHead(500, {"Content-Type":"text/html"});
            resp.writable("Internal Server Error");
            resp.end();
        }
        resp.writeHead(200, {"Content-Type":"text/html"});
        resp.write(data);
        resp.end();
    })
}).listen(2200);