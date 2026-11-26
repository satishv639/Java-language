const http = require("http");

http.createServer(function(req, resp){
    //console.log(req.url)
    //resp.writeHead(200,{"Content-Type":"text/html"});
    resp.setHeader("Content-Type", "text/html");
    if(req.url === "/"){
        resp.write(`<h1>Home page</h1>`);
    }
    else if(req.url === "/login"){
        resp.write(`<h1>Login page</h1>`);
    }
    else{
        resp.write(`<h1>Not Found</h1>`);
    }
    resp.end();
}).listen(6800);