const http = require("http");
const fs = require("fs");
const queryString = require("querystring");

http.createServer(function(req, resp){

    fs.readFile("html/form.html", "utf-8", function(err, data){
        if (err) {
            resp.writeHead(500, {"Content-Type":"text/plain"});
            resp.end("Inernal Server Error");
            return;
        }
        
        if (req.url === "/") {
            resp.writeHead(200,{"Content-Type":"text/html"});
            resp.write(data);
            resp.end();
        }else if (req.url === "/submit"){
            let dataBody = [];
            req.on("data", function(chunk){
                dataBody.push(chunk);
            });
            req.on("end", function(){
                let rawData = Buffer.concat(dataBody).toString();
                let readableData = queryString.parse(rawData);
                let dataString = "My name is " + readableData.name + " and my email id is " + readableData.email + ".";
                console.log(dataString);

                fs.writeFile("form_submit/" + readableData.name + ".txt", dataString, "utf-8", function(err){
                    if (err) {
                        resp.end("Internal Serval Error");
                        return;
                    }else{
                        console.log("File Created");
                    }
                })

                // data show on page
                // resp.writeHead(200,{"Content-Type":"text/html"});
                // resp.write(`
                //     <h1>Data Submit Successfully</h1>
                //     <p><strong>Name:</strong> ${readableData.name}</p>
                //     <p><strong>Email:</strong> ${readableData.email}</p>
                //     `);

                resp.end();

            })
            // resp.end();
            // resp.write("Data Submit Succesfully");
            
        }else{
            resp.writeHead(404, { "Content-Type": "text/html" });
            resp.end("<h1>Not Found</h1>");
        }
                
    })
    
}).listen(3200);