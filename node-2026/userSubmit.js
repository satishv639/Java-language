const queryString = require("querystring");
function userSubmit(req, resp){
    let dataBody = [];
    req.on("data", function(chunk){
        dataBody.push(chunk);
    })
    req.on("end", function(){
        let rawData = Buffer.concat(dataBody).toString();
        let readableData = queryString.parse(rawData)
        let dataString = "My name is " + readableData.name + "and my email id is " + readableData.email + ".";
        console.log(dataString);

        resp.writeHead(200,{"Content-Type":"text/html"});
        resp.end(`
            <h2>Data submit Succesfully</h2>
            <p><strong>Name:</strong> ${readableData.name} </p>
            <p><strong>Email:</strong> ${readableData.email} </p>
            `);
        })
    
}
module.exports = userSubmit;