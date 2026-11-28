const http = require("http");
const userForm = require("./userForm");
const userSubmit = require("./userSubmit");
http.createServer(function(req, resp){
    
    if(req.url === "/"){
        userForm(req, resp);
    }else if(req.url === "/submit"){
        userSubmit(req, resp);
    }else{
        resp.writeHead(404, { "Content-Type": "text/html" });
        resp.end("<h1>Not Found</h1>");
    }
    
}).listen(3100);