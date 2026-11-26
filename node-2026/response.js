const http = require("http");
http.createServer(function(req, resp){
    resp.setHeader("Content-Type", "text/html");
    resp.write(`
        <html>
            <head>
                <title>Node Tutorial</title>
            </head>
            <body>
                <h1>Node js in hindi</h1>
                <span>`+new Date()+`</span>
            </body>
        </html>
        `);
        resp.end();
        // process.exit();
}).listen(4800);